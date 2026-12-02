import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader, Card, Badge } from "@/components/ui";
import { adopciones } from "@/lib/mock-data";

const estadoTono = {
  vigente: "verde",
  "por vencer": "ambar",
  vencido: "rojo",
} as const;

export default function AdopcionesPage() {
  return (
    <div>
      <PageHeader
        title="Adopciones y planes"
        description="Registro del adoptante, plan mensual o anual, vigencia y certificado."
        action={
          <Link
            href="#"
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-brand-foreground"
          >
            <Plus size={16} />
            Nueva adopción
          </Link>
        }
      />

      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="px-5 py-3 font-medium">Adoptante</th>
              <th className="px-5 py-3 font-medium">Árbol</th>
              <th className="px-5 py-3 font-medium">Plan</th>
              <th className="px-5 py-3 font-medium">Vence</th>
              <th className="px-5 py-3 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            {adopciones.map((a) => (
              <tr
                key={a.id}
                className="border-b border-border last:border-0 hover:bg-brand-soft/40"
              >
                <td className="px-5 py-3">
                  <Link href={`/panel/adopciones/${a.id}`} className="font-medium hover:text-brand">
                    {a.adoptante}
                  </Link>
                </td>
                <td className="px-5 py-3 text-muted-foreground">{a.arbol}</td>
                <td className="px-5 py-3">{a.plan}</td>
                <td className="px-5 py-3 text-muted-foreground">{a.vence}</td>
                <td className="px-5 py-3">
                  <Badge tone={estadoTono[a.estado]}>{a.estado}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
