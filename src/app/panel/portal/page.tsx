import NextImage from "next/image";
import { Image as ImageIcon, Receipt, Award, RefreshCcw, Download } from "lucide-react";
import { PageHeader, Card, Badge } from "@/components/ui";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { pagos, trees } from "@/lib/mock-data";

const miArbol = trees[0];

const fotos = [
  { mes: "Septiembre 2026", foto: `${miArbol.foto}?auto=format&fit=crop&w=500&q=80&sat=-20` },
  { mes: "Octubre 2026", foto: `${miArbol.foto}?auto=format&fit=crop&w=500&q=80&sat=-10` },
  { mes: "Noviembre 2026", foto: `${miArbol.foto}?auto=format&fit=crop&w=500&q=80` },
];

export default function PortalPage() {
  return (
    <div>
      <PageHeader
        title="Portal del adoptante"
        description="CEI-014 · Ceiba roja — adoptado por Laura Gómez"
      />

      <Tabs defaultValue="galeria">
        <TabsList variant="line" className="mb-6 border-b border-border">
          <TabsTrigger value="galeria">
            <ImageIcon size={16} />
            Galería
          </TabsTrigger>
          <TabsTrigger value="pagos">
            <Receipt size={16} />
            Pagos
          </TabsTrigger>
          <TabsTrigger value="certificado">
            <Award size={16} />
            Certificado
          </TabsTrigger>
        </TabsList>

        <TabsContent value="galeria">
          <div className="grid gap-4 sm:grid-cols-3">
            {fotos.map((f) => (
              <Card key={f.mes} className="flex flex-col overflow-hidden p-0">
                <div className="relative h-36 w-full">
                  <NextImage
                    src={f.foto}
                    alt={`Foto de ${miArbol.especie} en ${f.mes}`}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="p-3 text-sm font-medium">{f.mes}</p>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="pagos">
          <Card className="overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="px-5 py-3 font-medium">Fecha</th>
                  <th className="px-5 py-3 font-medium">Monto</th>
                  <th className="px-5 py-3 font-medium">Método</th>
                  <th className="px-5 py-3 font-medium">Estado</th>
                </tr>
              </thead>
              <tbody>
                {pagos
                  .filter((p) => p.adoptante === "Laura Gómez")
                  .map((p) => (
                    <tr key={p.id} className="border-b border-border last:border-0">
                      <td className="px-5 py-3 text-muted-foreground">{p.fecha}</td>
                      <td className="px-5 py-3">{p.monto}</td>
                      <td className="px-5 py-3 text-muted-foreground">{p.metodo}</td>
                      <td className="px-5 py-3">
                        <Badge tone="verde">{p.estado}</Badge>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </Card>
        </TabsContent>

        <TabsContent value="certificado">
          <Card className="flex flex-col items-center gap-4 border-t-2 border-t-brass py-10 text-center">
            <Award size={32} className="text-brass" />
            <div>
              <p className="font-heading font-semibold">
                Certificado de adopción · <span className="font-mono">CEI-014</span>
              </p>
              <p className="text-sm text-muted-foreground">Vigente hasta 2027-02-10</p>
            </div>
            <div className="flex gap-2">
              <Button>
                <Download size={16} />
                Descargar PDF
              </Button>
              <Button variant="outline">
                <RefreshCcw size={16} />
                Renovar
              </Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
