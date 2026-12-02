import Link from "next/link";
import Image from "next/image";
import { MapPinned, Camera, RefreshCcw, Sprout } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { GrowthMapIllustration } from "@/components/growth-map-illustration";
import { Button } from "@/components/ui/button";
import { heroFoto } from "@/lib/mock-data";

const pasos = [
  {
    numero: "01",
    titulo: "Elige tu árbol",
    texto: "Recorre el catálogo y elígelo por especie, zona o historia.",
    icon: Sprout,
  },
  {
    numero: "02",
    titulo: "Adopta tu plan",
    texto: "Paga mensual o anual. El árbol queda registrado a tu nombre.",
    icon: MapPinned,
  },
  {
    numero: "03",
    titulo: "Recibe novedades",
    texto: "Cada mes el guardabosque toma una foto y te la enviamos por WhatsApp o correo.",
    icon: Camera,
  },
  {
    numero: "04",
    titulo: "Renueva cuando quieras",
    texto: "Tu certificado se actualiza solo, o cambias de árbol si prefieres.",
    icon: RefreshCcw,
  },
];

const cifras = [
  { valor: "128", etiqueta: "Árboles activos" },
  { valor: "14", etiqueta: "Hectáreas reforestadas" },
  { valor: "96", etiqueta: "Adoptantes activos" },
  { valor: "38 t", etiqueta: "CO₂ estimado al año" },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-10 lg:py-20">
          <div>
            <h1 className="font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Cada árbol que adoptas tiene nombre, coordenadas y alguien que lo cuida.
            </h1>
            <p className="mt-5 max-w-lg text-muted-foreground">
              Árbol Vivo conecta a personas y empresas con árboles reales,
              sembrados en senderos y reservas de Colombia. Tú lo adoptas, un
              guardabosque lo cuida, y cada mes recibes la foto que confirma
              que sigue en pie.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href="/panel/catalogo">Adoptar un árbol</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#como-funciona">Ver cómo funciona</a>
              </Button>
            </div>
          </div>

          <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl lg:aspect-square">
            <Image
              src={`${heroFoto}?auto=format&fit=crop&w=1200&q=80`}
              alt="Manos sembrando un árbol joven en tierra"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </section>

        <section id="quienes-somos" className="border-t border-border bg-surface">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-10">
            <div>
              <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                Quiénes somos
              </h2>
              <p className="mt-4 max-w-lg text-muted-foreground">
                Somos un programa de reforestación que siembra y cuida árboles
                nativos en senderos como el Sendero Norte, el Mirador Sur y la
                Quebrada Honda. Cada árbol queda georreferenciado, con una placa
                física y un código QR propio, para que cualquiera pueda
                adoptarlo, seguir su crecimiento mes a mes y confirmar que sigue
                en pie — no solo en una foto de campaña, sino en el sitio exacto
                donde fue sembrado.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <GrowthMapIllustration className="w-full max-w-xs" />
              <div className="mt-2 flex items-center gap-5 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-brass" />
                  Adoptado
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full border border-brand bg-surface" />
                  Disponible
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="como-funciona" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-10">
          <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
            Cómo funciona la adopción
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pasos.map(({ numero, titulo, texto, icon: Icon }) => (
              <div key={numero}>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="font-mono text-sm">{numero}</span>
                  <Icon size={18} className="text-brand" />
                </div>
                <p className="mt-3 font-medium">{titulo}</p>
                <p className="mt-1 text-sm text-muted-foreground">{texto}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="impacto" className="border-y border-border bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-10">
            <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
              Lo que llevamos hasta ahora
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-8 lg:grid-cols-4">
              {cifras.map((c, i) => (
                <div
                  key={c.etiqueta}
                  className={`${i > 0 ? "border-l border-border pl-6" : ""}`}
                >
                  <p className="font-mono text-3xl font-semibold tracking-tight">
                    {c.valor}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{c.etiqueta}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 lg:px-10">
          <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
            ¿Listo para adoptar el tuyo?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            Elige un árbol disponible y recibe su primera foto el mes que
            viene.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button size="lg" asChild>
              <Link href="/panel/catalogo">Ver árboles disponibles</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/panel/portal">Ya adopté, ir a mi portal</Link>
            </Button>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
