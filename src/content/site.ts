export const site = {
  name: "Grupo MyNetics",
  legalName: "Grupo MyNetics, S.A. de C.V.",
  tagline: "Construcción & Telecomunicaciones",
  // Pendiente: domicilio del responsable para el aviso de privacidad (obligatorio).
  domicilio: "[DOMICILIO PENDIENTE]",
  privacyEmail: "ventas@mynetics.mx",
  description:
    "Instalación y mantenimiento de torres de telecomunicaciones y sitios celulares, electromecánica y obra civil, con cobertura geográfica nacional.",
} as const;


// Each label is shown on exactly two lines.
export const stats: { value: number; prefix: string; label: [string, string] }[] = [
  { value: 20, prefix: "+", label: ["Años de experiencia", "en servicios en sitio"] },
  { value: 15, prefix: "+", label: ["Años en instalaciones", "electromecánicas"] },
  { value: 120, prefix: "+", label: ["Subestaciones", "instaladas"] },
  { value: 150, prefix: "+", label: ["Proyectos de ingeniería", "realizados"] },
];
