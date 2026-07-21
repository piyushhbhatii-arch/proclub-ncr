"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ImagePlus, Pencil, Plus, Save, Trash2 } from "lucide-react";
import { schemas, type Field } from "@/lib/adminSchemas";
import { cn } from "@/lib/utils";

type Record = { [k: string]: unknown };

function toFieldValue(field: Field, value: unknown): string | boolean {
  if (field.type === "boolean") return Boolean(value);
  if (field.type === "list" || field.type === "gallery") return Array.isArray(value) ? (value as string[]).join("\n") : "";
  if (value == null) return "";
  return String(value);
}

function fromForm(fields: Field[], form: Record): Record {
  const out: Record = {};
  for (const f of fields) {
    const raw = form[f.name];
    if (f.type === "number") {
      out[f.name] = raw === "" || raw == null ? undefined : Number(raw);
    } else if (f.type === "boolean") {
      out[f.name] = Boolean(raw);
    } else if (f.type === "list" || f.type === "gallery") {
      const arr = String(raw ?? "")
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
      out[f.name] = arr;
    } else {
      out[f.name] = raw === "" ? undefined : raw;
    }
  }
  return out;
}

async function uploadFile(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const json = await res.json();
  return json.url as string;
}

export default function CollectionManager({ collection }: { collection: string }) {
  const schema = schemas[collection];
  const [items, setItems] = useState<Record[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Record | null>(null);
  const [form, setForm] = useState<Record>({});
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  const load = async () => {
    setLoading(true);
    const res = await fetch(`/api/admin/${collection}`);
    const json = await res.json();
    setItems(json.items ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collection]);

  const startNew = () => {
    const blank: Record = {};
    schema.fields.forEach((f) => (blank[f.name] = toFieldValue(f, undefined)));
    setForm(blank);
    setEditing({});
  };

  const startEdit = (item: Record) => {
    const filled: Record = {};
    schema.fields.forEach((f) => (filled[f.name] = toFieldValue(f, item[f.name])));
    setForm(filled);
    setEditing(item);
  };

  const save = async () => {
    setSaving(true);
    const record = fromForm(schema.fields, form);
    const res = await fetch(`/api/admin/${collection}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
    });
    setSaving(false);
    if (res.ok) {
      setEditing(null);
      setNotice("Saved. Changes are live on the site.");
      setTimeout(() => setNotice(""), 3000);
      load();
    } else {
      const j = await res.json().catch(() => ({}));
      setNotice(j.error || "Could not save.");
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this item? This cannot be undone.")) return;
    await fetch(`/api/admin/${collection}?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    load();
  };

  const setField = (name: string, value: unknown) => setForm((f) => ({ ...f, [name]: value }));

  // ── Form view ──────────────────────────────────────────
  if (editing) {
    return (
      <div className="mx-auto max-w-3xl">
        <button onClick={() => setEditing(null)} className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-gold">
          <ArrowLeft className="h-4 w-4" /> Back to {schema.label}
        </button>
        <h1 className="font-serif text-3xl text-foreground">
          {editing[schema.idField] ? "Edit" : "New"} {schema.singular}
        </h1>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {schema.fields.map((f) => (
            <FieldInput
              key={f.name}
              field={f}
              value={form[f.name]}
              onChange={(v) => setField(f.name, v)}
            />
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3">
          <button
            onClick={save}
            disabled={saving}
            className="inline-flex h-12 items-center gap-2 rounded-sm bg-gold px-6 text-sm font-semibold text-charcoal transition-colors hover:bg-gold-soft disabled:opacity-60"
          >
            <Save className="h-4 w-4" /> {saving ? "Saving…" : "Save"}
          </button>
          <button onClick={() => setEditing(null)} className="h-12 rounded-sm border border-border px-6 text-sm font-semibold text-foreground hover:border-gold">
            Cancel
          </button>
          {notice && <span className="text-sm text-gold">{notice}</span>}
        </div>
      </div>
    );
  }

  // ── List view ──────────────────────────────────────────
  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-foreground">{schema.label}</h1>
          <p className="mt-1 text-sm text-muted">{items.length} items · changes publish instantly</p>
        </div>
        <button onClick={startNew} className="inline-flex h-11 items-center gap-2 rounded-sm bg-charcoal px-5 text-sm font-semibold text-[#f7f4ef] hover:bg-gold hover:text-charcoal dark:bg-gold dark:text-charcoal">
          <Plus className="h-4 w-4" /> Add {schema.singular}
        </button>
      </div>

      {notice && <p className="mt-4 rounded-sm bg-gold-tint px-4 py-2 text-sm text-gold">{notice}</p>}

      {loading ? (
        <p className="mt-10 text-sm text-muted">Loading…</p>
      ) : (
        <div className="mt-6 space-y-2">
          {items.map((item, i) => {
            const id = String(item[schema.idField] ?? i);
            const img = schema.imageField ? (item[schema.imageField] as string) : undefined;
            return (
              <div key={id} className="flex items-center gap-4 rounded-md border border-border bg-surface p-3">
                {img ? (
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-sm">
                    <Image src={img} alt="" fill sizes="80px" className="object-cover" />
                  </div>
                ) : (
                  <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-sm bg-surface-2 font-serif text-lg text-gold">
                    {String(item[schema.titleField] ?? "?").slice(0, 2)}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-foreground">{String(item[schema.titleField] ?? "Untitled")}</p>
                  {schema.subtitleField && (
                    <p className="truncate text-xs text-muted">{String(item[schema.subtitleField] ?? "")}</p>
                  )}
                </div>
                <button onClick={() => startEdit(item)} className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-border px-3 text-xs font-semibold text-foreground hover:border-gold hover:text-gold">
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <button onClick={() => remove(id)} className="inline-flex h-9 items-center justify-center rounded-sm border border-border px-2.5 text-muted hover:border-red-400 hover:text-red-500">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
          {items.length === 0 && <p className="rounded-md border border-dashed border-border py-16 text-center text-sm text-muted">No items yet. Add your first {schema.singular.toLowerCase()}.</p>}
        </div>
      )}
    </div>
  );
}

// ── Field input ──────────────────────────────────────────
function FieldInput({ field, value, onChange }: { field: Field; value: unknown; onChange: (v: unknown) => void }) {
  const [uploading, setUploading] = useState(false);
  const base = "h-11 w-full rounded-sm border border-border bg-surface px-3 text-sm text-foreground outline-none focus:border-gold";
  const wrap = field.full || field.type === "textarea" || field.type === "list" || field.type === "gallery" || field.type === "image" ? "sm:col-span-2" : "";

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadFile(file);
      if (field.type === "gallery") {
        const cur = String(value ?? "");
        onChange(cur ? `${cur}\n${url}` : url);
      } else {
        onChange(url);
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={wrap}>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">{field.label}</label>

      {field.type === "textarea" && (
        <textarea value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} rows={4} className="w-full rounded-sm border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-gold" />
      )}

      {(field.type === "list" || field.type === "gallery") && (
        <>
          <textarea value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} rows={4} className="w-full rounded-sm border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-gold" placeholder="One per line" />
          {field.type === "gallery" && (
            <label className="mt-2 inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-gold">
              <ImagePlus className="h-4 w-4" /> {uploading ? "Uploading…" : "Add image"}
              <input type="file" accept="image/*" onChange={onFile} className="hidden" />
            </label>
          )}
        </>
      )}

      {field.type === "image" && (
        <div className="flex items-center gap-3">
          <input value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} className={base} placeholder="Image URL or upload →" />
          <label className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-sm border border-border px-3 text-xs font-semibold text-foreground hover:border-gold">
            <ImagePlus className="h-4 w-4" /> {uploading ? "…" : "Upload"}
            <input type="file" accept="image/*" onChange={onFile} className="hidden" />
          </label>
        </div>
      )}

      {field.type === "select" && (
        <select value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} className={base}>
          <option value="">—</option>
          {field.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      )}

      {field.type === "boolean" && (
        <button
          type="button"
          onClick={() => onChange(!value)}
          className={cn("flex h-11 w-full items-center gap-3 rounded-sm border px-3 text-sm", value ? "border-gold bg-gold-tint text-gold" : "border-border text-muted")}
        >
          <span className={cn("h-4 w-4 rounded-sm border", value ? "border-gold bg-gold" : "border-border")} />
          {value ? "Yes" : "No"}
        </button>
      )}

      {(field.type === "text" || field.type === "number") && (
        <input
          type={field.type === "number" ? "number" : "text"}
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          className={base}
        />
      )}

      {field.help && <p className="mt-1 text-[11px] text-muted-2">{field.help}</p>}
    </div>
  );
}
