export const site = {
  name: "Grupo MyNetics",
  legalName: "Grupo MyNetics, S.A. de C.V.",
  tagline: "Construcción & Telecomunicaciones",
  // Placeholder: reemplazar por el correo real antes de publicar.
  email: "correo@ejemplo.com",
  description:
    "Instalación y mantenimiento de torres de telecomunicaciones y sitios celulares, electromecánica y obra civil, con cobertura geográfica nacional.",
} as const;

export const mailto = `mailto:${site.email}`;

export const stats = [
  { value: "+20", label: "años de experiencia en servicios en sitio" },
  { value: "+15", label: "años en instalaciones electromecánicas" },
  { value: "+120", label: "subestaciones instaladas, de 15 kVA a 1000 kVA" },
  { value: "+150", label: "proyectos de ingeniería realizados" },
];
