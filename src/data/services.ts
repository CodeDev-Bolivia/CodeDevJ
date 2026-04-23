import {
  FaGlobe,
  FaBuilding,
  FaMobileAlt,
  FaDatabase,
  FaCogs,
  FaHeadset,
} from 'react-icons/fa';

export interface Service {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
}

export const services: Service[] = [
  {
    icon: FaGlobe,
    title: 'Desarrollo Web',
    description:
      'Sitios web modernos, rápidos y responsivos. Desde landing pages hasta plataformas complejas con las últimas tecnologías.',
    color: 'from-indigo-500 to-cyan-400',
  },
  {
    icon: FaBuilding,
    title: 'Sistemas Empresariales',
    description:
      'ERP, CRM y sistemas de gestión personalizados que optimizan procesos y aumentan la productividad de tu negocio.',
    color: 'from-violet-500 to-purple-400',
  },
  {
    icon: FaMobileAlt,
    title: 'Apps Móviles',
    description:
      'Aplicaciones nativas y multiplataforma para iOS y Android con experiencias de usuario excepcionales.',
    color: 'from-cyan-500 to-teal-400',
  },
  {
    icon: FaDatabase,
    title: 'Bases de Datos',
    description:
      'Diseño, optimización y administración de bases de datos relacionales y NoSQL para alto rendimiento.',
    color: 'from-blue-500 to-indigo-400',
  },
  {
    icon: FaCogs,
    title: 'Automatización y APIs',
    description:
      'Integraciones, APIs RESTful, microservicios y automatización de procesos para escalar tu negocio.',
    color: 'from-purple-500 to-pink-400',
  },
  {
    icon: FaHeadset,
    title: 'Soporte y Mantenimiento',
    description:
      'Soporte técnico continuo, actualizaciones de seguridad y mantenimiento preventivo para tus sistemas.',
    color: 'from-emerald-500 to-cyan-400',
  },
];
