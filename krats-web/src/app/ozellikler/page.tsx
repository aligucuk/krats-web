import { FeatureGrid } from "@/components/site/FeatureGrid";

export default function Page() {
  return (
    <div className="py-10">
      <h1 className="text-3xl font-semibold">Özellikler</h1>
      <p className="mt-2 text-sm text-muted">
        KRATS ile klinik süreçlerinizi uçtan uca yönetin.
      </p>
      <FeatureGrid />
    </div>
  );
}