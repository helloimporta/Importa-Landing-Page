import type { Locale } from '../i18n';

export { locales, type Locale } from '../i18n';

export const contactEmail: Record<Locale, string> = {
  en: 'hello@importa.pro',
  es: 'hola@importa.pro',
};

export const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/importapro/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@helloimporta' },
  { label: 'X', href: 'https://x.com/helloimporta' },
  { label: 'Instagram', href: 'https://www.instagram.com/helloimporta/' },
  { label: 'GitHub', href: 'https://github.com/helloimporta' },
];

export const approachCards = [
  {
    principle: 'Understand',
    surface: '#fafafa',
    title: { en: 'Understand', es: 'Entender' },
    description: {
      en: 'We talk to the people who do the work and look at the process, constraints, and business goals to find what’s causing the problem.',
      es: 'Escuchamos a quienes hacen el trabajo y revisamos los procesos, los límites y los objetivos del negocio para entender qué está causando el problema.',
    },
  },
  {
    principle: 'Design',
    surface: '#e8e8e8',
    title: { en: 'Design', es: 'Diseñar' },
    description: {
      en: 'We compare options and choose the simplest approach that meets your needs. Sometimes a change to the process or an existing tool is enough.',
      es: 'Comparamos alternativas y elegimos la más sencilla que resuelva la necesidad. A veces basta con ajustar el proceso o aprovechar una herramienta existente.',
    },
  },
  {
    principle: 'Build',
    surface: '#fff',
    title: { en: 'Build', es: 'Implementar' },
    description: {
      en: 'We configure, integrate, or build the solution and test it with your team. We consider security and maintainability from the start.',
      es: 'Configuramos, integramos o desarrollamos la solución y la probamos con tu equipo. Consideramos la seguridad y el mantenimiento desde el inicio.',
    },
  },
  {
    principle: 'Improve',
    surface: '#f2f2f2',
    title: { en: 'Improve', es: 'Mejorar' },
    description: {
      en: 'We review how the solution performs in day-to-day work, listen to the people using it, and prioritize improvements based on what we learn.',
      es: 'Revisamos cómo funciona la solución en el día a día, escuchamos a quienes la usan y priorizamos las mejoras a partir de lo que aprendemos.',
    },
  },
] as const;

export type ApproachPrinciple = (typeof approachCards)[number]['principle'];

export const landingCopy = {
  en: {
    seo: {
      title: 'Technology Consulting, Software & Automation | Importa',
      description: 'Importa helps businesses improve operations through technology consulting, custom software development, business process automation, and AI integration.',
      socialTitle: 'Technology for what really matters | Importa',
      socialDescription: 'Modernize your systems, reduce manual work, and choose the technology that makes sense for your business.',
    },
    skip: 'Skip to content',
    hero: {
      title: 'Technology for what really matters.',
      category: 'Technology consulting',
      description: 'We help businesses simplify operations, modernize their systems, and spend less time on manual work. We start by understanding where your team gets stuck.',
      action: 'Let’s talk',
      servicesAction: 'Explore our services',
    },
    approach: {
      title: 'How we work',
      description: 'We get to the root of the problem, agree on what needs to improve, and choose an approach your team can use and maintain.',
    },
    services: {
      title: 'Services',
      items: [
        { title: 'Technology consulting', description: 'Choose the right tools and decide what to improve first.' },
        { title: 'Software engineering', description: 'Build custom software and improve existing systems.' },
        { title: 'Business process automation', description: 'Cut manual work on tasks like approval reminders.' },
        { title: 'AI integration', description: 'Use AI for tasks like processing documents.' },
      ],
      quote: {
        text: 'A good solution makes work easier for the people who use it.',
        attribution: 'Importa.',
      },
    },
    contactIntro: 'Let’s talk\nabout your\nproject.',
    contact: {
      title: 'What would make work easier for your team?',
      action: 'Email us',
      bookingAction: 'Book a call',
    },
  },
  es: {
    seo: {
      title: 'Consultoría tecnológica, software y automatización | Importa',
      description: 'Importa ayuda a las empresas a mejorar sus operaciones con consultoría tecnológica, desarrollo de software a medida, automatización e integración de IA.',
      socialTitle: 'Tecnología para lo que importa | Importa',
      socialDescription: 'Moderniza tus sistemas, reduce el trabajo manual y elige la tecnología que tiene sentido para tu empresa.',
    },
    skip: 'Saltar al contenido',
    hero: {
      title: 'Tecnología para lo que importa.',
      category: 'Consultoría tecnológica',
      description: 'Ayudamos a empresas a simplificar sus operaciones, modernizar sus sistemas y reducir el trabajo manual. Empezamos por entender qué le está quitando tiempo a tu equipo.',
      action: 'Hablemos',
      servicesAction: 'Conoce nuestros servicios',
    },
    approach: {
      title: 'Cómo trabajamos',
      description: 'Buscamos la causa del problema, acordamos qué debe mejorar y elegimos una solución que tu equipo pueda usar y mantener.',
    },
    services: {
      title: 'Servicios',
      items: [
        { title: 'Consultoría tecnológica', description: 'Prioriza mejoras y elige las herramientas adecuadas.' },
        { title: 'Ingeniería de software', description: 'Crea software a medida y mejora tus sistemas actuales.' },
        { title: 'Automatización de procesos', description: 'Reduce tareas manuales como enviar recordatorios de aprobación.' },
        { title: 'Integración de IA', description: 'Usa la IA para tareas como procesar documentos.' },
      ],
      quote: {
        text: 'Una buena solución facilita el trabajo de quienes la usan.',
        attribution: 'Importa.',
      },
    },
    contactIntro: 'Hablemos\nde tu\nproyecto.',
    contact: {
      title: '¿Qué le facilitaría el trabajo a tu equipo?',
      action: 'Escríbenos',
      bookingAction: 'Agenda una reunión',
    },
  },
};
