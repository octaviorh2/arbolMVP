"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MapPinned,
  ClipboardList,
  Receipt,
  Camera,
  BellRing,
  UserRound,
  BarChart3,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import { Logomark } from "@/components/logomark";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

const items = [
  { href: "/panel", label: "Inicio", icon: LayoutDashboard },
  { href: "/panel/catalogo", label: "Catálogo y mapa", icon: MapPinned },
  { href: "/panel/adopciones", label: "Adopciones y planes", icon: ClipboardList },
  { href: "/panel/pagos", label: "Pagos y conciliación", icon: Receipt },
  { href: "/panel/bitacora", label: "Bitácora de fotos", icon: Camera },
  { href: "/panel/notificaciones", label: "Notificaciones", icon: BellRing },
  { href: "/panel/portal", label: "Portal del adoptante", icon: UserRound },
  { href: "/panel/admin", label: "Panel de administración", icon: BarChart3 },
  { href: "/panel/usuarios", label: "Usuarios y seguridad", icon: ShieldCheck },
];

function isActive(pathname: string, href: string) {
  if (href === "/panel") return pathname === "/panel";
  return pathname === href || pathname.startsWith(href + "/");
}

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 px-3">
      {items.map(({ href, label, icon: Icon }) => {
        const active = isActive(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              active
                ? "bg-brand text-brand-foreground"
                : "text-foreground/80 hover:bg-brand-soft hover:text-foreground"
            }`}
          >
            <Icon size={18} strokeWidth={2} className="shrink-0" />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function BackToSite({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="mt-auto border-t border-border px-3 py-3">
      <Link
        href="/"
        onClick={onNavigate}
        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-brand-soft hover:text-foreground"
      >
        <ArrowLeft size={16} />
        Volver al sitio público
      </Link>
    </div>
  );
}

export function Sidebar({
  mobileOpen,
  onClose,
}: {
  mobileOpen: boolean;
  onClose: () => void;
}) {
  return (
    <>
      <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:flex-col lg:border-r lg:border-border lg:bg-surface">
        <div className="flex items-center gap-2 px-5 py-5">
          <Logomark className="h-6 w-6 text-brand" />
          <span className="font-heading text-base font-semibold tracking-tight">
            Árbol Vivo
          </span>
        </div>
        <SidebarNav />
        <BackToSite />
      </aside>

      <Sheet open={mobileOpen} onOpenChange={(open) => !open && onClose()}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetHeader className="flex-row items-center gap-2 px-5 py-5">
            <Logomark className="h-6 w-6 text-brand" />
            <SheetTitle>Árbol Vivo</SheetTitle>
          </SheetHeader>
          <SidebarNav onNavigate={onClose} />
          <BackToSite onNavigate={onClose} />
        </SheetContent>
      </Sheet>
    </>
  );
}
