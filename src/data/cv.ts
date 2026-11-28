export interface Knowledge {
  name: string;
  level: 1 | 2 | 3 | 4;
  group: "Sistemas, DevOps y Automatización" | "Monitoring y Observabilidad" | "Infraestructura y Redes" | "Desarrollo";
  description: string;
}

export interface Experience {
  company: string;
  position: string;
  period: string;
  start: string;
  end: string;
  description: string;
  highlights: string[];
  subItems?: TimelineSubItem[];
}

export interface Education {
  institution: string;
  title: string;
  period: string;
  start: string;
  end: string;
  location?: string;
  details: string[];
}

export interface TimelineSubItem {
  title: string;
  period: string;
  start: string;
  end: string;
  description: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date?: string;
  image: string;
  credentialUrl?: string;
  group: "Estudios" | "Sistemas / DevOps / Observabilidad";
  attendance?: boolean;
  devops?: boolean;
  inProgress?: boolean;
  description?: string;
}

export interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  link?: string;
  ctaLabel?: string;
}

export interface Profile {
  name: string;
  role: string;
  headline: string;
  motto: string;
  summary: string;
  email: string;
  linkedin: string;
  location: string;
  profileImage?: string;
  languages: { name: string; code: string; level: string; note?: string }[];
}

const assetUrl = (path: string) => {
  const baseUrl = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
  return `${baseUrl}${path.replace(/^\/+/, "")}`;
};

export const profile: Profile = {
  name: "Luis María Galindo García",
  role: "Administrador de Sistemas · Observabilidad · Automatización IT · Cloud/DevOps",
  headline: "Diseño y opero automatizaciones y plataformas de observabilidad en entornos corporativos. Actualmente estoy ampliando mi especialización en Cloud, Kubernetes y DevSecOps.",
  motto: "",
  summary: "Administrador de sistemas con más de 3 años de experiencia en consultoría tecnológica para AENA, SEAT, TMB y SegurCaixa-Adeslas. Especializado en Zabbix, Grafana, Micro Focus Operation Orchestration y scripting con PowerShell, Python y Groovy en Windows y Linux. En 2026 enfoco mi desarrollo profesional en Cloud, contenedores, Kubernetes y prácticas DevOps, mientras construyo y despliego aplicaciones web.",
  email: "luisgg099@gmail.com",
  linkedin: "https://www.linkedin.com/in/luis-g-487b7a217/",
  location: "Ciudad Real · Disponible para teletrabajo nacional",
  profileImage: assetUrl("profile/fotocv.jpg"),
  languages: [
    { name: "Español", code: "ES", level: "Nativo" },
    { name: "Inglés", code: "EN", level: "Competencia profesional completa · lectura técnica y entornos corporativos" },
  ],
};

export const knowledge: Knowledge[] = [
  { name: "Micro Focus Operation Orchestration", level: 4, group: "Sistemas, DevOps y Automatización", description: "Administración de la plataforma y desarrollo de más de 200 flujos para operaciones Windows y Linux." },
  { name: "PowerShell", level: 4, group: "Sistemas, DevOps y Automatización", description: "Scripting para automatización, gestión de sistemas y remediación." },
  { name: "Zabbix", level: 3, group: "Monitoring y Observabilidad", description: "Migración de Zabbix 5.0 a 7.0, configuración, optimización, alertas y operación." },
  { name: "Grafana", level: 3, group: "Monitoring y Observabilidad", description: "Cuadros de mando para visualizar alertas y métricas de operación." },
  { name: "Monitorización sintética", level: 3, group: "Monitoring y Observabilidad", description: "Sondas y pruebas sintéticas con Micro Focus VuGen." },
  { name: "Python", level: 2, group: "Sistemas, DevOps y Automatización", description: "Scripting, automatización y aprendizaje aplicado a proyectos." },
  { name: "Groovy", level: 2, group: "Sistemas, DevOps y Automatización", description: "Desarrollo de lógica y automatismos en Operation Orchestration." },
  { name: "APIs REST", level: 2, group: "Sistemas, DevOps y Automatización", description: "Integración de servicios y desarrollo de un conector de Zabbix para alertas en tiempo real." },
  { name: "Windows Server y Linux", level: 3, group: "Sistemas, DevOps y Automatización", description: "Administración, diagnóstico, operación y remediación de sistemas." },
  { name: "Docker", level: 2, group: "Sistemas, DevOps y Automatización", description: "Contenedores y despliegue de aplicaciones." },
  { name: "Kubernetes y Terraform", level: 1, group: "Sistemas, DevOps y Automatización", description: "Formación y práctica en curso dentro de la especialización Cloud/DevOps." },
  { name: "CI/CD y DevSecOps", level: 1, group: "Sistemas, DevOps y Automatización", description: "Conocimientos en desarrollo dentro de la formación Cloud/DevOps." },
  { name: "Git y GitHub", level: 2, group: "Desarrollo", description: "Control de versiones y publicación de proyectos web." },
  { name: "PHP, HTML, CSS y JavaScript", level: 2, group: "Desarrollo", description: "Desarrollo y despliegue de aplicaciones web propias." },
  { name: "SCCM", level: 2, group: "Sistemas, DevOps y Automatización", description: "Maquetación y despliegue masivo de software y equipos." },
  { name: "Redes y switching", level: 2, group: "Infraestructura y Redes", description: "Auditoría automatizada del estado de switches y fundamentos de redes." },
];

export const experiences: Experience[] = [
  {
    company: "WAKKE IT",
    position: "Consultor IT · Automatización y Monitorización",
    period: "Junio 2022 - Noviembre 2025",
    start: "2022-06",
    end: "2025-11",
    description: "Consultoría para proyectos de infraestructura, observabilidad y automatización en grandes cuentas corporativas.",
    highlights: [
      "Desarrollo de más de 200 flujos de automatización para SEAT con integración de bases de datos, scripts, notificaciones y tickets.",
      "Migración de la plataforma de monitorización de AENA de Zabbix 5.0 a 7.0, despliegue, optimización y soporte de producción.",
      "Administración de Operation Orchestration y automatización Windows/Linux para TMB; auditoría de switches e informes periódicos.",
      "Automatización de maquetación y despliegue de equipos mediante SCCM para SegurCaixa-Adeslas.",
    ],
    subItems: [
      { title: "SegurCaixa-Adeslas", period: "Junio 2022 - Diciembre 2022", start: "2022-06", end: "2022-12", description: "Maquetación y despliegue masivo con SCCM y puesta en marcha de infraestructura IT." },
      { title: "SEAT", period: "Diciembre 2022 - Noviembre 2025", start: "2022-12", end: "2025-11", description: "Más de 200 flujos de automatización, integración con Zabbix y cuadros de mando Grafana; operaciones de producción y gestión de cambios." },
      { title: "TMB", period: "Julio 2024 - Noviembre 2025", start: "2024-07", end: "2025-11", description: "Operation Orchestration, automatización Windows/Linux, sondas sintéticas y auditoría automatizada de switches." },
      { title: "AENA", period: "Enero 2025 - Noviembre 2025", start: "2025-01", end: "2025-11", description: "Migración y administración de Zabbix 5.0 a 7.0, optimización y resolución de incidencias críticas." },
    ],
  },
  {
    company: "Espacio Information Technology",
    position: "Especialista en Microinformática · Prácticas",
    period: "Abril 2022 - Junio 2022",
    start: "2022-04", end: "2022-06",
    description: "Soporte técnico corporativo, resolución de incidencias de hardware y software, actualización de BIOS y firmware.",
    highlights: ["Soporte a usuarios y mantenimiento de equipos corporativos."],
  },
  {
    company: "Landatel Comunicaciones",
    position: "Técnico Informático · Prácticas",
    period: "Prácticas · 2018",
    start: "2018-06", end: "2018-08",
    description: "Configuración y revisión de equipos informáticos y de red, actualización de firmware/BIOS y pruebas de hardware.",
    highlights: ["Trabajo con switches, hubs y cámaras IP."],
  },
];

export const education: Education[] = [
  {
    institution: "UNIR - Universidad Internacional de La Rioja",
    title: "Programa Avanzado en DevOps & Cloud",
    period: "2026 - En curso",
    start: "2026-09", end: "2027-05",
    details: [
      "Itinerario práctico en infraestructura como código, automatización, contenedores, orquestación y CI/CD con Terraform, Packer, Docker, Kubernetes, Vagrant, Ansible, Puppet, Chef, Jenkins, GitHub, Prometheus, Jupyter y SonarQube.",
      "Preparación para AZ-900, AWS Cloud Practitioner, AI-900 y DP-900. Son certificaciones externas y su obtención depende de aprobar cada examen.",
      "La formación complementaria anunciada incluye seminarios de Google Cloud e IBM Cloud y un taller de inteligencia artificial aplicada a la productividad.",
      "Al completar el programa se contempla una titulación conjunta de UNIR y DKS (Digital Knowledge School), además de acceso a sus bolsas de empleo.",
    ],
  },
  {
    institution: "University of Helsinki",
    title: "DevOps with Kubernetes",
    period: "2026 - En curso",
    start: "2026-01", end: "2026-12",
    details: ["Formación en curso; certificación pendiente de completar."],
  },
  {
    institution: "Centro Educativo Andel",
    title: "Técnico Superior en Administración de Sistemas Informáticos en Red (ASIR)",
    period: "2020 - 2022",
    start: "2020-09", end: "2022-06", location: "Madrid",
    details: ["Administración de sistemas operativos y bases de datos.", "Servicios de red, seguridad, alta disponibilidad e implantación de aplicaciones web."],
  },
  {
    institution: "IES Luis de Lucena",
    title: "Técnico en Instalaciones de Telecomunicaciones (ITEL)",
    period: "2016 - 2018",
    start: "2016-09", end: "2018-06", location: "Guadalajara",
    details: ["Formación técnica en telecomunicaciones, redes de datos y equipos microinformáticos."],
  },
];

export const certifications: Certification[] = [
  { name: "Docker Foundations Professional Certificate", issuer: "Docker", date: "Abril 2026", group: "Sistemas / DevOps / Observabilidad", image: assetUrl("certifications/docker_logo.png"), credentialUrl: "https://www.linkedin.com/in/luis-g-487b7a217/details/certifications/" },
  { name: "Programa Avanzado en DevOps & Cloud", issuer: "UNIR · DKS", date: "2026 - En curso", group: "Estudios", devops: true, inProgress: true, description: "Formación práctica en infraestructura como código, contenedores, Kubernetes, automatización y CI/CD. Incluye preparación para certificaciones cloud y actividades complementarias; titulación conjunta prevista al finalizar.", image: assetUrl("certifications/cert-fallback.svg") },
  { name: "DevOps with Kubernetes", issuer: "University of Helsinki", date: "2026 - En curso", group: "Estudios", devops: true, inProgress: true, image: assetUrl("certifications/cert-fallback.svg") },
  { name: "AZ-900: Azure Fundamentals", issuer: "Microsoft", group: "Sistemas / DevOps / Observabilidad", inProgress: true, description: "Preparación contemplada en el itinerario DevOps & Cloud de UNIR. Certificación pendiente de aprobar el examen.", image: assetUrl("certifications/cert-fallback.svg") },
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", group: "Sistemas / DevOps / Observabilidad", inProgress: true, description: "Preparación contemplada en el itinerario DevOps & Cloud de UNIR. Certificación pendiente de aprobar el examen.", image: assetUrl("certifications/cert-fallback.svg") },
  { name: "AI-900: Azure AI Fundamentals", issuer: "Microsoft", group: "Sistemas / DevOps / Observabilidad", inProgress: true, description: "Preparación contemplada en el itinerario DevOps & Cloud de UNIR. Certificación pendiente de aprobar el examen.", image: assetUrl("certifications/cert-fallback.svg") },
  { name: "DP-900: Azure Data Fundamentals", issuer: "Microsoft", group: "Sistemas / DevOps / Observabilidad", inProgress: true, description: "Preparación contemplada en el itinerario DevOps & Cloud de UNIR. Certificación pendiente de aprobar el examen.", image: assetUrl("certifications/cert-fallback.svg") },
  { name: "Administración de sistemas informáticos en Red", issuer: "Andel", date: "2022", group: "Estudios", devops: true, image: assetUrl("certifications/asir_cv.png") },
];

export const projects: Project[] = [
  {
    title: "CartaDigitalLM",
    description: "Aplicación web para que negocios publiquen su carta mediante códigos QR y actualicen platos, precios, imágenes y promociones.",
    image: assetUrl("projects/carta-digital-lm-thumbnail.png"),
    technologies: ["PHP", "HTML", "JavaScript", "Despliegue web"],
    link: "https://lmcreator-dev.github.io/CartaDigitalLM/?cliente=demo",
  },
  {
    title: "Atelier 3D Web",
    description: "Diseño y desarrollo web para mostrar figuras, cuadros y piezas impresas en 3D, con vistas interactivas y contacto directo. Publicada en GitHub Pages.",
    image: assetUrl("projects/atelier-3d-preview.png"),
    technologies: ["JavaScript", "Three.js", "GitHub Pages"],
    link: "https://lmcreator-dev.github.io/Impresiones3D_LMcreator-dev/",
  },
];
