import { notFound } from "next/navigation";
import { BackLink, Card, Badge, PageHeader } from "@/components/ui";
import { findUsuario } from "@/lib/mock-data";

const estadoTono = {
  activo: "verde",
  inactivo: "gris",
} as const;

const permisosPorRol: Record<string, string[]> = {
  Administrador: [
    "Gestionar catálogo de árboles",
    "Validar y conciliar pagos",
    "Enviar notificaciones masivas",
    "Ver reportes y exportar a Excel",
    "Administrar usuarios y permisos",
  ],
  Guardabosque: [
    "Registrar fotos en campo",
    "Ver catálogo de árboles asignados",
  ],
  Adoptante: [
    "Ver portal propio (galería, pagos, certificado)",
    "Subir soporte de pago",
    "Renovar su adopción",
  ],
};

export default async function UsuarioDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const usuario = findUsuario(id);
  if (!usuario) notFound();

  const permisos = permisosPorRol[usuario.rol] ?? [];

  return (
    <div>
      <BackLink href="/panel/usuarios" label="Usuarios y seguridad" />
      <PageHeader
        title={usuario.nombre}
        description={usuario.correo}
        action={<Badge tone={estadoTono[usuario.estado]}>{usuario.estado}</Badge>}
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <p className="mb-3 text-sm font-semibold text-muted-foreground">Rol</p>
          <p className="text-lg font-medium">{usuario.rol}</p>
          <p className="mt-4 text-sm text-muted-foreground">Último acceso</p>
          <p className="text-sm font-medium">{usuario.ultimoAcceso}</p>
        </Card>

        <Card className="lg:col-span-2">
          <p className="mb-3 text-sm font-semibold text-muted-foreground">
            Permisos asignados
          </p>
          <ul className="space-y-2 text-sm">
            {permisos.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                {p}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
