import Link from "next/link";
import { Logomark } from "@/components/logomark";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "#quienes-somos", label: "Quiénes somos" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#impacto", label: "Impacto" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-2">
          <Logomark className="h-6 w-6 text-brand" />
          <span className="font-heading text-base font-semibold tracking-tight">
            Árbol Vivo
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-foreground">
              {link.label}
            </a>
          ))}
          <Link href="/panel/portal" className="hover:text-foreground">
            Portal del adoptante
          </Link>
        </nav>

        <Button asChild>
          <Link href="/panel/catalogo">Adoptar un árbol</Link>
        </Button>
      </div>
    </header>
  );
}
