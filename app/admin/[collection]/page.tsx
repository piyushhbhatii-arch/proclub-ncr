import { notFound } from "next/navigation";
import { schemas } from "@/lib/adminSchemas";
import CollectionManager from "@/components/admin/CollectionManager";

export default async function AdminCollectionPage({ params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  if (!schemas[collection]) notFound();
  return <CollectionManager collection={collection} />;
}
