import Link from "next/link";
import { Logomark } from "@/components/logomark";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div className="max-w-xs">
            <div className="flex items-center gap-2">
              <Logomark className="h-5 w-5 text-brand" />
              <span className="font-heading text-sm font-semibold tracking-tight">
                Árbol Vivo
              </span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Cada árbol, con dueño, cuidador y coordenadas.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
            <div>
              <p className="font-medium">Programa</p>
              <ul className="mt-2 space-y-1.5 text-muted-foreground">
                <li>
                  <a href="#quienes-somos" className="hover:text-foreground">
                    Quiénes somos
                  </a>
                </li>
                <li>
                  <a href="#como-funciona" className="hover:text-foreground">
                    Cómo funciona
                  </a>
                </li>
                <li>
                  <a href="#impacto" className="hover:text-foreground">
                    Impacto
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-medium">Acceso</p>
              <ul className="mt-2 space-y-1.5 text-muted-foreground">
                <li>
                  <Link href="/panel/catalogo" className="hover:text-foreground">
                    Adoptar un árbol
                  </Link>
                </li>
                <li>
                  <Link href="/panel/portal" className="hover:text-foreground">
                    Portal del adoptante
                  </Link>
                </li>
                <li>
                  <Link href="/panel" className="hover:text-foreground">
                    Panel interno
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-10 text-xs text-muted-foreground">
          Los datos personales se tratan conforme a la Ley 1581 de 2012. ·
          Árbol Vivo, {new Date().getFullYear()}.
        </p>
      </div>
    </footer>
  );
}
