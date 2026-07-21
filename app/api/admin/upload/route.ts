import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/admin-store";
import { saveMedia } from "@/lib/store.server";
import { slugify } from "@/lib/utils";

export async function POST(req: Request) {
  if (!(await isAuthed())) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file" }, { status: 400 });

  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const base = slugify(file.name.replace(/\.[^.]+$/, "")) || "image";
  const filename = `${base}-${Date.now()}.${ext}`;

  const url = await saveMedia(filename, await file.arrayBuffer(), file.type || "image/jpeg");
  return NextResponse.json({ ok: true, url });
}
