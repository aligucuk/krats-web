import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";

export default function Page() {
  return (
    <div className="py-10">
      <h1 className="text-3xl font-semibold">Demo Talebi</h1>
      <p className="mt-2 text-sm text-muted">
        Bilgilerinizi bırakın, size uygun bir demo planlayalım.
      </p>

      <Card className="mt-6">
        <CardHeader>
          <div className="font-semibold">Demo formu</div>
          <div className="text-sm text-muted">Şimdilik frontend-only. Sonra backend’e bağlarız.</div>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-1">
              <span className="text-sm">Ad Soyad</span>
              <input className="h-11 rounded-xl border border-border bg-bg px-3" placeholder="Ad Soyad" />
            </label>
            <label className="grid gap-1">
              <span className="text-sm">E-posta</span>
              <input className="h-11 rounded-xl border border-border bg-bg px-3" placeholder="ornek@mail.com" />
            </label>
            <label className="grid gap-1 md:col-span-2">
              <span className="text-sm">Klinik / Şirket</span>
              <input className="h-11 rounded-xl border border-border bg-bg px-3" placeholder="Klinik adı" />
            </label>
            <label className="grid gap-1 md:col-span-2">
              <span className="text-sm">Not</span>
              <textarea className="min-h-28 rounded-xl border border-border bg-bg px-3 py-2" placeholder="İhtiyaçlarınız..." />
            </label>

            <div className="md:col-span-2">
              <Button type="submit" className="w-full">Gönder</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}