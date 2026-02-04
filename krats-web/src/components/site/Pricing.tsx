import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const plans = [
  {
    name: "Başlangıç",
    price: "₺ —",
    note: "Küçük ekipler",
    items: ["Randevu & hasta yönetimi", "Temel raporlar", "E-posta destek"],
    cta: { label: "Teklif Al", href: "/demo" },
    highlight: false,
  },
  {
    name: "Pro",
    price: "₺ —",
    note: "Büyüyen klinikler",
    items: ["Finans & tahsilat", "Stok takibi", "Öncelikli destek"],
    cta: { label: "Demo İste", href: "/demo" },
    highlight: true,
  },
  {
    name: "Kurumsal",
    price: "₺ —",
    note: "Çok şubeli yapı",
    items: ["Rol bazlı yetki", "Gelişmiş raporlama", "Özel entegrasyonlar"],
    cta: { label: "İletişime Geç", href: "/destek" },
    highlight: false,
  },
];

export function Pricing() {
  return (
    <section className="py-10">
      <div>
        <h2 className="text-2xl font-semibold">Fiyatlandırma</h2>
        <p className="mt-2 text-sm text-muted">
          İhtiyacınıza göre ölçeklenebilen planlar. (Tutarları sonradan netleştiririz.)
        </p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {plans.map((p) => (
          <Card
            key={p.name}
            className={p.highlight ? "border-primary/40 shadow-md" : ""}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="text-lg font-semibold">{p.name}</div>
                {p.highlight && (
                  <span className="rounded-full bg-accent/15 px-3 py-1 text-xs text-accent">
                    Önerilen
                  </span>
                )}
              </div>
              <div className="mt-3 text-3xl font-semibold">{p.price}</div>
              <div className="mt-1 text-sm text-muted">{p.note}</div>
            </CardHeader>

            <CardContent>
              <ul className="space-y-2 text-sm text-muted">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-secondary" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <Button
                  href={p.cta.href}
                  variant={p.highlight ? "primary" : "outline"}
                  className="w-full"
                >
                  {p.cta.label}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}