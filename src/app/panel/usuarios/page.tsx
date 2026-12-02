import Link from "next/link";
import { UserPlus, ShieldCheck } from "lucide-react";
import { PageHeader, Card, Badge } from "@/components/ui";
import { usuarios } from "@/lib/mock-data";

const estadoTono = {
  activo: "verde",
  inactivo: "gris",
} as const;

export default function UsuariosPage() {
  return (
    <div>
      <PageHeader
        title="Usuarios y seguridad"
        description="Permisos según el tipo de usuario y protección de datos personales (Ley 1581)."
        action={
          <Link
            href="#"
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-brand-foreground"
          >
            <UserPlus size={16} />
            Nuevo usuario
          </Link>
        }
      />

      <Card className="mb-6 flex items-start gap-3">
        <ShieldCheck size={20} className="mt-0.5 shrink-0 text-brand" />
        <p className="text-sm text-muted-foreground">
          Los datos personales se tratan conforme a la Ley 1581 de 2012. Las
          copias de seguridad se ejecutan diariamente a las 2:00 a. m.
        </p>
      </Card>

      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="px-5 py-3 font-medium">Nombre</th>
              <th className="px-5 py-3 font-medium">Rol</th>
              <th className="px-5 py-3 font-medium">Correo</th>
              <th className="px-5 py-3 font-medium">Último acceso</th>
              <th className="px-5 py-3 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u) => (
              <tr
                key={u.id}
                className="border-b border-border last:border-0 hover:bg-brand-soft/40"
              >
                <td className="px-5 py-3">
                  <Link href={`/panel/usuarios/${u.id}`} className="font-medium hover:text-brand">
                    {u.nombre}
                  </Link>
                </td>
                <td className="px-5 py-3 text-muted-foreground">{u.rol}</td>
                <td className="px-5 py-3 text-muted-foreground">{u.correo}</td>
                <td className="px-5 py-3 text-muted-foreground">{u.ultimoAcceso}</td>
                <td className="px-5 py-3">
                  <Badge tone={estadoTono[u.estado]}>{u.estado}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
