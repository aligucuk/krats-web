import Link from "next/link";

const legal = [
  { href: "/gizlilik-politikasi", label: "Gizlilik" },
  { href: "/kullanim-kosullari", label: "Kullanım Koşulları" },
  { href: "/cerez-politikasi", label: "Çerez Politikası" },
  { href: "/kvkk", label: "KVKK" },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <div className="font-semibold">KRATS</div>
            <p className="mt-2 text-sm text-muted">
              Klinik süreçlerinizi modern, hızlı ve anlaşılır bir panelde birleştirin.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
            {legal.map((x) => (
              <Link key={x.href} href={x.href} className="text-sm text-muted hover:text-fg">
                {x.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 text-xs text-muted">
          © {new Date().getFullYear()} KRATS. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}