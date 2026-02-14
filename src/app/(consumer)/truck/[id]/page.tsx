export default async function TruckDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="px-5 py-6">
      <h1 className="text-2xl font-extrabold text-charcoal">Truck Detail</h1>
      <p className="mt-2 text-sm text-charcoal/50">
        Truck {id} — coming soon
      </p>
    </div>
  );
}
