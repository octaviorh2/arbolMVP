import { Camera, MapPin, WifiOff } from "lucide-react";
import { BackLink, Card, PageHeader } from "@/components/ui";
import { trees } from "@/lib/mock-data";

export default function NuevoRegistroPage() {
  return (
    <div>
      <BackLink href="/panel/bitacora" label="Bitácora de fotos" />
      <PageHeader
        title="Nuevo registro de campo"
        description="Diseñado para uso en campo desde el teléfono del guardabosque."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="flex h-64 flex-col items-center justify-center gap-3 border-dashed text-muted-foreground lg:col-span-2">
          <Camera size={32} className="text-brand" />
          <p className="text-sm">Tomar foto del árbol</p>
        </Card>

        <Card className="flex flex-col gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Árbol</label>
            <select className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-brand">
              {trees.map((t) => (
                <option key={t.id}>{t.codigo} · {t.especie}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Nota</label>
            <textarea
              rows={3}
              placeholder="Estado del árbol, riego, plagas…"
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin size={14} />
            Ubicación GPS se adjunta automáticamente
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-brand-foreground">
            Guardar registro
          </button>
          <div className="flex items-center gap-2 rounded-lg bg-amber-500/10 px-3 py-2 text-xs text-amber-600 dark:text-amber-400">
            <WifiOff size={14} />
            Sin conexión: se guardará en el dispositivo y se enviará al recuperar señal.
          </div>
        </Card>
      </div>
    </div>
  );
}
