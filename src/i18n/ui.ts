import type { Lang } from '../data/properties';

export const ui = {
  brand: { es: 'Leev Luxury Stays', en: 'Leev Luxury Stays' },
  tagline: {
    es: 'Estadías de lujo en Santiago, R.D.',
    en: 'Luxury stays in Santiago, D.R.',
  },

  assistant: {
    open: { es: 'Pregúntale a Leev', en: 'Ask Leev' },
    title: { es: 'Asistente Leev', en: 'Leev Assistant' },
    subtitle: { es: 'Asistente virtual · Responde al instante', en: 'Virtual assistant · Instant answers' },
    close: { es: 'Cerrar chat', en: 'Close chat' },
    welcome: {
      es: '¡Hola! Soy el asistente virtual de Leev. Te recomiendo apartamentos según tu viaje, te doy los datos de cada uno, te digo qué tienes cerca y respondo tus dudas sobre reservas y llegada. También puedes escribirme en inglés.',
      en: "Hi! I'm Leev's virtual assistant. I can recommend apartments for your trip, give you the details of each one, show you what's nearby and answer questions about bookings and check-in. You can also write to me in Spanish.",
    },
    placeholder: { es: 'Escribe tu pregunta…', en: 'Type your question…' },
    send: { es: 'Enviar', en: 'Send' },
    typing: { es: 'Escribiendo', en: 'Typing' },
    human: { es: 'Prefiero hablar con una persona por WhatsApp', en: "I'd rather talk to a person on WhatsApp" },
    noAnswer: {
      es: 'No tengo esa respuesta todavía. Escríbele a nuestro equipo por WhatsApp al 849-214-8400 y te ayudan enseguida.',
      en: "I don't have that answer yet. Message our team on WhatsApp at +1 849-214-8400 and they will help you right away.",
    },
    suggestions: [
      { es: 'Somos 6, ¿qué me recomiendas?', en: 'We are 6, what do you recommend?' },
      { es: 'Supermercado cerca de Soha Panorama', en: 'Supermarket near Soha Panorama' },
      { es: 'Rent a car en el aeropuerto', en: 'Car rental at the airport' },
      { es: '¿A qué hora es la entrada?', en: 'What time is check-in?' },
      { es: '¿Aceptan mascotas?', en: 'Are pets allowed?' },
    ],
  },
  stayTypes: {
    label: { es: 'Tipo de estadía', en: 'Type of stay' },
    all: { es: 'Todos', en: 'All' },
    families: { es: 'Familias', en: 'Families' },
    executive: { es: 'Ejecutivos', en: 'Business' },
    getaways: { es: 'Escapadas', en: 'Getaways' },
    longStays: { es: 'Estadías largas', en: 'Long stays' },
    see: { es: 'Ver apartamentos', en: 'See apartments' },
  },
  meta: {
    homeTitle: { es: 'Apartamentos amueblados en Santiago', en: 'Furnished Apartments in Santiago' },
  },
  teasers: {
    eyebrow: { es: 'Explora Leev', en: 'Explore Leev' },
    title: { es: 'Todo lo que necesitas para tu estadía', en: 'Everything you need for your stay' },
    stays: {
      es: 'Apartamentos y villas en Santiago, Moca y La Romana.',
      en: 'Apartments and villas in Santiago, Moca and La Romana.',
    },
    services: {
      es: 'Escapadas, estadías largas y atención personalizada.',
      en: 'Getaways, long stays and personal attention.',
    },
    guide: {
      es: 'Qué ver, dónde comer y rent a car cerca de tu edificio.',
      en: 'What to see, where to eat and car rentals near your building.',
    },
    gallery: {
      es: 'Mira los espacios antes de llegar.',
      en: 'See the spaces before you arrive.',
    },
    faqLead: { es: '¿Tienes dudas sobre reservas, llegada o pagos?', en: 'Questions about bookings, check-in or payments?' },
    faqLink: { es: 'Ver preguntas frecuentes', en: 'See the FAQ' },
  },
  nav: {
    stays: { es: 'Estadías', en: 'Stays' },
    home: { es: 'Inicio', en: 'Home' },
    services: { es: 'Servicios', en: 'Services' },
    gallery: { es: 'Galería', en: 'Gallery' },
    faq: { es: 'Preguntas', en: 'FAQ' },
    about: { es: 'Sobre Leev', en: 'About Leev' },
    guide: { es: 'Guía de Santiago', en: 'Santiago Guide' },
    communities: { es: 'Comunidades', en: 'Communities' },
    contact: { es: 'Contacto', en: 'Contact' },
    cta: { es: 'Encuentra tu estadía', en: 'Find Your Stay' },
  },

  hero: {
    eyebrow: { es: 'Santiago, República Dominicana', en: 'Santiago, Dominican Republic' },
    title: {
      es: 'Más que una estadía. Un lugar donde sentirte en casa.',
      en: 'More than a stay. A place to feel at home.',
    },
    text: {
      es: 'Descubre apartamentos amueblados en Santiago, República Dominicana, ideales para escapadas, viajes de trabajo, visitas familiares y estadías prolongadas. Encuentra un espacio que se adapte a tu viaje y disfruta de una forma más cómoda de hospedarte.',
      en: 'Discover furnished apartments in Santiago, Dominican Republic, for short getaways, business trips, family visits, and extended stays. Find a space that suits your trip and enjoy a more comfortable way to stay.',
    },
    primaryCta: { es: 'Explorar propiedades', en: 'Explore Properties' },
    secondaryCta: { es: 'Contactar', en: 'Contact Us' },
  },

  communities: {
    eyebrow: { es: 'Encuentra tu comunidad', en: 'Find your community' },
    title: { es: 'Una estadía pensada para tu camino', en: 'A stay shaped around your journey' },
    intro: {
      es: 'Ya sea que busques dónde quedarte o que tengas un apartamento, en Leev hay un lugar para ti.',
      en: "Whether you're looking for a place to stay or you own an apartment, there's a place for you at Leev.",
    },
    guests: {
      label: { es: 'Huéspedes e inquilinos', en: 'Guests & tenants' },
      title: { es: 'Busco dónde quedarme', en: "I'm looking for a place to stay" },
      cta: { es: 'Ver estadías', en: 'View stays' },
    },
    executive: {
      title: { es: 'Ejecutivos', en: 'Business travelers' },
      description: {
        es: 'Una base cómoda y bien ubicada para viajes de trabajo, con internet y espacio para trabajar.',
        en: 'A comfortable, well-located base for work trips, with internet and space to work.',
      },
    },
    families: {
      title: { es: 'Familias', en: 'Families' },
      description: {
        es: 'Apartamentos de 2 y 3 habitaciones con cocina equipada para viajar con los tuyos.',
        en: '2- and 3-bedroom apartments with a full kitchen for traveling with your family.',
      },
    },
    tenants: {
      title: { es: 'Estadías largas', en: 'Long stays' },
      description: {
        es: 'Apartamentos amueblados por semanas o meses, listos para mudarte.',
        en: 'Furnished apartments by the week or month, ready to move in.',
      },
    },
    getaways: {
      title: { es: 'Escapadas', en: 'Getaways' },
      description: {
        es: 'Unos días en Santiago, solo o en pareja, con vistas y piscina en la azotea.',
        en: 'A few days in Santiago, solo or as a couple, with views and rooftop pools.',
      },
    },
    owners: {
      label: { es: 'Propietarios', en: 'Property owners' },
      title: {
        es: '¿Tienes un apartamento? Nosotros lo administramos.',
        en: 'Own an apartment? We manage it for you.',
      },
      intro: {
        es: 'Convertimos tu propiedad en una estadía Leev y nos encargamos del día a día para que tú solo veas los resultados.',
        en: 'We turn your property into a Leev stay and handle the day-to-day, so you just see the results.',
      },
      items: [
        { es: 'Publicación en Airbnb con fotos profesionales', en: 'Airbnb listing with professional photos' },
        { es: 'Precios y calendario para mantenerlo ocupado', en: 'Pricing and calendar to keep it booked' },
        { es: 'Atención a los huéspedes, de la reserva a la salida', en: 'Guest care, from booking to check-out' },
        { es: 'Limpieza y mantenimiento entre estadías', en: 'Cleaning and maintenance between stays' },
        { es: 'Reportes claros de reservas e ingresos', en: 'Clear booking and income reports' },
      ],
      cta: { es: 'Quiero que Leev administre mi propiedad', en: 'I want Leev to manage my property' },
    },
  },

  tours: {
    eyebrow: { es: 'Recorridos 3D', en: '3D Tours' },
    title: {
      es: 'Recorre el apartamento antes de llegar.',
      en: 'Walk through the apartment before you arrive.',
    },
    intro: {
      es: 'Muévete por cada espacio como si estuvieras ahí. Elige un apartamento y empieza el recorrido.',
      en: 'Move through every room as if you were there. Choose an apartment and start the tour.',
    },
    start: { es: 'Iniciar recorrido 3D', en: 'Start 3D tour' },
  },
  stayFinder: {
    eyebrow: { es: 'Buscador', en: 'Stay Finder' },
    title: {
      es: 'Cuéntanos de tu viaje. Te ayudamos a encontrar la estadía ideal.',
      en: 'Tell us about your trip. We’ll help you find the right stay.',
    },
    intro: {
      es: 'Explora nuestras propiedades disponibles y elige la opción que mejor se adapte a tus necesidades. Las reservas y los pagos se gestionan a través del anuncio correspondiente en Airbnb.',
      en: 'Explore our available properties and choose the option that best fits your needs. Reservations and payments are handled securely through each property’s Airbnb listing.',
    },
    placeholder: {
      es: 'Aquí se integrará una herramienta personalizada para encontrar tu estadía ideal.',
      en: 'A custom stay-finder tool will be integrated here.',
    },
  },

  properties: {
    eyebrow: { es: 'Propiedades', en: 'Properties' },
    title: { es: 'Encuentra tu estadía', en: 'Find Your Stay' },
    intro: {
      es: 'Explora nuestra selección de apartamentos y villas amueblados en Santiago, Moca y La Romana, y encuentra un espacio que se adapte a tu viaje.',
      en: 'Explore our selection of furnished apartments and villas in Santiago, Moca and La Romana, and choose a space that fits your trip.',
    },
    askWhatsapp: { es: 'Consultar disponibilidad por WhatsApp', en: 'Ask about availability on WhatsApp' },
    viewOnAirbnb: { es: 'Ver propiedad en Airbnb', en: 'View property on Airbnb' },
    guests: { es: 'huéspedes', en: 'guests' },
    bedrooms: { es: 'hab.', en: 'bedrooms' },
    beds: { es: 'camas', en: 'beds' },
    bathrooms: { es: 'baños', en: 'baths' },
    note: {
      es: 'La disponibilidad y las tarifas pueden variar según la propiedad y las fechas. Consulta el anuncio correspondiente en Airbnb para ver la información actualizada.',
      en: 'Availability and rates may vary by property and date. Check the individual Airbnb listing for current details.',
    },
    imagePlaceholder: { es: 'Imagen de la propiedad', en: 'Property image' },
  },

  services: {
    eyebrow: { es: 'Servicios', en: 'Services' },
    title: { es: 'Lo que ofrecemos', en: 'What We Offer' },
  },

  standard: {
    eyebrow: { es: 'El estándar Leev', en: 'The Leev Standard' },
    title: { es: 'El estándar Leev', en: 'The Leev Standard' },
  },

  guide: {
    eyebrow: { es: 'Guía de Santiago', en: 'Santiago Guide' },
    title: { es: 'Todo lo que necesitas, cerca de ti', en: 'Everything you need, close by' },
    intro: {
      es: 'Elige tu edificio y descubre qué ver, dónde comer y dónde hacer tus compras, con el tiempo aproximado para llegar.',
      en: 'Choose your building to see what to visit, where to eat and where to shop, with an estimated travel time.',
    },
    stayingAt: { es: 'Me hospedo en', en: "I'm staying at" },
    all: { es: 'Todo', en: 'All' },
    walk: { es: 'a pie', en: 'walk' },
    drive: { es: 'en carro', en: 'drive' },
    map: { es: 'Ver en el mapa', en: 'View on map' },
    disclaimer: {
      es: 'Tiempos y distancias aproximados; pueden variar según el tráfico. Confirma los horarios antes de ir.',
      en: 'Times and distances are approximate and may vary with traffic. Check opening hours before you go.',
    },
  },

  gallery: {
    eyebrow: { es: 'Galería', en: 'Gallery' },
    title: { es: 'Un vistazo a nuestros espacios', en: 'A Look at Our Spaces' },
    caption: {
      es: 'Una selección de fotos de espacios Leev.',
      en: 'A selection of photos of Leev spaces.',
    },
    close: { es: 'Cerrar', en: 'Close' },
    prev: { es: 'Anterior', en: 'Previous' },
    next: { es: 'Siguiente', en: 'Next' },
  },

  faq: {
    eyebrow: { es: 'Preguntas frecuentes', en: 'FAQ' },
    title: { es: 'Preguntas frecuentes', en: 'Frequently Asked Questions' },
    more: { es: '¿No encontraste tu respuesta?', en: "Didn't find your answer?" },
    ask: { es: 'Pregúntanos por WhatsApp', en: 'Ask us on WhatsApp' },
  },

  finalCta: {
    title: { es: 'Tu próxima estadía empieza aquí.', en: 'Your Next Stay Starts Here.' },
    text: {
      es: 'Explora nuestros apartamentos y villas amueblados en Santiago, Moca y La Romana, y encuentra un espacio que se adapte a tu viaje.',
      en: 'Explore our furnished apartments in Santiago and find a space that suits your trip.',
    },
    primary: { es: 'Explorar propiedades', en: 'Explore Properties' },
    secondary: { es: 'Contactar a Leev', en: 'Contact Leev' },
  },

  footer: {
    description: {
      es: 'Estadías amuebladas en Santiago, República Dominicana. Comodidad, atención personalizada y un lugar donde sentirte como en casa.',
      en: 'Furnished stays in Santiago, Dominican Republic. Comfort, thoughtful service, and a place to feel at home.',
    },
    contact: { es: 'Contacto', en: 'Contact' },
    follow: { es: 'Síguenos', en: 'Follow Us' },
    links: { es: 'Enlaces', en: 'Links' },
    legal: { es: 'Legal', en: 'Legal' },
    privacy: { es: 'Política de privacidad', en: 'Privacy Policy' },
    terms: { es: 'Términos y condiciones', en: 'Terms and Conditions' },
    rights: { es: 'Todos los derechos reservados.', en: 'All rights reserved.' },
    backHome: { es: 'Volver al inicio', en: 'Back to home' },
  },

  whatsapp: {
    label: { es: 'Contactar por WhatsApp', en: 'Contact via WhatsApp' },
  },

  legal: {
    privacyTitle: { es: 'Política de privacidad', en: 'Privacy Policy' },
    termsTitle: { es: 'Términos y condiciones', en: 'Terms and Conditions' },
    reviewNote: {
      es: 'Este texto es un marcador de posición editable y no constituye asesoría legal. Revíselo con un profesional antes de publicarlo.',
      en: 'This text is an editable placeholder and does not constitute legal advice. Have it reviewed by a professional before publishing.',
    },
    backHome: { es: 'Volver al inicio', en: 'Back to home' },
    updated: { es: 'Última actualización: octubre 2026', en: 'Last updated: October 2026' },
  },

  notFound: {
    title: { es: 'Página no encontrada', en: 'Page not found' },
    text: {
      es: 'La página que buscas no existe o se ha movido.',
      en: 'The page you are looking for does not exist or has moved.',
    },
    cta: { es: 'Volver al inicio', en: 'Back to home' },
  },
} as const;

export type UiText = typeof ui;
export type BilingualField = { es: string; en: string };

export function t(field: BilingualField, lang: Lang): string {
  return field[lang];
}
