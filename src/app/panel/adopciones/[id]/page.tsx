import { notFound } from "next/navigation";
import { Download, RefreshCcw } from "lucide-react";
import { BackLink, Card, Badge, PageHeader } from "@/components/ui";
import { Button } from "@/components/ui/button";
import { findAdopcion } from "@/lib/mock-data";

const estadoTono = {
  vigente: "verde",
  "por vencer": "ambar",
  vencido: "rojo",
} as const;

export default async function AdopcionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const adopcion = findAdopcion(id);
  if (!adopcion) notFound();

  return (
    <div>
      <BackLink href="/panel/adopciones" label="Adopciones y planes" />
      <PageHeader
        title={adopcion.adoptante}
        description={adopcion.arbol}
        action={<Badge tone={estadoTono[adopcion.estado]}>{adopcion.estado}</Badge>}
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <p className="mb-3 text-sm font-semibold text-muted-foreground">
            Detalle del plan
          </p>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Plan</dt>
              <dd className="font-medium">{adopcion.plan}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Inicio</dt>
              <dd className="font-medium">{adopcion.inicio}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Vence</dt>
              <dd className="font-medium">{adopcion.vence}</dd>
            </div>
          </dl>
        </Card>

        <Card className="flex flex-col gap-3">
          <p className="text-sm font-semibold text-muted-foreground">Acciones</p>
          <Button variant="outline">
            <Download size={16} />
            Descargar certificado
          </Button>
          <Button>
            <RefreshCcw size={16} />
            Renovar plan
          </Button>
        </Card>
      </div>
    </div>
  );
}
