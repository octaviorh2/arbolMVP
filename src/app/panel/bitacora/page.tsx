import Link from "next/link";
import Image from "next/image";
import { Camera, WifiOff } from "lucide-react";
import { PageHeader, Card, Badge } from "@/components/ui";
import { bitacora } from "@/lib/mock-data";

const estadoTono = {
  sincronizado: "verde",
  "pendiente de sincronizar": "ambar",
} as const;

export default function BitacoraPage() {
  return (
    <div>
      <PageHeader
        title="Bitácora de fotos"
        description="Registro de campo del guardabosque. Funciona sin señal y sincroniza al recuperar conexión."
        action={
          <Link
            href="/panel/bitacora/nueva"
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-brand-foreground"
          >
            <Camera size={16} />
            Nuevo registro
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {bitacora.map((b) => (
          <Card key={b.id} className="flex flex-col overflow-hidden p-0">
            <div className="relative h-32 w-full">
              <Image
                src={`${b.foto}?auto=format&fit=crop&w=500&q=80`}
                alt={b.arbol}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <p className="font-medium">{b.arbol}</p>
              <p className="text-sm text-muted-foreground">{b.guarda} · {b.fecha}</p>
              <p className="mt-2 text-sm">{b.nota}</p>
              <div className="mt-3">
                <Badge tone={estadoTono[b.estado]}>
                  {b.estado === "pendiente de sincronizar" && (
                    <WifiOff size={12} className="mr-1 inline" />
                  )}
                  {b.estado}
                </Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
