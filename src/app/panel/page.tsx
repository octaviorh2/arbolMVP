import Link from "next/link";
import {
  MapPinned,
  ClipboardList,
  Receipt,
  Camera,
  BellRing,
  UserRound,
  BarChart3,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { PageHeader, Card, StatTile } from "@/components/ui";
import { kpisAdmin } from "@/lib/mock-data";

const modulos = [
  {
    href: "/panel/catalogo",
    icon: MapPinned,
    titulo: "Catálogo y mapa",
    descripcion: "Ficha por árbol con ubicación GPS y placa con código QR.",
  },
  {
    href: "/panel/adopciones",
    icon: ClipboardList,
    titulo: "Adopciones y planes",
    descripcion: "Registro del adoptante, plan mensual o anual y certificado.",
  },
  {
    href: "/panel/pagos",
    icon: Receipt,
    titulo: "Pagos y conciliación",
    descripcion: "Validación de soportes, estado de cuenta y pago en línea.",
  },
  {
    href: "/panel/bitacora",
    icon: Camera,
    titulo: "Bitácora de fotos",
    descripcion: "Registro en campo del guardabosque, con soporte sin señal.",
  },
  {
    href: "/panel/notificaciones",
    icon: BellRing,
    titulo: "Notificaciones",
    descripcion: "WhatsApp y correo para fotos, recordatorios y renovaciones.",
  },
  {
    href: "/panel/portal",
    icon: UserRound,
    titulo: "Portal del adoptante",
    descripcion: "Galería mensual, pagos, certificado y renovación.",
  },
  {
    href: "/panel/admin",
    icon: BarChart3,
    titulo: "Panel de administración",
    descripcion: "Ingresos, pendientes, renovaciones y exportes a Excel.",
  },
  {
    href: "/panel/usuarios",
    icon: ShieldCheck,
    titulo: "Usuarios y seguridad",
    descripcion: "Permisos por rol y protección de datos (Ley 1581).",
  },
];

export default function HomePage() {
  return (
    <div>
      <PageHeader
        title="Bienvenida, Diana"
        description="Resumen general del programa de adopción de árboles."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpisAdmin.map((kpi) => (
          <StatTile
            key={kpi.etiqueta}
            icon={BarChart3}
            label={kpi.etiqueta}
            value={kpi.valor}
            hint={kpi.variacion}
          />
        ))}
      </div>

      <h2 className="mb-4 mt-10 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        Módulos del sistema
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modulos.map(({ href, icon: Icon, titulo, descripcion }) => (
          <Link key={href} href={href} className="group">
            <Card className="flex h-full flex-col transition-shadow group-hover:shadow-md">
              <div className="mb-3 inline-flex w-fit rounded-lg bg-brand-soft p-2.5 text-brand">
                <Icon size={20} />
              </div>
              <p className="font-medium">{titulo}</p>
              <p className="mt-1 flex-1 text-sm text-muted-foreground">{descripcion}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand">
                Entrar
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
