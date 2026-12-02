export const trees = [
  {
    id: "arb-001",
    codigo: "CEI-014",
    especie: "Ceiba roja",
    zona: "Sendero Norte",
    coordenadas: "4.6582° N, 74.0881° O",
    estado: "adoptado" as const,
    adoptante: "Laura Gómez",
    fotoMes: "oct-2026",
    foto: "https://images.unsplash.com/photo-1765125489170-eedde7b22eac",
  },
  {
    id: "arb-002",
    codigo: "GUA-027",
    especie: "Guayacán amarillo",
    zona: "Mirador Sur",
    coordenadas: "4.6511° N, 74.0920° O",
    estado: "disponible" as const,
    adoptante: null,
    fotoMes: null,
    foto: "https://images.unsplash.com/photo-1608604366949-b31919a111ef",
  },
  {
    id: "arb-003",
    codigo: "CED-009",
    especie: "Cedro negro",
    zona: "Quebrada Honda",
    coordenadas: "4.6473° N, 74.0799° O",
    estado: "adoptado" as const,
    adoptante: "Carlos Restrepo",
    fotoMes: "nov-2026",
    foto: "https://images.unsplash.com/photo-1524100880052-104a85d5ab82",
  },
  {
    id: "arb-004",
    codigo: "NOG-003",
    especie: "Nogal cafetero",
    zona: "Sendero Norte",
    coordenadas: "4.6599° N, 74.0865° O",
    estado: "en revisión" as const,
    adoptante: null,
    fotoMes: null,
    foto: "https://images.unsplash.com/photo-1560594030-41f72a9fb96f",
  },
];

export const adopciones = [
  {
    id: "ado-101",
    adoptante: "Laura Gómez",
    arbol: "CEI-014 · Ceiba roja",
    plan: "Anual",
    inicio: "2026-02-10",
    vence: "2027-02-10",
    estado: "vigente" as const,
  },
  {
    id: "ado-102",
    adoptante: "Carlos Restrepo",
    arbol: "CED-009 · Cedro negro",
    plan: "Mensual",
    inicio: "2026-11-01",
    vence: "2026-12-01",
    estado: "por vencer" as const,
  },
  {
    id: "ado-103",
    adoptante: "Fundación Raíces",
    arbol: "GUA-027 · Guayacán amarillo",
    plan: "Anual",
    inicio: "2025-06-15",
    vence: "2026-06-15",
    estado: "vencido" as const,
  },
];

export const pagos = [
  {
    id: "pag-201",
    adoptante: "Carlos Restrepo",
    monto: "COP 45.000",
    fecha: "2026-11-28",
    metodo: "Transferencia",
    soporte: "comprobante_nov.pdf",
    estado: "pendiente" as const,
  },
  {
    id: "pag-202",
    adoptante: "Laura Gómez",
    monto: "COP 480.000",
    fecha: "2026-02-09",
    metodo: "Pago en línea",
    soporte: "recibo_pse.pdf",
    estado: "validado" as const,
  },
  {
    id: "pag-203",
    adoptante: "Fundación Raíces",
    monto: "COP 480.000",
    fecha: "2026-06-18",
    metodo: "Consignación",
    soporte: "consignacion_junio.jpg",
    estado: "rechazado" as const,
  },
];

export const bitacora = [
  {
    id: "bit-301",
    arbol: "CEI-014 · Ceiba roja",
    guarda: "Milton Pardo",
    fecha: "2026-11-30 07:42",
    estado: "sincronizado" as const,
    nota: "Crecimiento normal, sin plagas visibles.",
    foto: "https://images.unsplash.com/photo-1765125489170-eedde7b22eac",
  },
  {
    id: "bit-302",
    arbol: "CED-009 · Cedro negro",
    guarda: "Milton Pardo",
    fecha: "2026-11-30 08:05",
    estado: "pendiente de sincronizar" as const,
    nota: "Tomada sin señal en Quebrada Honda.",
    foto: "https://images.unsplash.com/photo-1524100880052-104a85d5ab82",
  },
  {
    id: "bit-303",
    foto: "https://images.unsplash.com/photo-1608604366949-b31919a111ef",
    arbol: "GUA-027 · Guayacán amarillo",
    guarda: "Ana Tovar",
    fecha: "2026-11-29 16:20",
    estado: "sincronizado" as const,
    nota: "Riego reciente, suelo húmedo.",
  },
];

export const notificaciones = [
  {
    id: "not-401",
    canal: "WhatsApp" as const,
    destinatario: "Laura Gómez",
    asunto: "Foto mensual de tu árbol CEI-014",
    estado: "enviado" as const,
    fecha: "2026-11-30",
  },
  {
    id: "not-402",
    canal: "Correo" as const,
    destinatario: "Carlos Restrepo",
    asunto: "Recordatorio de pago · vence 2026-12-01",
    estado: "programado" as const,
    fecha: "2026-12-01",
  },
  {
    id: "not-403",
    canal: "Correo" as const,
    destinatario: "Fundación Raíces",
    asunto: "Tu adopción está vencida, renueva aquí",
    estado: "fallido" as const,
    fecha: "2026-06-16",
  },
];

export const usuarios = [
  {
    id: "usr-501",
    nombre: "Diana Ríos",
    rol: "Administrador" as const,
    correo: "diana.rios@arbolvivo.org",
    estado: "activo" as const,
    ultimoAcceso: "2026-11-30 09:12",
  },
  {
    id: "usr-502",
    nombre: "Milton Pardo",
    rol: "Guardabosque" as const,
    correo: "milton.pardo@arbolvivo.org",
    estado: "activo" as const,
    ultimoAcceso: "2026-11-30 07:40",
  },
  {
    id: "usr-503",
    nombre: "Laura Gómez",
    rol: "Adoptante" as const,
    correo: "laura.gomez@mail.com",
    estado: "activo" as const,
    ultimoAcceso: "2026-11-28 20:03",
  },
  {
    id: "usr-504",
    nombre: "Jorge Salas",
    rol: "Guardabosque" as const,
    correo: "jorge.salas@arbolvivo.org",
    estado: "inactivo" as const,
    ultimoAcceso: "2026-09-02 11:15",
  },
];

export const heroFoto = "https://images.unsplash.com/photo-1590682680695-43b964a3ae17";

export const kpisAdmin = [
  { etiqueta: "Ingresos del mes", valor: "COP 2.145.000", variacion: "+12% vs. oct" },
  { etiqueta: "Pagos pendientes", valor: "3", variacion: "1 vencido" },
  { etiqueta: "Renovaciones próximas", valor: "5", variacion: "próximos 30 días" },
  { etiqueta: "Árboles activos", valor: "128", variacion: "+4 este mes" },
];

export function findTree(id: string) {
  return trees.find((t) => t.id === id);
}

export function findAdopcion(id: string) {
  return adopciones.find((a) => a.id === id);
}

export function findPago(id: string) {
  return pagos.find((p) => p.id === id);
}

export function findUsuario(id: string) {
  return usuarios.find((u) => u.id === id);
}
