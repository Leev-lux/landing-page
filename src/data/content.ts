import type { Bilingual } from './properties';

export interface ServiceItem {
  id: string;
  tagline: Bilingual;
  description: Bilingual;
  ctaLabel: Bilingual;
  ctaHref: string;
  ctaType: 'anchor' | 'whatsapp';
  /** Replace with a real Leev photo path when available. */
  image?: string;
  imageAlt?: Bilingual;
}

export const services: ServiceItem[] = [
  {
    id: 'short-term',
    tagline: { es: 'Tu escapada, a tu manera.', en: 'Your getaway, your way.' },
    description: {
      es: 'Descubre apartamentos amueblados ideales para escapadas, viajes de trabajo y visitas a Santiago, República Dominicana. Disfruta de comodidad, privacidad y un espacio donde sentirte como en casa.',
      en: 'Discover furnished apartments designed for weekend escapes, business trips, and memorable visits to Santiago, Dominican Republic. Enjoy comfort, privacy, and a place that feels like home.',
    },
    ctaLabel: { es: 'Explorar propiedades', en: 'Explore Properties' },
    ctaHref: '#propiedades',
    ctaType: 'anchor',
    image: 'https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTM1MTQ4Njg1ODE2MDExMzI2MQ==/original/9bc7ac56-a398-43c7-a201-ff72688efe16.png?im_w=1200',
    imageAlt: { es: 'Piscina en la azotea con vista a Santiago', en: 'Rooftop pool overlooking Santiago' },
  },
  {
    id: 'long-term',
    tagline: { es: 'Siéntete en casa por más tiempo.', en: 'Feel at home for longer.' },
    description: {
      es: 'Encuentra un espacio amueblado para una estadía prolongada en Santiago. Explora opciones de alojamiento que se adapten a tus necesidades y disfruta de un lugar cómodo para instalarte.',
      en: 'Find a furnished space for an extended stay in Santiago. Explore accommodation options suited to your needs and enjoy a comfortable place to settle in.',
    },
    ctaLabel: { es: 'Consultar estadías largas', en: 'Ask About Long Stays' },
    ctaHref: 'whatsapp',
    ctaType: 'whatsapp',
    image: 'https://a0.muscache.com/im/pictures/hosting/Hosting-1766902402599087141/original/438bef48-6eb1-41d4-ade8-3e164099b5dd.jpeg?im_w=1200',
    imageAlt: { es: 'Cocina equipada con isla', en: 'Fully equipped kitchen with island' },
  },
  {
    id: 'assistance',
    tagline: { es: 'Atención personalizada en cada paso.', en: 'Thoughtful service, every step of the way.' },
    description: {
      es: 'Desde las consultas sobre reservas hasta la información de llegada, nuestro equipo te orienta durante el proceso para que puedas planificar tu estadía con mayor tranquilidad y facilidad.',
      en: 'From reservation inquiries to arrival information, our team helps guide you through the process so you can plan your stay with greater confidence and ease.',
    },
    ctaLabel: { es: 'Contactar', en: 'Contact Us' },
    ctaHref: 'whatsapp',
    ctaType: 'whatsapp',
    image: 'https://a0.muscache.com/im/pictures/miso/Hosting-545498928051919866/original/1f7b238e-dde1-4449-a910-2f0a3b515253.jpeg?im_w=1200',
    imageAlt: { es: 'Lobby con recepción', en: 'Lobby with reception desk' },
  },
  {
    id: 'different-needs',
    tagline: { es: 'El espacio ideal para cada viaje.', en: 'The right space for your kind of stay.' },
    description: {
      es: 'Ya viajes solo, en pareja, en familia o por trabajo, explora los apartamentos disponibles y elige una opción según tus necesidades y las características de cada propiedad.',
      en: 'Whether you’re traveling solo, as a couple, with family, or for business, explore available apartments and choose an option based on your needs and each property’s features.',
    },
    ctaLabel: { es: 'Encuentra tu estadía', en: 'Find Your Stay' },
    ctaHref: '#propiedades',
    ctaType: 'anchor',
    image: 'https://a0.muscache.com/im/pictures/hosting/Hosting-1766902402599087141/original/0f92a239-642a-425e-a925-109cf0671311.jpeg?im_w=1200',
    imageAlt: { es: 'Sala y comedor amplios', en: 'Spacious living and dining area' },
  },
  {
    id: 'cleanliness',
    tagline: { es: 'Espacios impecables. Detalles que importan.', en: 'Fresh spaces. Thoughtful details.' },
    description: {
      es: 'Cada detalle importa. Valoramos los espacios limpios, ordenados y cuidadosamente preparados para ofrecerte una estadía acogedora y confortable.',
      en: 'Every detail matters. We value clean, orderly, and thoughtfully prepared spaces that help create a welcoming and comfortable stay.',
    },
    ctaLabel: { es: '', en: '' },
    ctaHref: '',
    ctaType: 'anchor',
    image: '/images/limpieza-736.jpg',
    imageAlt: { es: 'Artículos de limpieza junto a un cuadro con el logo de Leev', en: 'Cleaning supplies next to a framed Leev logo' },
  },
];

export interface PrincipleItem {
  title: Bilingual;
  description: Bilingual;
}

export const principles: PrincipleItem[] = [
  {
    title: { es: 'Limpieza impecable', en: 'Impeccable Cleanliness' },
    description: {
      es: 'Espacios limpios, ordenados y cuidadosamente preparados para recibirte.',
      en: 'Clean, orderly, thoughtfully prepared spaces that help you feel welcome.',
    },
  },
  {
    title: { es: 'Precios justos y transparentes', en: 'Fair, Transparent Pricing' },
    description: {
      es: 'Información clara sobre tarifas y condiciones, confirmada según cada propiedad y estadía.',
      en: 'Clear information about rates and conditions, confirmed for each property and stay.',
    },
  },
  {
    title: { es: 'Comodidad real', en: 'Genuine Comfort' },
    description: {
      es: 'Espacios amueblados pensados para que disfrutes de una estadía más cómoda.',
      en: 'Furnished spaces designed to make your time away from home more comfortable.',
    },
  },
  {
    title: { es: 'Atención personalizada', en: 'Personalized Assistance' },
    description: {
      es: 'Orientación y atención durante las consultas de reserva y el proceso de llegada.',
      en: 'Helpful guidance throughout the reservation inquiry and arrival process.',
    },
  },
  {
    title: { es: 'Información clara sobre reservas', en: 'Clear Reservation Information' },
    description: {
      es: 'Información clara sobre dónde consultar disponibilidad, confirmar detalles y realizar tu reserva.',
      en: 'Understand where to check availability, confirm details, and complete your reservation.',
    },
  },
];

export type FaqCategory = 'booking' | 'arrival' | 'apartments' | 'long' | 'santiago' | 'owners';

export const faqCategories: { id: FaqCategory; label: Bilingual }[] = [
  { id: 'booking', label: { es: 'Reservas y pagos', en: 'Bookings & payments' } },
  { id: 'arrival', label: { es: 'Llegada y salida', en: 'Check-in & check-out' } },
  { id: 'apartments', label: { es: 'Los apartamentos', en: 'The apartments' } },
  { id: 'long', label: { es: 'Estadías largas y empresas', en: 'Long stays & companies' } },
  { id: 'santiago', label: { es: 'Santiago', en: 'Santiago' } },
  { id: 'owners', label: { es: 'Propietarios', en: 'Owners' } },
];

export interface FaqItem {
  category: FaqCategory;
  question: Bilingual;
  answer: Bilingual;
}

export const faqs: FaqItem[] = [
  {
    category: 'booking',
    question: {
      es: '¿Cómo puedo reservar un apartamento de Leev?',
      en: 'How do I book a Leev apartment?',
    },
    answer: {
      es: 'En la página de Estadías elige el apartamento que te guste y toca "Ver propiedad en Airbnb" para reservar allí. Si el apartamento muestra el botón de WhatsApp, escríbenos y te ayudamos a reservar directamente.',
      en: 'On the Stays page, pick the apartment you like and tap "View property on Airbnb" to book there. If the apartment shows the WhatsApp button, message us and we will help you book directly.',
    },
  },
  {
    category: 'booking',
    question: {
      es: '¿Cómo sé si un apartamento está disponible en mis fechas?',
      en: 'How do I know if an apartment is available on my dates?',
    },
    answer: {
      es: 'El calendario de cada anuncio en Airbnb muestra la disponibilidad y la tarifa al día. Si no encuentras fechas o el apartamento no tiene anuncio publicado, escríbenos por WhatsApp con tus fechas y número de personas.',
      en: 'Each Airbnb listing calendar shows up-to-date availability and rates. If you can\'t find dates, or the apartment has no published listing, message us on WhatsApp with your dates and number of guests.',
    },
  },
  {
    category: 'booking',
    question: {
      es: '¿Puedo reservar directamente con Leev sin usar Airbnb?',
      en: 'Can I book directly with Leev instead of Airbnb?',
    },
    answer: {
      es: 'Sí, puedes escribirnos por WhatsApp para consultar una reserva directa. Te confirmamos disponibilidad, tarifa y forma de pago según el apartamento y las fechas.',
      en: 'Yes, you can message us on WhatsApp to ask about a direct booking. We will confirm availability, rate and payment method for the apartment and dates.',
    },
  },
  {
    category: 'booking',
    question: {
      es: '¿Qué formas de pago aceptan?',
      en: 'What payment methods do you accept?',
    },
    answer: {
      es: 'Si reservas por Airbnb, el pago se hace en la plataforma al momento de reservar. Si reservas directamente con Leev, aceptamos transferencia bancaria y efectivo.',
      en: 'If you book on Airbnb, you pay on the platform at the time of booking. If you book directly with Leev, we accept bank transfer and cash.',
    },
  },
  {
    category: 'booking',
    question: {
      es: '¿Cuál es la política de cancelación?',
      en: 'What is the cancellation policy?',
    },
    answer: {
      es: 'Cada anuncio de Airbnb muestra su política de cancelación antes de reservar. Revísala en la página del apartamento; si reservaste directamente, te la enviamos por escrito al confirmar.',
      en: 'Each Airbnb listing shows its cancellation policy before you book. Check it on the apartment page; for direct bookings we send it to you in writing when we confirm.',
    },
  },
  {
    category: 'booking',
    question: {
      es: '¿El precio incluye la limpieza y los impuestos?',
      en: 'Does the price include cleaning and taxes?',
    },
    answer: {
      es: 'En Airbnb verás el total antes de pagar, con la tarifa de limpieza y los cargos aplicables desglosados. Para reservas directas te enviamos el total por escrito antes de confirmar.',
      en: 'On Airbnb you see the full total before paying, with cleaning and any applicable fees itemized. For direct bookings we send you the total in writing before confirming.',
    },
  },
  {
    category: 'booking',
    question: {
      es: '¿Puedo reservar para otra persona?',
      en: 'Can I book for someone else?',
    },
    answer: {
      es: 'Sí. Indícanos el nombre de la persona que se hospedará y su número de contacto para coordinar la llegada con ella.',
      en: 'Yes. Let us know the name of the person staying and their contact number so we can coordinate their arrival.',
    },
  },
  {
    category: 'arrival',
    question: {
      es: '¿A qué hora es la entrada y la salida?',
      en: 'What are the check-in and check-out times?',
    },
    answer: {
      es: 'La entrada es de 5:00 p. m. a 10:00 p. m. y la salida es hasta la 1:00 p. m. Si llegas fuera de ese horario, avísanos y coordinamos tu llegada.',
      en: 'Check-in is from 5:00 p.m. to 10:00 p.m. and check-out is until 1:00 p.m. If you arrive outside those hours, let us know and we will arrange your arrival.',
    },
  },
  {
    category: 'arrival',
    question: {
      es: '¿Puedo entrar más temprano o salir más tarde?',
      en: 'Can I check in early or check out late?',
    },
    answer: {
      es: 'Escríbenos antes de tu llegada. Si el apartamento está listo y no hay otra reserva ese día, hacemos lo posible por darte entrada antes de las 5:00 p. m. o salida después de la 1:00 p. m.',
      en: 'Message us before you arrive. If the apartment is ready and there is no other booking that day, we do our best to let you check in before 5:00 p.m. or check out after 1:00 p.m.',
    },
  },
  {
    category: 'arrival',
    question: {
      es: '¿Cómo recibo las llaves o el acceso?',
      en: 'How do I get the keys or access?',
    },
    answer: {
      es: 'Antes de tu llegada te enviamos por mensaje las instrucciones de acceso del edificio y del apartamento, con la dirección y la ubicación en el mapa.',
      en: 'Before you arrive we message you the building and apartment access instructions, with the address and map location.',
    },
  },
  {
    category: 'arrival',
    question: {
      es: '¿Qué pasa si mi vuelo llega muy tarde?',
      en: 'What if my flight arrives very late?',
    },
    answer: {
      es: 'No hay problema: recibimos huéspedes que llegan de madrugada. Avísanos tu hora estimada de llegada y te esperamos. Todos nuestros edificios tienen seguridad en la entrada.',
      en: 'No problem: we welcome guests who arrive in the early hours. Tell us your estimated arrival time and we will be ready for you. All our buildings have security at the entrance.',
    },
  },
  {
    category: 'arrival',
    question: {
      es: '¿Hay parqueo?',
      en: 'Is there parking?',
    },
    answer: {
      es: 'Sí. Todos nuestros edificios tienen parqueo. Si vienes en carro, avísanos para indicarte dónde estacionar.',
      en: 'Yes. All our buildings have parking. If you are driving, let us know and we will tell you where to park.',
    },
  },
  {
    category: 'arrival',
    question: {
      es: '¿Cómo llego desde el Aeropuerto del Cibao?',
      en: 'How do I get there from Cibao Airport?',
    },
    answer: {
      es: 'El aeropuerto queda a unos 20–25 minutos en carro de los edificios del centro de Santiago y a pocos minutos de 8 Brothers Tower. En la Guía de Santiago encontrarás agencias de rent a car junto al aeropuerto.',
      en: 'The airport is about 20–25 minutes by car from our central Santiago buildings and a few minutes from 8 Brothers Tower. The Santiago Guide lists car rental agencies next to the airport.',
    },
  },
  {
    category: 'apartments',
    question: {
      es: '¿Qué incluye el apartamento?',
      en: 'What does the apartment include?',
    },
    answer: {
      es: 'Todos están amueblados y listos para vivir, con aire acondicionado, internet, cocina equipada, ropa de cama y toallas. La lista completa de cada uno está en su anuncio de Airbnb.',
      en: 'All are furnished and ready to live in, with air conditioning, internet, an equipped kitchen, bed linen and towels. Each Airbnb listing has the full list.',
    },
  },
  {
    category: 'apartments',
    question: {
      es: '¿Los apartamentos tienen wifi?',
      en: 'Do the apartments have Wi-Fi?',
    },
    answer: {
      es: 'Sí. Recibirás el nombre de la red y la contraseña con tus instrucciones de llegada.',
      en: 'Yes. You will receive the network name and password with your arrival instructions.',
    },
  },
  {
    category: 'apartments',
    question: {
      es: '¿Hay piscina o gimnasio?',
      en: 'Is there a pool or gym?',
    },
    answer: {
      es: 'Varios edificios tienen piscina en la azotea con vista a la ciudad, como Soha Panorama, Soha Suites, TH Trinitaria y Torre Rialto. Las amenidades de cada edificio se detallan en su anuncio.',
      en: 'Several buildings have a rooftop pool with city views, such as Soha Panorama, Soha Suites, TH Trinitaria and Torre Rialto. Each listing details its building amenities.',
    },
  },
  {
    category: 'apartments',
    question: {
      es: '¿Son seguros los edificios?',
      en: 'Are the buildings safe?',
    },
    answer: {
      es: 'Sí. Todos nuestros apartamentos están en edificios residenciales con seguridad en la entrada y acceso controlado, en zonas céntricas.',
      en: 'Yes. All our apartments are in residential buildings with security at the entrance and controlled access, in central areas.',
    },
  },
  {
    category: 'apartments',
    question: {
      es: '¿Se permiten mascotas?',
      en: 'Are pets allowed?',
    },
    answer: {
      es: 'Sí, todos nuestros apartamentos aceptan mascotas. Avísanos al reservar que viajas con tu mascota para tener todo listo.',
      en: 'Yes, all of our apartments are pet-friendly. Let us know when you book that you are traveling with your pet so we can have everything ready.',
    },
  },
  {
    category: 'apartments',
    question: {
      es: '¿Puedo recibir visitas o hacer reuniones?',
      en: 'Can I have visitors or host gatherings?',
    },
    answer: {
      es: 'Las fiestas y eventos no están permitidos para respetar a los vecinos. Las visitas deben seguir las normas de cada edificio, que te compartimos al llegar.',
      en: 'Parties and events are not allowed out of respect for neighbors. Visitors must follow each building\'s rules, which we share when you arrive.',
    },
  },
  {
    category: 'apartments',
    question: {
      es: '¿Qué apartamento me conviene si viajo con mi familia?',
      en: 'Which apartment suits me if I travel with family?',
    },
    answer: {
      es: 'En Estadías toca el filtro "Familias" para ver los apartamentos de 2 habitaciones o más, como los de 8 Brothers Tower, Soha Panorama o Villa Santorini en La Romana.',
      en: 'On the Stays page tap the "Families" filter to see apartments with 2 or more bedrooms, such as those at 8 Brothers Tower, Soha Panorama or Villa Santorini in La Romana.',
    },
  },
  {
    category: 'apartments',
    question: {
      es: '¿Qué hago si algo no funciona durante mi estadía?',
      en: 'What if something stops working during my stay?',
    },
    answer: {
      es: 'Escríbenos por WhatsApp o por Airbnb y lo resolvemos lo antes posible. Estamos pendientes durante toda tu estadía.',
      en: 'Message us on WhatsApp or Airbnb and we will fix it as soon as possible. We are available throughout your stay.',
    },
  },
  {
    category: 'apartments',
    question: {
      es: '¿Se hace limpieza durante la estadía?',
      en: 'Is there cleaning during the stay?',
    },
    answer: {
      es: 'Cada apartamento se entrega limpio y preparado. En estadías largas podemos coordinar limpiezas adicionales; pregúntanos por la frecuencia y el costo.',
      en: 'Every apartment is delivered clean and ready. For long stays we can arrange extra cleanings; ask us about frequency and cost.',
    },
  },
  {
    category: 'long',
    question: {
      es: '¿Alquilan por semanas o meses?',
      en: 'Do you rent by the week or month?',
    },
    answer: {
      es: 'Sí. Tenemos apartamentos amueblados para estadías de semanas o meses. En Estadías usa el filtro "Estadías largas" y escríbenos para una tarifa según la duración.',
      en: 'Yes. We have furnished apartments for stays of weeks or months. Use the "Long stays" filter on the Stays page and message us for a rate based on the length of stay.',
    },
  },
  {
    category: 'long',
    question: {
      es: '¿Hay descuento por estadías largas?',
      en: 'Is there a discount for long stays?',
    },
    answer: {
      es: 'Muchos anuncios aplican descuentos semanales o mensuales en Airbnb. Para estadías largas directas, consúltanos y te damos una tarifa especial.',
      en: 'Many listings apply weekly or monthly discounts on Airbnb. For direct long stays, ask us and we will give you a special rate.',
    },
  },
  {
    category: 'long',
    question: {
      es: '¿Trabajan con empresas?',
      en: 'Do you work with companies?',
    },
    answer: {
      es: 'Sí. Alojamos a profesionales y equipos de trabajo. Escríbenos con las fechas y la cantidad de personas y te preparamos una propuesta.',
      en: 'Yes. We host professionals and work teams. Send us the dates and number of people and we will prepare a proposal.',
    },
  },
  {
    category: 'long',
    question: {
      es: '¿Pueden emitir factura?',
      en: 'Can you issue an invoice?',
    },
    answer: {
      es: 'Si reservas por Airbnb, puedes descargar el recibo desde tu cuenta. Para reservas directas o de empresas, consúltanos por WhatsApp.',
      en: 'If you book on Airbnb, you can download the receipt from your account. For direct or corporate bookings, ask us on WhatsApp.',
    },
  },
  {
    category: 'santiago',
    question: {
      es: '¿Están cerca de restaurantes y supermercados?',
      en: 'Are you close to restaurants and supermarkets?',
    },
    answer: {
      es: 'Sí. La mayoría de nuestros edificios están en zonas céntricas, cerca de supermercados, farmacias, restaurantes y centros comerciales. En la Guía de Santiago verás qué tienes cerca y a cuántos minutos.',
      en: 'Yes. Most of our buildings are in central areas near supermarkets, pharmacies, restaurants and malls. The Santiago Guide shows what is nearby and how many minutes away.',
    },
  },
  {
    category: 'santiago',
    question: {
      es: '¿Necesito carro para moverme en Santiago?',
      en: 'Do I need a car to get around Santiago?',
    },
    answer: {
      es: 'No es indispensable: hay taxis y aplicaciones de transporte. Si prefieres manejar, en la Guía de Santiago tienes una lista de rent a car con sus teléfonos.',
      en: 'It isn\'t essential: there are taxis and ride-hailing apps. If you prefer to drive, the Santiago Guide lists car rental agencies with their phone numbers.',
    },
  },
  {
    category: 'santiago',
    question: {
      es: '¿Qué puedo visitar en Santiago?',
      en: 'What can I visit in Santiago?',
    },
    answer: {
      es: 'El Monumento a los Héroes de la Restauración, el Centro León, la Calle del Sol y, en temporada, un juego de las Águilas en el Estadio Cibao. Encuéntralos en la Guía de Santiago.',
      en: 'The Monument to the Heroes of the Restoration, Centro León, Calle del Sol and, in season, an Águilas game at Estadio Cibao. Find them in the Santiago Guide.',
    },
  },
  {
    category: 'owners',
    question: {
      es: 'Tengo un apartamento, ¿Leev puede administrarlo?',
      en: 'I own an apartment. Can Leev manage it?',
    },
    answer: {
      es: 'Sí. Escríbenos por WhatsApp con la ubicación y las características del apartamento y te explicamos cómo trabajamos con propietarios.',
      en: 'Yes. Message us on WhatsApp with the location and details of your apartment and we will explain how we work with owners.',
    },
  },
  {
    category: 'owners',
    question: {
      es: '¿Mi apartamento tiene que estar amueblado?',
      en: 'Does my apartment need to be furnished?',
    },
    answer: {
      es: 'Conversemos. Te orientamos sobre lo que necesita el apartamento para recibir huéspedes y estar listo para alquilarse.',
      en: 'Let\'s talk. We will guide you on what the apartment needs to host guests and be ready to rent.',
    },
  },
];

/**
 * Replaceable gallery images.
 * Set each `src` to a real Leev photo path (e.g. "/images/gallery-1.jpg") to swap it in.
 * Leaving `src` unset renders a neutral placeholder.
 */
export interface GalleryItem {
  src?: string;
  alt: Bilingual;
}

export const galleryImages: GalleryItem[] = [
  { src: 'https://a0.muscache.com/im/pictures/miso/Hosting-545498928051919866/original/52a5a71c-1d58-439e-908b-9ae9aa6ee883.jpeg?im_w=1200', alt: { es: 'Piscina con vista a la ciudad, Soha Panorama', en: 'Pool overlooking the city, Soha Panorama' } },
  { src: 'https://a0.muscache.com/im/pictures/hosting/Hosting-1766902402599087141/original/f51e52b3-b4b4-4046-90af-2806521d4244.jpeg?im_w=1200', alt: { es: 'Sala amplia, 8 Brothers Tower', en: 'Spacious living room, 8 Brothers Tower' } },
  { src: 'https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTM1MTQ4Njg1ODE2MDExMzI2MQ==/original/fc353aa3-b6fa-432a-aa7b-0b137edd4aa9.png?im_w=1200', alt: { es: 'Cocina y comedor, TH Trinitaria', en: 'Kitchen and dining, TH Trinitaria' } },
  { src: 'https://a0.muscache.com/im/pictures/miso/Hosting-545498928051919866/original/0b690437-14ed-4a46-80bd-d82d134b8eae.jpeg?im_w=1200', alt: { es: 'Sala, Soha Panorama A07', en: 'Living room, Soha Panorama A07' } },
  { src: 'https://a0.muscache.com/im/pictures/miso/Hosting-660682595089721584/original/b3b65663-a2d9-4b36-bfd1-305f00472c46.jpeg?im_w=1200', alt: { es: 'Torre Rialto B4', en: 'Torre Rialto B4' } },
  { src: 'https://a0.muscache.com/im/pictures/miso/Hosting-545498928051919866/original/bf23ae60-1648-4cd2-aa57-617ffdb2f729.jpeg?im_w=1200', alt: { es: 'Cocina moderna, Soha Panorama', en: 'Modern kitchen, Soha Panorama' } },
  { src: 'https://a0.muscache.com/im/pictures/hosting/Hosting-1674114200848615968/original/e479d82b-52e4-416e-8818-dcbc6da4bee1.jpeg?im_w=1200', alt: { es: '8 Brothers Tower B9', en: '8 Brothers Tower B9' } },
  { src: 'https://a0.muscache.com/im/pictures/hosting/Hosting-1688728441025361991/original/05699994-275c-4058-8fa2-2dc9f258f3c0.jpeg?im_w=1200', alt: { es: 'Soha Panorama C2', en: 'Soha Panorama C2' } },
];

/**
 * Recorridos 3D de Matterport.
 * Para agregar uno: copia el airbnbId del apartamento (src/data/properties.ts)
 * y pega el enlace de Matterport tal cual (https://my.matterport.com/show/?m=...).
 * Mientras esta lista esté vacía, la sección no aparece en la página.
 */
export interface TourItem {
  airbnbId: string;
  matterport: string;
}

export const tours: TourItem[] = [];
