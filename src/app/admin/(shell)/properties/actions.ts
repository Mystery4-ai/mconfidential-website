"use server";

import { db } from "@/lib/db";
import { requireUserAction, requireAdminAction } from "@/lib/auth-helpers";
import { generateReference, generateUniqueSlug, propertyOwnerWhere } from "@/lib/property-admin";
import { saveUploadedImage, deleteUploadedImage, storageFailureReason } from "@/lib/storage";
import { parseMubawabListing } from "@/lib/importers/mubawab";
import { propertyFormSchema, numOrUndefined } from "./schema";
import { revalidatePath } from "next/cache";

export type PropertyFormState = { error?: string; success?: boolean; propertyId?: string };
export type ImportFormState = { error?: string; success?: boolean; propertyId?: string; warning?: string };

function parseFeatures(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(/[\n,]/)
    .map((f) => f.trim())
    .filter(Boolean);
}

function extractFormValues(formData: FormData) {
  // formData.get() returns null for absent fields (e.g. consultantId, which
  // only admins see); zod's .optional() only accepts undefined, not null.
  const str = (key: string) => formData.get(key) ?? undefined;
  return {
    title: str("title"),
    description: str("description"),
    transactionType: str("transactionType"),
    propertyType: str("propertyType"),
    price: str("price"),
    city: str("city"),
    neighborhood: str("neighborhood"),
    address: str("address"),
    features: str("features"),
    seoTitle: str("seoTitle"),
    seoKeywords: str("seoKeywords"),
    consultantId: str("consultantId"),
  };
}

export async function createProperty(
  _prevState: PropertyFormState,
  formData: FormData
): Promise<PropertyFormState> {
  const user = await requireUserAction();
  const parsed = propertyFormSchema.safeParse(extractFormValues(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Formulaire invalide." };
  }

  const consultantId =
    user.role === "ADMIN" && parsed.data.consultantId ? parsed.data.consultantId : user.id;

  const [reference, slug] = await Promise.all([
    generateReference(),
    generateUniqueSlug(parsed.data.title, parsed.data.city),
  ]);

  const property = await db.property.create({
    data: {
      reference,
      slug,
      title: parsed.data.title,
      description: parsed.data.description,
      transactionType: parsed.data.transactionType,
      propertyType: parsed.data.propertyType,
      price: parsed.data.price,
      city: parsed.data.city,
      neighborhood: parsed.data.neighborhood || null,
      address: parsed.data.address || null,
      surfaceArea: numOrUndefined(formData.get("surfaceArea")),
      landArea: numOrUndefined(formData.get("landArea")),
      bedrooms: numOrUndefined(formData.get("bedrooms")),
      bathrooms: numOrUndefined(formData.get("bathrooms")),
      parkingSpaces: numOrUndefined(formData.get("parkingSpaces")),
      yearBuilt: numOrUndefined(formData.get("yearBuilt")),
      features: parseFeatures(parsed.data.features),
      seoTitle: parsed.data.seoTitle || null,
      seoKeywords: parsed.data.seoKeywords || null,
      consultantId,
      status: "DRAFT",
      featured: user.role === "ADMIN" && formData.get("featured") === "on",
      isNewDevelopment: formData.get("isNewDevelopment") === "on",
    },
  });

  revalidatePath("/admin/properties");
  return { success: true, propertyId: property.id };
}

export async function importFromMubawab(
  _prevState: ImportFormState,
  formData: FormData
): Promise<ImportFormState> {
  const user = await requireUserAction();
  const rawUrl = String(formData.get("url") || "").trim();

  let target: URL;
  try {
    target = new URL(rawUrl);
  } catch {
    return { error: "Lien invalide." };
  }
  if (!/(^|\.)mubawab\.ma$/i.test(target.hostname)) {
    return { error: "Seuls les liens mubawab.ma sont pris en charge pour l’instant." };
  }

  let html: string;
  try {
    const res = await fetch(target.toString(), {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; MConfidentialImporter/1.0)" },
    });
    if (!res.ok) return { error: `La page Mubawab a répondu avec une erreur (${res.status}).` };
    html = await res.text();
  } catch {
    return { error: "Impossible de récupérer cette page Mubawab." };
  }

  const listing = parseMubawabListing(html);
  if (!listing) {
    return { error: "Informations insuffisantes sur cette page pour créer le bien." };
  }

  const [reference, slug] = await Promise.all([
    generateReference(),
    generateUniqueSlug(listing.title, listing.city),
  ]);

  const property = await db.property.create({
    data: {
      reference,
      slug,
      title: listing.title,
      description: listing.description,
      transactionType: listing.transactionType,
      propertyType: listing.propertyType,
      price: listing.price,
      city: listing.city,
      neighborhood: listing.neighborhood,
      surfaceArea: listing.surfaceArea,
      bedrooms: listing.bedrooms,
      bathrooms: listing.bathrooms,
      consultantId: user.id,
      status: "DRAFT",
    },
  });

  // Best-effort re-hosting: skip any photo that fails rather than aborting
  // the whole import, since the property itself is already created.
  let position = 0;
  for (const imageUrl of listing.images.slice(0, 30)) {
    try {
      const imgRes = await fetch(imageUrl);
      if (!imgRes.ok) continue;
      const contentType = imgRes.headers.get("content-type")?.split(";")[0].trim();
      if (!contentType) continue; // don't guess the type of what came back
      const blob = await imgRes.blob();
      const ext = imageUrl.split(".").pop()?.split(/[?#]/)[0] || "jpg";
      const file = new File([blob], `photo-${position}.${ext}`, { type: contentType });
      const storedUrl = await saveUploadedImage(file);
      await db.image.create({
        data: { propertyId: property.id, url: storedUrl, altText: listing.title, position: position++ },
      });
    } catch {
      // Skip this photo, keep going.
    }
  }

  revalidatePath("/admin/properties");

  const sellerMatches = listing.sellerName?.toLowerCase().includes("confidential") ?? false;
  return {
    success: true,
    propertyId: property.id,
    warning: sellerMatches
      ? undefined
      : "Cette annonce ne semble pas publiée par M. Confidential — vérifiez les informations avant de publier.",
  };
}

export async function updateProperty(
  propertyId: string,
  _prevState: PropertyFormState,
  formData: FormData
): Promise<PropertyFormState> {
  const user = await requireUserAction();
  const existing = await db.property.findFirst({ where: propertyOwnerWhere(user, propertyId) });
  if (!existing) return { error: "Bien introuvable ou accès refusé." };

  const parsed = propertyFormSchema.safeParse(extractFormValues(formData));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Formulaire invalide." };
  }

  const consultantId =
    user.role === "ADMIN" && parsed.data.consultantId ? parsed.data.consultantId : existing.consultantId;

  await db.property.update({
    where: { id: propertyId },
    data: {
      title: parsed.data.title,
      description: parsed.data.description,
      transactionType: parsed.data.transactionType,
      propertyType: parsed.data.propertyType,
      price: parsed.data.price,
      city: parsed.data.city,
      neighborhood: parsed.data.neighborhood || null,
      address: parsed.data.address || null,
      surfaceArea: numOrUndefined(formData.get("surfaceArea")),
      landArea: numOrUndefined(formData.get("landArea")),
      bedrooms: numOrUndefined(formData.get("bedrooms")),
      bathrooms: numOrUndefined(formData.get("bathrooms")),
      parkingSpaces: numOrUndefined(formData.get("parkingSpaces")),
      yearBuilt: numOrUndefined(formData.get("yearBuilt")),
      features: parseFeatures(parsed.data.features),
      seoTitle: parsed.data.seoTitle || null,
      seoKeywords: parsed.data.seoKeywords || null,
      consultantId,
      isNewDevelopment: formData.get("isNewDevelopment") === "on",
      ...(user.role === "ADMIN" ? { featured: formData.get("featured") === "on" } : {}),
    },
  });

  revalidatePath("/admin/properties");
  revalidatePath(`/admin/properties/${propertyId}/edit`);
  revalidatePath(`/biens/${existing.slug}`);
  return { success: true };
}

async function assertOwnedOrAdmin(propertyId: string) {
  const user = await requireUserAction();
  const property = await db.property.findFirst({ where: propertyOwnerWhere(user, propertyId) });
  if (!property) throw new Error("Bien introuvable ou accès refusé.");
  return { user, property };
}

export async function submitForApproval(propertyId: string) {
  const { property } = await assertOwnedOrAdmin(propertyId);
  if (property.status !== "DRAFT" && property.status !== "UNPUBLISHED") return;
  await db.property.update({ where: { id: propertyId }, data: { status: "PENDING_APPROVAL" } });
  revalidatePath("/admin/properties");
}

export async function publishProperty(propertyId: string) {
  await requireAdminAction();
  const property = await db.property.findUnique({ where: { id: propertyId } });
  if (!property) throw new Error("Bien introuvable.");
  await db.property.update({
    where: { id: propertyId },
    data: { status: "PUBLISHED", publishedAt: property.publishedAt ?? new Date() },
  });
  revalidatePath("/admin/properties");
  revalidatePath(`/biens/${property.slug}`);
  revalidatePath("/biens");
}

export async function rejectProperty(propertyId: string) {
  await requireAdminAction();
  await db.property.update({ where: { id: propertyId }, data: { status: "DRAFT" } });
  revalidatePath("/admin/properties");
}

export async function unpublishProperty(propertyId: string) {
  const { property } = await assertOwnedOrAdmin(propertyId);
  await db.property.update({ where: { id: propertyId }, data: { status: "UNPUBLISHED" } });
  revalidatePath("/admin/properties");
  revalidatePath(`/biens/${property.slug}`);
  revalidatePath("/biens");
}

export async function archiveProperty(propertyId: string) {
  const { property } = await assertOwnedOrAdmin(propertyId);
  await db.property.update({ where: { id: propertyId }, data: { status: "ARCHIVED" } });
  revalidatePath("/admin/properties");
  revalidatePath(`/biens/${property.slug}`);
  revalidatePath("/biens");
}

export async function setAvailability(propertyId: string, availability: string) {
  const { property } = await assertOwnedOrAdmin(propertyId);
  if (!["AVAILABLE", "UNDER_OFFER", "SOLD", "RENTED"].includes(availability)) return;
  await db.property.update({
    where: { id: propertyId },
    data: { availability: availability as "AVAILABLE" | "UNDER_OFFER" | "SOLD" | "RENTED" },
  });
  revalidatePath("/admin/properties");
  revalidatePath(`/biens/${property.slug}`);
}

export async function uploadImages(
  propertyId: string,
  formData: FormData
): Promise<{ error?: string }> {
  const { property } = await assertOwnedOrAdmin(propertyId);
  const files = formData.getAll("images").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length === 0) return {};

  // Vercel's disk is read-only: without the token, saveUploadedImage can only fail.
  if (process.env.VERCEL && !process.env.BLOB_READ_WRITE_TOKEN) {
    console.error("uploadImages: BLOB_READ_WRITE_TOKEN is not set");
    return { error: "le stockage des photos n’est pas branché sur le site" };
  }

  const existingCount = await db.image.count({ where: { propertyId } });

  let position = existingCount;
  try {
    for (const file of files) {
      const url = await saveUploadedImage(file);
      await db.image.create({
        data: { propertyId, url, altText: property.title, position: position++ },
      });
    }
  } catch (err) {
    console.error("uploadImages failed", err);
    return { error: `le stockage des photos a refusé l’envoi — ${storageFailureReason(err)}` };
  }

  revalidatePath(`/admin/properties/${propertyId}/edit`);
  revalidatePath(`/biens/${property.slug}`);
  return {};
}

export async function deleteImage(propertyId: string, imageId: string) {
  const { property } = await assertOwnedOrAdmin(propertyId);
  const image = await db.image.findFirst({ where: { id: imageId, propertyId } });
  if (!image) return;

  await db.image.delete({ where: { id: imageId } });
  await deleteUploadedImage(image.url);

  revalidatePath(`/admin/properties/${propertyId}/edit`);
  revalidatePath(`/biens/${property.slug}`);
}

export async function reorderImages(propertyId: string, orderedIds: string[]) {
  await assertOwnedOrAdmin(propertyId);
  await db.$transaction(
    orderedIds.map((id, index) =>
      db.image.update({ where: { id }, data: { position: index } })
    )
  );
  revalidatePath(`/admin/properties/${propertyId}/edit`);
}

/**
 * The file goes browser → this server → Blob storage: a same-origin
 * request from the browser's point of view, so categorically immune to the
 * cross-origin CORS issues a direct-to-Blob client upload ran into on one
 * environment. Bounded by the route's maxDuration (60s), well within
 * budget for these file sizes.
 */
export async function uploadBrochureFile(
  propertyId: string,
  formData: FormData
): Promise<{ error?: string }> {
  const { property } = await assertOwnedOrAdmin(propertyId);
  const file = formData.get("brochure");
  if (!(file instanceof File) || file.size === 0) return {};

  let url: string;
  try {
    url = await saveUploadedImage(file, "documents", "document");
  } catch (err) {
    console.error("uploadBrochureFile failed", err);
    return { error: `le stockage a refusé le fichier — ${storageFailureReason(err)}` };
  }
  if (property.brochureUrl) await deleteUploadedImage(property.brochureUrl);
  await db.property.update({ where: { id: propertyId }, data: { brochureUrl: url } });

  revalidatePath(`/admin/properties/${propertyId}/edit`);
  revalidatePath(`/biens/${property.slug}`);
  return {};
}

export async function deleteBrochure(propertyId: string) {
  const { property } = await assertOwnedOrAdmin(propertyId);
  if (!property.brochureUrl) return;

  await deleteUploadedImage(property.brochureUrl);
  await db.property.update({ where: { id: propertyId }, data: { brochureUrl: null } });

  revalidatePath(`/admin/properties/${propertyId}/edit`);
  revalidatePath(`/biens/${property.slug}`);
}

/** Same-origin server-proxied upload — see uploadBrochureFile for why. */
export async function uploadFloorPlanFiles(
  propertyId: string,
  formData: FormData
): Promise<{ error?: string }> {
  const { property } = await assertOwnedOrAdmin(propertyId);
  const files = formData.getAll("floorPlans").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length === 0) return {};

  const existingCount = await db.floorPlan.count({ where: { propertyId } });
  let position = existingCount;
  try {
    for (const file of files) {
      const url = await saveUploadedImage(file, "floor-plans", "document");
      const label = file.name.replace(/\.pdf$/i, "").trim() || "Plan";
      await db.floorPlan.create({
        data: { propertyId, url, label, position: position++ },
      });
    }
  } catch (err) {
    console.error("uploadFloorPlanFiles failed", err);
    return { error: `le stockage a refusé le fichier — ${storageFailureReason(err)}` };
  }

  revalidatePath(`/admin/properties/${propertyId}/edit`);
  revalidatePath(`/biens/${property.slug}`);
  return {};
}

export async function deleteFloorPlan(propertyId: string, floorPlanId: string) {
  const { property } = await assertOwnedOrAdmin(propertyId);
  const plan = await db.floorPlan.findFirst({ where: { id: floorPlanId, propertyId } });
  if (!plan) return;

  await db.floorPlan.delete({ where: { id: floorPlanId } });
  await deleteUploadedImage(plan.url);

  revalidatePath(`/admin/properties/${propertyId}/edit`);
  revalidatePath(`/biens/${property.slug}`);
}

export type UnitsFormState = { error?: string; success?: boolean };

/**
 * Parses the bulk "one lot per line" textarea format:
 * étage | lot | surface (m²) | terrasse (m², optional) | prix (MAD)
 * Replaces the full lot grid for the property on each save — matches how
 * agencies actually maintain these (re-pasting an updated price list).
 */
export async function saveProjectUnits(
  propertyId: string,
  _prevState: UnitsFormState,
  formData: FormData
): Promise<UnitsFormState> {
  const { property } = await assertOwnedOrAdmin(propertyId);
  const raw = String(formData.get("units") || "");

  const lines = raw.split("\n").map((l) => l.trim()).filter(Boolean);
  const units: {
    floorLabel: string;
    lotNumber: number;
    surfaceArea: number;
    terraceArea: number | null;
    price: number;
  }[] = [];

  for (const line of lines) {
    const parts = line.split("|").map((p) => p.trim());
    if (parts.length !== 5) {
      return {
        error: `Ligne invalide : "${line}". Format attendu (5 champs) : étage | lot | surface | terrasse | prix`,
      };
    }
    const [floorLabel, lotNumberRaw, surfaceRaw, terraceRaw, priceRaw] = parts;
    const lotNumber = Number(lotNumberRaw);
    const surfaceArea = Number(surfaceRaw);
    const terraceArea = terraceRaw ? Number(terraceRaw) : null;
    const price = Number(priceRaw);
    if (!floorLabel || !Number.isFinite(lotNumber) || !Number.isFinite(surfaceArea) || !Number.isFinite(price)) {
      return {
        error: `Ligne invalide : "${line}". Format attendu (5 champs) : étage | lot | surface | terrasse | prix`,
      };
    }
    units.push({ floorLabel, lotNumber, surfaceArea, terraceArea, price });
  }

  await db.$transaction([
    db.projectUnit.deleteMany({ where: { propertyId } }),
    db.projectUnit.createMany({
      data: units.map((u, i) => ({ propertyId, ...u, position: i })),
    }),
  ]);

  revalidatePath(`/admin/properties/${propertyId}/edit`);
  revalidatePath(`/biens/${property.slug}`);
  return { success: true };
}
