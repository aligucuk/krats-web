import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="pt-14 pb-10">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-secondary" />
            Yeni nesil klinik yönetimi
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            Klinik operasyonlarınızı tek panelden yönetin.
          </h1>

          <p className="mt-4 text-base text-muted md:text-lg">
            Randevu, hasta, finans, stok ve rapor süreçlerini hızlı, güvenli ve anlaşılır
            bir deneyimde birleştirin.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/demo" size="lg">
              Demo İste
            </Button>
            <Button href="/ozellikler" variant="outline" size="lg">
              Özelliklere Bak
            </Button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 text-xs text-muted">
            <div>
              <div className="text-fg font-semibold">Hızlı</div>
              <div>Modern arayüz</div>
            </div>
            <div>
              <div className="text-fg font-semibold">Güvenli</div>
              <div>Rol bazlı erişim</div>
            </div>
            <div>
              <div className="text-fg font-semibold">Ölçeklenir</div>
              <div>Bulut uyumlu</div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-3xl bg-primary/10 blur-2xl" />
          <div className="rounded-3xl border border-border bg-card p-4 shadow-sm">
            <div className="rounded-2xl border border-border bg-bg p-4">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">Dashboard</div>
                <div className="text-xs text-muted">Bugün</div>
              </div>

              <div className="mt-4 grid gap-3">
                <div className="rounded-xl border border-border bg-card p-3">
                  <div className="text-xs text-muted">Randevular</div>
                  <div className="text-lg font-semibold">24</div>
                </div>
                <div className="rounded-xl border border-border bg-card p-3">
                  <div className="text-xs text-muted">Tahsilat</div>
                  <div className="text-lg font-semibold">₺ 18.450</div>
                </div>
                <div className="rounded-xl border border-border bg-card p-3">
                  <div className="text-xs text-muted">Stok Uyarıları</div>
                  <div className="text-lg font-semibold">3</div>
                </div>
              </div>

              <div className="mt-4 text-xs text-muted">
                * Görsel temsildir. Ürün ekranlarıyla değiştirilebilir.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}