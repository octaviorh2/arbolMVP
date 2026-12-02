import { notFound } from "next/navigation";
import { FileText, Check, X } from "lucide-react";
import { BackLink, Card, Badge, PageHeader } from "@/components/ui";
import { Button } from "@/components/ui/button";
import { findPago } from "@/lib/mock-data";

const estadoTono = {
  pendiente: "ambar",
  validado: "verde",
  rechazado: "rojo",
} as const;

export default async function PagoDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pago = findPago(id);
  if (!pago) notFound();

  return (
    <div>
      <BackLink href="/panel/pagos" label="Pagos y conciliación" />
      <PageHeader
        title={`Pago de ${pago.adoptante}`}
        description={`${pago.fecha} · ${pago.metodo}`}
        action={<Badge tone={estadoTono[pago.estado]}>{pago.estado}</Badge>}
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="flex h-56 flex-col items-center justify-center gap-2 text-muted-foreground lg:col-span-2">
          <FileText size={28} className="text-brand" />
          <p className="text-sm">{pago.soporte}</p>
        </Card>

        <Card className="flex flex-col gap-3">
          <p className="text-sm font-semibold text-muted-foreground">Conciliar</p>
          <Button>
            <Check size={16} />
            Validar pago
          </Button>
          <Button variant="destructive">
            <X size={16} />
            Rechazar soporte
          </Button>
        </Card>

        <Card className="lg:col-span-3">
          <p className="mb-3 text-sm font-semibold text-muted-foreground">Detalle</p>
          <dl className="grid gap-2 text-sm sm:grid-cols-2">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Monto</dt>
              <dd className="font-mono font-medium">{pago.monto}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Método</dt>
              <dd className="font-medium">{pago.metodo}</dd>
            </div>
          </dl>
        </Card>
      </div>
    </div>
  );
}
