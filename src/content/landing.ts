export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];

export const landingCopy = {
  en: {
    title: 'Importa | Creative web development for agencies',
    skip: 'Skip to content',
    language: 'Language',
    hero: {
      title: 'Creative development team for agencies with big ideas to deliver',
      studio: 'Independent web studio',
      reach: 'Available worldwide',
      description:
        'We’re a team of senior developers who partner with creative agencies around the world to build memorable experiences for the web.',
      action: 'See how we work',
    },
    approach: {
      title: 'Creative devs you can count on.',
      description:
        'We join your team when the work has to land. Bring us in for rebrands, campaigns and product launches where the details matter.',
      benefits: [
        {
          icon: 'delivery',
          title: 'From brief to launch',
          description: 'One team owns the build from the first handoff to the day it goes live.',
        },
        {
          icon: 'complexity',
          title: 'Room for bigger ideas',
          description: 'We turn complex concepts into sites that feel effortless to use.',
        },
        {
          icon: 'collaboration',
          title: 'Senior developers',
          description: 'Work directly with the people building your site. We move quickly and keep you in the loop.',
        },
        {
          icon: 'quality',
          title: 'Care in every detail',
          description: 'We bring the same care to the small interactions as we do to the big moments.',
        },
      ],
    },
  },
  es: {
    title: 'Importa | Desarrollo web creativo para agencias',
    skip: 'Saltar al contenido',
    language: 'Idioma',
    hero: {
      title: 'Equipo de desarrollo creativo para agencias con grandes ideas',
      studio: 'Estudio web independiente',
      reach: 'Disponible en todo el mundo',
      description:
        'Somos un equipo de desarrollo sénior. Colaboramos con agencias creativas de todo el mundo para crear experiencias web memorables.',
      action: 'Cómo trabajamos',
    },
    approach: {
      title: 'Un equipo creativo con el que puedes contar.',
      description:
        'Nos sumamos a tu equipo en proyectos donde cada detalle cuenta, desde renovaciones de marca y campañas hasta lanzamientos de producto.',
      benefits: [
        {
          icon: 'delivery',
          title: 'Del brief al lanzamiento',
          description: 'Un solo equipo se encarga del desarrollo desde la primera entrega hasta la publicación.',
        },
        {
          icon: 'complexity',
          title: 'Espacio para grandes ideas',
          description: 'Convertimos conceptos complejos en sitios fáciles de usar.',
        },
        {
          icon: 'collaboration',
          title: 'Desarrollo sénior',
          description: 'Trabajas directamente con quienes construyen tu sitio. Avanzamos rápido y te mantenemos al tanto.',
        },
        {
          icon: 'quality',
          title: 'Cuidado en cada detalle',
          description: 'Ponemos el mismo cuidado en las pequeñas interacciones que en los grandes momentos.',
        },
      ],
    },
  },
};
