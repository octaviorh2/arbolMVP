import Link from "next/link";
import { MessageCircle, Mail, Plus } from "lucide-react";
import { PageHeader, Card, Badge } from "@/components/ui";
import { notificaciones } from "@/lib/mock-data";

const estadoTono = {
  enviado: "verde",
  programado: "azul",
  fallido: "rojo",
} as const;

export default function NotificacionesPage() {
  return (
    <div>
      <PageHeader
        title="Notificaciones"
        description="WhatsApp y correo para la foto mensual, recordatorios de pago y avisos de renovación."
        action={
          <Link
            href="/panel/notificaciones/nueva"
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-brand-foreground"
          >
            <Plus size={16} />
            Nueva notificación
          </Link>
        }
      />

      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="px-5 py-3 font-medium">Canal</th>
              <th className="px-5 py-3 font-medium">Destinatario</th>
              <th className="px-5 py-3 font-medium">Asunto</th>
              <th className="px-5 py-3 font-medium">Fecha</th>
              <th className="px-5 py-3 font-medium">Estado</th>
            </tr>
          </thead>
          <tbody>
            {notificaciones.map((n) => (
              <tr
                key={n.id}
                className="border-b border-border last:border-0 hover:bg-brand-soft/40"
              >
                <td className="px-5 py-3">
                  <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                    {n.canal === "WhatsApp" ? (
                      <MessageCircle size={14} />
                    ) : (
                      <Mail size={14} />
                    )}
                    {n.canal}
                  </span>
                </td>
                <td className="px-5 py-3 font-medium">{n.destinatario}</td>
                <td className="px-5 py-3 text-muted-foreground">{n.asunto}</td>
                <td className="px-5 py-3 text-muted-foreground">{n.fecha}</td>
                <td className="px-5 py-3">
                  <Badge tone={estadoTono[n.estado]}>{n.estado}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
