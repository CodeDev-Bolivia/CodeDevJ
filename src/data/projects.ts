export interface Project {
  title: string;
  category: string;
  description: string;
  tags: string[];
  gradient: string;
}

export const projects: Project[] = [
  {
    title: 'FinTrack Pro',
    category: 'Sistema Empresarial',
    description:
      'Plataforma de gestión financiera integral con dashboards en tiempo real, reportes automatizados y análisis predictivo.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    gradient: 'from-indigo-600 via-purple-600 to-cyan-500',
  },
  {
    title: 'MediConnect',
    category: 'App Móvil',
    description:
      'Aplicación de telemedicina que conecta pacientes con doctores, agenda citas y gestiona historial clínico digital.',
    tags: ['React Native', 'Firebase', 'TypeScript'],
    gradient: 'from-cyan-500 via-blue-600 to-indigo-600',
  },
  {
    title: 'ShopFlow',
    category: 'E-Commerce',
    description:
      'Plataforma de comercio electrónico con gestión de inventarios, pagos integrados y panel de administración avanzado.',
    tags: ['Next.js', 'Stripe', 'MongoDB', 'Tailwind'],
    gradient: 'from-violet-600 via-fuchsia-500 to-pink-500',
  },
  {
    title: 'LogiTrack',
    category: 'Logística',
    description:
      'Sistema de rastreo y logística en tiempo real con mapas interactivos, notificaciones push y reportes de rutas.',
    tags: ['Vue.js', 'Python', 'Redis', 'Docker'],
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
  },
  {
    title: 'EduPlatform',
    category: 'Educación',
    description:
      'Plataforma de aprendizaje en línea con cursos interactivos, evaluaciones automatizadas y certificaciones digitales.',
    tags: ['Angular', 'Django', 'PostgreSQL', 'S3'],
    gradient: 'from-amber-500 via-orange-500 to-red-500',
  },
  {
    title: 'SmartHome Hub',
    category: 'IoT',
    description:
      'Dashboard de control domótico para dispositivos IoT con automatización inteligente y monitoreo de energía.',
    tags: ['React', 'MQTT', 'Node.js', 'InfluxDB'],
    gradient: 'from-blue-500 via-indigo-600 to-violet-600',
  },
];
