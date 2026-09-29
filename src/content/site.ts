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
  { value: 20, prefix: "+", label: "años de experiencia en servicios en sitio" },
  { value: 15, prefix: "+", label: "años en instalaciones electromecánicas" },
  { value: 120, prefix: "+", label: "subestaciones instaladas" },
  { value: 150, prefix: "+", label: "proyectos de ingeniería realizados" },
];
