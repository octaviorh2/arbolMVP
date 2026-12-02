import { BackLink, Card, PageHeader } from "@/components/ui";

export default function NuevaNotificacionPage() {
  return (
    <div>
      <BackLink href="/panel/notificaciones" label="Notificaciones" />
      <PageHeader
        title="Nueva notificación"
        description="Compón un mensaje para enviar por WhatsApp o correo."
      />

      <Card className="max-w-2xl">
        <div className="flex flex-col gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Canal</label>
            <div className="flex gap-2">
              <button className="flex-1 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-brand-foreground">
                WhatsApp
              </button>
              <button className="flex-1 rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-brand-soft">
                Correo
              </button>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">
              Destinatarios
            </label>
            <select className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-brand">
              <option>Todos los adoptantes</option>
              <option>Pagos pendientes</option>
              <option>Adopciones por vencer</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Asunto</label>
            <input
              type="text"
              placeholder="Ej. Foto mensual de tu árbol"
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Mensaje</label>
            <textarea
              rows={4}
              placeholder="Escribe el contenido de la notificación…"
              className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-brand"
            />
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-brand-foreground">
            Programar envío
          </button>
        </div>
      </Card>
    </div>
  );
}
