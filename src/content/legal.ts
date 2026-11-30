import type { Locale } from './landing';

export const legalDocuments = ['notice', 'privacy'] as const;
export type LegalDocument = (typeof legalDocuments)[number];

type DocumentCopy = {
  slug: string;
  title: string;
  footerLabel?: string;
  description: string;
  sections: { id: string; title: string; text: string }[];
};

export const legalCopy: Record<Locale, {
  navigation: string;
  contents: string;
  home: string;
  documents: Record<LegalDocument, DocumentCopy>;
}> = {
  en: {
    navigation: 'Legal information',
    contents: 'On this page',
    home: 'Home',
    documents: {
      notice: {
        slug: 'legal',
        title: 'Legal Notice',
        description: 'Information about Importa, the purpose of this website and how its content may be used.',
        sections: [
          {
            id: 'site-owner',
            title: 'About Importa',
            text: 'Importa is a technology consulting company. This website describes our services in technology consulting, software engineering, process automation and AI integration, and explains how we work with organizations. This provisional notice will be updated with the website operator’s legal and contact details.',
          },
          {
            id: 'site-use',
            title: 'Using this website',
            text: 'The information on this site describes our work and may change as our services evolve. Please use the site lawfully and respect the rights of others. The scope, fees and responsibilities for any project are set out in a separate agreement.',
          },
          {
            id: 'intellectual-property',
            title: 'Intellectual property',
            text: 'Copyright or trademark rights may apply to the text, images, logos and projects shown on this site. If you want to copy, modify or republish material, seek permission from the relevant rights holder where required.',
          },
          {
            id: 'external-links',
            title: 'Links to other websites',
            text: 'Links to other websites are provided for reference. Their operators are responsible for their content and set their own terms and privacy policies.',
          },
        ],
      },
      privacy: {
        slug: 'privacy',
        title: 'Privacy Policy',
        footerLabel: 'Privacy',
        description: 'What information you may share with Importa, what browsing data may be generated, and what choices you have.',
        sections: [
          {
            id: 'information',
            title: 'Information we may receive',
            text: 'If you contact us, we may receive your name, email address and any details you choose to include in your message. Visiting the site may also generate technical information in hosting logs, such as your IP address, browser type and the pages requested.',
          },
          {
            id: 'uses',
            title: 'How we use information',
            text: 'We may use the information you share to reply to your inquiry or discuss a project with you. Technical logs can help keep the site available and secure and help diagnose errors.',
          },
          {
            id: 'providers',
            title: 'Service providers',
            text: 'Hosting or communications providers may handle information while delivering their services. Information may also be disclosed where required by law.',
          },
          {
            id: 'retention',
            title: 'How long we keep information',
            text: 'How long information is kept depends on why it was received and any applicable obligations. For example, information from an inquiry may be kept while the conversation is active or for as long as required to follow up.',
          },
          {
            id: 'cookies',
            title: 'Cookies and browser storage',
            text: 'You can manage cookies and clear stored data in your browser settings. If we add tools that use cookies or similar technologies, we’ll describe what they do and how you can manage your choices.',
          },
          {
            id: 'rights',
            title: 'Your privacy rights',
            text: 'Depending on the law that applies, you may have the right to access, correct or delete your personal information, or to object to certain uses. The final version of this policy will identify who is responsible for personal data and how to submit a request.',
          },
        ],
      },
    },
  },
  es: {
    navigation: 'Información legal',
    contents: 'En esta página',
    home: 'Inicio',
    documents: {
      notice: {
        slug: 'aviso-legal',
        title: 'Aviso legal',
        description: 'Información sobre Importa, la finalidad de este sitio web y cómo se pueden usar sus contenidos.',
        sections: [
          {
            id: 'site-owner',
            title: 'Sobre Importa',
            text: 'Importa es una consultora tecnológica. Este sitio presenta nuestros servicios de consultoría, ingeniería de software, automatización de procesos e integración de inteligencia artificial, y explica cómo trabajamos con las organizaciones. Este aviso provisional se actualizará con los datos legales y de contacto del titular del sitio.',
          },
          {
            id: 'site-use',
            title: 'Uso del sitio',
            text: 'La información del sitio describe nuestro trabajo y puede cambiar a medida que evolucionan nuestros servicios. Usa el sitio de forma lícita y respeta los derechos de otras personas. El alcance, los honorarios y las responsabilidades de cada proyecto se establecen en un acuerdo por separado.',
          },
          {
            id: 'intellectual-property',
            title: 'Propiedad intelectual',
            text: 'Los textos, las imágenes, los logotipos y los proyectos que aparecen en el sitio pueden estar protegidos por derechos de autor o de marca. Si quieres copiar, modificar o volver a publicar algún material, solicita permiso al titular de los derechos cuando corresponda.',
          },
          {
            id: 'external-links',
            title: 'Enlaces a otros sitios',
            text: 'Los enlaces a otros sitios se ofrecen como referencia. Sus titulares son responsables de sus contenidos y establecen sus propias condiciones de uso y políticas de privacidad.',
          },
        ],
      },
      privacy: {
        slug: 'privacidad',
        title: 'Política de privacidad',
        footerLabel: 'Privacidad',
        description: 'Qué información puedes compartir con Importa, qué datos puede generar tu navegación y qué opciones tienes.',
        sections: [
          {
            id: 'information',
            title: 'Información que podemos recibir',
            text: 'Si te pones en contacto con nosotros, podemos recibir tu nombre, tu correo electrónico y los datos que decidas incluir en tu mensaje. Tu visita también puede generar datos técnicos en los registros de alojamiento, como tu dirección IP, el tipo de navegador y las páginas solicitadas.',
          },
          {
            id: 'uses',
            title: 'Cómo usamos la información',
            text: 'Podemos usar la información que compartas para responder a tu consulta o conversar contigo sobre un proyecto. Los registros técnicos pueden ayudar a mantener el sitio disponible y seguro, y a diagnosticar errores.',
          },
          {
            id: 'providers',
            title: 'Proveedores de servicios',
            text: 'Los proveedores de alojamiento o comunicaciones pueden tratar información al prestar sus servicios. También se puede comunicar información cuando lo exija la ley.',
          },
          {
            id: 'retention',
            title: 'Cuánto tiempo conservamos la información',
            text: 'El plazo de conservación depende del motivo por el que se recibió la información y de las obligaciones aplicables. Por ejemplo, los datos de una consulta pueden conservarse mientras dure la conversación o durante el tiempo necesario para darle seguimiento.',
          },
          {
            id: 'cookies',
            title: 'Cookies y almacenamiento del navegador',
            text: 'Puedes gestionar las cookies y borrar los datos guardados desde la configuración de tu navegador. Si incorporamos herramientas que usen cookies o tecnologías similares, explicaremos para qué sirven y cómo gestionar tus preferencias.',
          },
          {
            id: 'rights',
            title: 'Tus derechos de privacidad',
            text: 'Según la legislación aplicable, puedes tener derecho a acceder a tus datos personales, corregirlos, solicitar su eliminación u oponerte a determinados usos. La versión definitiva de esta política identificará al responsable del tratamiento y el canal para enviar solicitudes.',
          },
        ],
      },
    },
  },
};
