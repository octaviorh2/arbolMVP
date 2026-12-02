import { notFound } from "next/navigation";
import Image from "next/image";
import { MapPinned, QrCode, Trees, History } from "lucide-react";
import { BackLink, Card, Badge, PageHeader } from "@/components/ui";
import { findTree } from "@/lib/mock-data";

const estadoTono = {
  adoptado: "verde",
  disponible: "azul",
  "en revisión": "ambar",
} as const;

export default async function TreeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tree = findTree(id);
  if (!tree) notFound();

  return (
    <div>
      <BackLink href="/panel/catalogo" label="Catálogo y mapa" />
      <PageHeader
        title={`${tree.codigo} · ${tree.especie}`}
        description={tree.zona}
        action={<Badge tone={estadoTono[tree.estado]}>{tree.estado}</Badge>}
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="relative h-56 overflow-hidden p-0 lg:col-span-2">
          <Image
            src={`${tree.foto}?auto=format&fit=crop&w=1200&q=80`}
            alt={tree.especie}
            fill
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover"
            priority
          />
          <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1.5 text-xs font-mono backdrop-blur">
            <MapPinned size={14} className="text-brand" />
            {tree.coordenadas}
          </div>
        </Card>

        <Card className="flex flex-col items-center justify-center gap-3 border-t-2 border-t-brass text-center">
          <div className="rounded-lg border border-brass/40 p-4 text-brass">
            <QrCode size={64} />
          </div>
          <p className="text-sm text-muted-foreground">Placa física con código QR</p>
        </Card>

        <Card>
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <Trees size={16} />
            Datos del árbol
          </p>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Código</dt>
              <dd className="font-mono font-medium">{tree.codigo}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Especie</dt>
              <dd className="font-medium">{tree.especie}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Zona</dt>
              <dd className="font-medium">{tree.zona}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Coordenadas</dt>
              <dd className="font-mono font-medium">{tree.coordenadas}</dd>
            </div>
          </dl>
        </Card>

        <Card className="lg:col-span-2">
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <History size={16} />
            Adopción actual
          </p>
          {tree.adoptante ? (
            <p className="text-sm">
              Adoptado por <span className="font-medium">{tree.adoptante}</span>.
              Última foto registrada: {tree.fotoMes}.
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              Este árbol está disponible para adopción.
            </p>
          )}
        </Card>
      </div>
    </div>
  );
}
