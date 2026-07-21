import { getStore, type Store } from "@netlify/blobs";
import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";
import type { Property, Locality, Testimonial, TeamMember, BlogPost } from "./types";
import propertiesSeed from "@/data/properties.json";
import localitiesSeed from "@/data/localities.json";
import testimonialsSeed from "@/data/testimonials.json";
import teamSeed from "@/data/team.json";
import blogSeed from "@/data/blog.json";

/**
 * Content store. Uses Netlify Blobs in production (durable, survives redeploys)
 * and the local `data/*.json` files in development. Seeded from the bundled
 * JSON the first time a collection is read on Netlify.
 *
 * Server-only: never import from a Client Component.
 */

const seeds: Record<string, unknown[]> = {
  properties: propertiesSeed as unknown[],
  localities: localitiesSeed as unknown[],
  testimonials: testimonialsSeed as unknown[],
  team: teamSeed as unknown[],
  blog: blogSeed as unknown[],
};

let contentStore: Store | null | undefined;
function content(): Store | null {
  if (contentStore !== undefined) return contentStore;
  try {
    contentStore = getStore({ name: "pcn-content", consistency: "strong" });
  } catch {
    contentStore = null; // not on Netlify → fall back to filesystem
  }
  return contentStore;
}

let mediaStore: Store | null | undefined;
function media(): Store | null {
  if (mediaStore !== undefined) return mediaStore;
  try {
    mediaStore = getStore({ name: "pcn-media", consistency: "strong" });
  } catch {
    mediaStore = null;
  }
  return mediaStore;
}

const dataDir = path.join(process.cwd(), "data");
const dataFile = (name: string) => path.join(dataDir, `${name}.json`);

export async function getCollection<T = Record<string, unknown>>(name: string): Promise<T[]> {
  const store = content();
  if (store) {
    const existing = (await store.get(name, { type: "json" }).catch(() => null)) as T[] | null;
    if (existing) return existing;
    await store.setJSON(name, seeds[name] ?? []).catch(() => {});
    return (seeds[name] ?? []) as T[];
  }
  try {
    return JSON.parse(await readFile(dataFile(name), "utf8")) as T[];
  } catch {
    return (seeds[name] ?? []) as T[];
  }
}

export async function saveCollection(name: string, items: unknown[]) {
  const store = content();
  if (store) {
    await store.setJSON(name, items);
    return;
  }
  await mkdir(dataDir, { recursive: true });
  await writeFile(dataFile(name), JSON.stringify(items, null, 2), "utf8");
}

export async function upsertRecord(name: string, idField: string, record: Record<string, unknown>) {
  const items = await getCollection<Record<string, unknown>>(name);
  const idx = items.findIndex((it) => it[idField] === record[idField]);
  if (idx >= 0) items[idx] = record;
  else items.unshift(record);
  await saveCollection(name, items);
  return record;
}

export async function deleteRecord(name: string, idField: string, id: string) {
  const items = await getCollection<Record<string, unknown>>(name);
  await saveCollection(
    name,
    items.filter((it) => String(it[idField]) !== id)
  );
}

// ── Typed convenience getters (used by public pages) ────────
export const getProperties = () => getCollection<Property>("properties");
export const getLocalities = () => getCollection<Locality>("localities");
export const getTestimonials = () => getCollection<Testimonial>("testimonials");
export const getTeam = () => getCollection<TeamMember>("team");
export const getPosts = () => getCollection<BlogPost>("blog");

// ── Media ───────────────────────────────────────────────────
export async function saveMedia(filename: string, bytes: ArrayBuffer, contentType: string): Promise<string> {
  const store = media();
  if (store) {
    await store.set(filename, bytes, { metadata: { contentType } });
    return `/api/media/${filename}`;
  }
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, filename), Buffer.from(bytes));
  return `/uploads/${filename}`;
}

export async function getMedia(filename: string): Promise<{ data: ArrayBuffer; contentType: string } | null> {
  const store = media();
  if (!store) return null;
  const res = await store.getWithMetadata(filename, { type: "arrayBuffer" }).catch(() => null);
  if (!res) return null;
  return { data: res.data as ArrayBuffer, contentType: (res.metadata?.contentType as string) || "image/jpeg" };
}
