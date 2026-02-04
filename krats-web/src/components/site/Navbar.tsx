import Link from "next/link";
import { Button } from "@/components/ui/Button";

const nav = [
  { href: "/ozellikler", label: "Özellikler" },
  { href: "/fiyatlandirma", label: "Fiyatlandırma" },
  { href: "/demo", label: "Demo" },
  { href: "/blog", label: "Blog" },
  { href: "/destek", label: "Destek" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
              K
            </span>
            <span>KRATS</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {nav.map((x) => (
              <Link
                key={x.href}
                href={x.href}
                className="text-sm text-muted hover:text-fg transition"
              >
                {x.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="outline" href="/demo" className="hidden sm:inline-flex">
              Demo İste
            </Button>
            <Button href="/fiyatlandirma">Fiyatları Gör</Button>
          </div>
        </div>
      </div>
    </header>
  );
}