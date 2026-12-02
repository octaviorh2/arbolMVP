import { FileSpreadsheet, TrendingUp, Clock, RefreshCcw, Trees } from "lucide-react";
import { PageHeader, Card, StatTile, Badge } from "@/components/ui";
import { kpisAdmin, adopciones } from "@/lib/mock-data";

const icons = [TrendingUp, Clock, RefreshCcw, Trees];

const estadoTono = {
  vigente: "verde",
  "por vencer": "ambar",
  vencido: "rojo",
} as const;

export default function AdminPage() {
  return (
    <div>
      <PageHeader
        title="Panel de administración"
        description="Ingresos, pagos pendientes, renovaciones y exportación a Excel."
        action={
          <button className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-brand-foreground">
            <FileSpreadsheet size={16} />
            Exportar a Excel
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpisAdmin.map((kpi, i) => (
          <StatTile
            key={kpi.etiqueta}
            icon={icons[i]}
            label={kpi.etiqueta}
            value={kpi.valor}
            hint={kpi.variacion}
          />
        ))}
      </div>

      <h2 className="mb-4 mt-10 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        Renovaciones próximas
      </h2>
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
              <tr key={a.id} className="border-b border-border last:border-0">
                <td className="px-5 py-3 font-medium">{a.adoptante}</td>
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
