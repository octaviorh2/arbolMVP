import Link from "next/link";
import { Upload } from "lucide-react";
import { PageHeader, Card, Badge } from "@/components/ui";
import { pagos } from "@/lib/mock-data";

const estadoTono = {
  pendiente: "ambar",
  validado: "verde",
  rechazado: "rojo",
} as const;

export default function PagosPage() {
  return (
    <div>
      <PageHeader
        title="Pagos y conciliación"
        description="El adoptante sube el soporte de la consignación y el administrador lo valida."
        action={
          <Link
            href="#"
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-brand-foreground"
          >
            <Upload size={16} />
            Subir soporte
          </Link>
        }
      />

      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="px-5 py-3 font-medium">Adoptante</th>
              <th className="px-5 py-3 font-medium">Monto</th>
              <th className="px-5 py-3 font-medium">Fecha</th>
              <th className="px-5 py-3 font-medium">Método</th>
              <th className="px-5 py-3 font-medium">Soporte</th>
              <th className="px-5 py-3 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            {pagos.map((p) => (
              <tr
                key={p.id}
                className="border-b border-border last:border-0 hover:bg-brand-soft/40"
              >
                <td className="px-5 py-3">
                  <Link href={`/panel/pagos/${p.id}`} className="font-medium hover:text-brand">
                    {p.adoptante}
                  </Link>
                </td>
                <td className="px-5 py-3 font-mono">{p.monto}</td>
                <td className="px-5 py-3 text-muted-foreground">{p.fecha}</td>
                <td className="px-5 py-3 text-muted-foreground">{p.metodo}</td>
                <td className="px-5 py-3 text-muted-foreground">{p.soporte}</td>
                <td className="px-5 py-3">
                  <Badge tone={estadoTono[p.estado]}>{p.estado}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
