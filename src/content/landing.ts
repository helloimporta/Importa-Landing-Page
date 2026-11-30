export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];

export const contactEmail: Record<Locale, string> = {
  en: 'hello@importa.pro',
  es: 'hola@importa.pro',
};

export const approachCards = [
  {
    principle: 'Understand',
    surface: '#edeae9',
    description: {
      en: 'We listen first to understand who the project is for, what they need, and what the work has to achieve.',
      es: 'Escuchamos primero para entender a quién va dirigido el proyecto, qué necesita y qué debe lograr.',
    },
  },
  {
    principle: 'Design',
    surface: '#eee5ea',
    description: {
      en: 'We map how people will move through the site and prototype the key interactions so we can try them early.',
      es: 'Dibujamos el recorrido del sitio y prototipamos las interacciones clave para poder probarlas desde el inicio.',
    },
  },
  {
    principle: 'Build',
    surface: '#e9e7e8',
    description: {
      en: 'We turn the prototype into a working site, build reusable components, and test it across devices.',
      es: 'Convertimos el prototipo en un sitio funcional, creamos componentes reutilizables y lo probamos en distintos dispositivos.',
    },
  },
  {
    principle: 'Improve',
    surface: '#f0e3e9',
    description: {
      en: 'After launch, we look at how people use the site and prioritize changes that make it easier to use.',
      es: 'Después del lanzamiento, revisamos cómo se usa el sitio y priorizamos los cambios que facilitan su uso.',
    },
  },
] as const;

export type ApproachPrinciple = (typeof approachCards)[number]['principle'];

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
    },
    studio: {
      title: 'Engineering for real work.',
      principles: [
        'We listen to the people who do the work.',
        'We test ideas with you before we integrate, automate, or build custom software.',
        'We improve the solution based on real use.',
      ],
      quote: {
        text: 'A good solution makes work easier for the people who use it.',
        attribution: 'Importa, a note from the studio',
      },
    },
    contactIntro: 'Let’s talk\nabout your\nproject.',
    contact: {
      title: 'Build your next project with us',
      action: 'Start a conversation',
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
    },
    studio: {
      title: 'Ingeniería para el trabajo real.',
      principles: [
        'Escuchamos a quienes hacen el trabajo.',
        'Probamos contigo qué integrar, automatizar o desarrollar a medida.',
        'Mejoramos a partir del uso real.',
      ],
      quote: {
        text: 'Una buena solución hace más fácil el trabajo de quienes la usan.',
        attribution: 'Importa, nota del estudio',
      },
    },
    contactIntro: 'Hablemos\nsobre tu\nproyecto.',
    contact: {
      title: 'Construye tu próximo proyecto con nosotros',
      action: 'Hablemos',
    },
  },
};
