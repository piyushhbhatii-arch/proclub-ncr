import { NextResponse } from "next/server";
import { schemas } from "@/lib/adminSchemas";
import { isAuthed } from "@/lib/admin-store";
import { deleteRecord, getCollection, upsertRecord } from "@/lib/store.server";

async function guard(collection: string) {
  if (!(await isAuthed())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  if (!schemas[collection]) return NextResponse.json({ error: "Unknown collection" }, { status: 404 });
  return null;
}

export async function GET(_req: Request, { params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  const blocked = await guard(collection);
  if (blocked) return blocked;
  return NextResponse.json({ items: await getCollection(collection) });
}

export async function POST(req: Request, { params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  const blocked = await guard(collection);
  if (blocked) return blocked;
  const body = await req.json();
  const schema = schemas[collection];
  if (!body[schema.idField]) {
    return NextResponse.json({ error: `Missing ${schema.idField}` }, { status: 400 });
  }
  const saved = await upsertRecord(collection, schema.idField, body);
  return NextResponse.json({ ok: true, record: saved });
}

export async function DELETE(req: Request, { params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  const blocked = await guard(collection);
  if (blocked) return blocked;
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await deleteRecord(collection, schemas[collection].idField, id);
  return NextResponse.json({ ok: true });
}
