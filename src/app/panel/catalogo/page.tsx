import Link from "next/link";
import Image from "next/image";
import { MapPinned, Search } from "lucide-react";
import { PageHeader, Card, Badge } from "@/components/ui";
import { trees } from "@/lib/mock-data";

const estadoTono = {
  adoptado: "verde",
  disponible: "azul",
  "en revisión": "ambar",
} as const;

export default function CatalogoPage() {
  return (
    <div>
      <PageHeader
        title="Catálogo y mapa"
        description="Ficha por árbol con ubicación GPS y placa con código QR."
      />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            placeholder="Buscar por código o especie…"
            className="w-full rounded-lg border border-border bg-surface py-2 pl-9 pr-3 text-sm outline-none focus:border-brand"
          />
        </div>
        <Link
          href="#"
          className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-brand-foreground"
        >
          <MapPinned size={16} />
          Ver en el mapa
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {trees.map((tree) => (
          <Link key={tree.id} href={`/panel/catalogo/${tree.id}`} className="group">
            <Card className="flex h-full flex-col overflow-hidden p-0 transition-shadow group-hover:shadow-md">
              <div className="relative h-36 w-full">
                <Image
                  src={`${tree.foto}?auto=format&fit=crop&w=600&q=80`}
                  alt={tree.especie}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute right-2 top-2">
                  <Badge tone={estadoTono[tree.estado]}>{tree.estado}</Badge>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="font-mono font-medium">{tree.codigo}</p>
                <p className="text-sm text-muted-foreground">{tree.especie}</p>
                <p className="mt-2 text-xs text-muted-foreground">{tree.zona}</p>
                {tree.adoptante && (
                  <p className="mt-3 text-sm">
                    Adoptado por{" "}
                    <span className="font-medium">{tree.adoptante}</span>
                  </p>
                )}
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
