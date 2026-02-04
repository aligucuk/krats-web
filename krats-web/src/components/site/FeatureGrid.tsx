import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { CalendarDays, Users, Wallet, Boxes, Sparkles, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: CalendarDays,
    title: "Randevu Yönetimi",
    desc: "Takvim, hatırlatma ve doluluk yönetimi ile düzenli akış.",
  },
  {
    icon: Users,
    title: "Hasta Profili",
    desc: "Geçmiş işlemler, notlar, belgeler ve takip planları.",
  },
  {
    icon: Wallet,
    title: "Finans & Tahsilat",
    desc: "Ödeme kayıtları, paketler, raporlar ve dönemsel analiz.",
  },
  {
    icon: Boxes,
    title: "Stok Takibi",
    desc: "Minimum stok uyarıları ve sarf/ürün envanter kontrolü.",
  },
  {
    icon: Sparkles,
    title: "Akıllı Asistan",
    desc: "Özetleme, öneri ve otomasyonlarla zaman kazanın.",
  },
  {
    icon: ShieldCheck,
    title: "Güvenlik",
    desc: "Rol bazlı erişim, denetim izi ve güvenli oturum yönetimi.",
  },
];

export function FeatureGrid() {
  return (
    <section className="py-10">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h2 className="text-2xl font-semibold">Öne çıkan özellikler</h2>
          <p className="mt-2 text-sm text-muted">
            Klinik operasyonlarının tamamını tek yerde toplayın.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <Card key={f.title} className="hover:shadow-md transition">
            <CardHeader>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <f.icon size={18} />
              </div>
              <div className="mt-3 font-semibold">{f.title}</div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted">{f.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}