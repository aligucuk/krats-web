import { Pricing } from "@/components/site/Pricing";

export default function Page() {
  return (
    <div className="py-10">
      <h1 className="text-3xl font-semibold">Fiyatlandırma</h1>
      <p className="mt-2 text-sm text-muted">
        Planlarınızı ihtiyacınıza göre şekillendirelim.
      </p>
      <Pricing />
    </div>
  );
}