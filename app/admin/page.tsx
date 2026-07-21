import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { collectionList } from "@/lib/adminSchemas";
import { getCollection } from "@/lib/store.server";

export default async function AdminDashboard() {
  const counts = await Promise.all(
    collectionList.map(async (c) => ({ ...c, count: (await getCollection(c.key)).length }))
  );

  return (
    <div>
      <h1 className="font-serif text-3xl text-foreground">Welcome back</h1>
      <p className="mt-2 text-sm text-muted">
        Manage everything on your site here — no coding required. Changes save instantly to your content files.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {counts.map((c) => (
          <Link
            key={c.key}
            href={`/admin/${c.key}`}
            className="group rounded-md border border-border bg-surface p-6 transition-colors hover:border-gold"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted">{c.label}</p>
                <p className="mt-1 font-serif text-4xl text-foreground">{c.count}</p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-muted transition-colors group-hover:text-gold" />
            </div>
            <p className="mt-4 text-xs text-muted-2">Add, edit or remove {c.label.toLowerCase()}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-md border border-border bg-surface-2 p-6">
        <h2 className="font-serif text-xl text-foreground">How it works</h2>
        <ul className="mt-3 space-y-2 text-sm text-muted">
          <li>• Edits are saved to JSON files in <code className="text-gold">/data</code> and appear on the live site immediately.</li>
          <li>• Upload images directly in any editor — they&rsquo;re stored in <code className="text-gold">/public/uploads</code>.</li>
          <li>• Set an <code className="text-gold">ADMIN_PASSWORD</code> environment variable to secure this console in production.</li>
        </ul>
      </div>
    </div>
  );
}
