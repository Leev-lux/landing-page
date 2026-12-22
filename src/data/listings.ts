/**
 * Detalles de cada apartamento tomados de su anuncio de Airbnb (diciembre 2026):
 * fotos, descripción, amenidades, capacidad y calificación.
 *
 * Fotos: 'm:' y 'h:' son fotos del anuncio en Airbnb (miso / hosting);
 * 'b:' es el mismo anuncio con su identificador interno. La función
 * listingPhoto() arma la dirección completa.
 *
 * Para actualizar un apartamento, cambia sus datos aquí. Si un anuncio
 * no tiene detalles, su página muestra solo la información básica.
 */
import type { Bilingual } from './properties';

export interface ListingDetail {
  /** Capacidad según Airbnb. */
  capacity: number;
  /** Calificación en Airbnb y número de reseñas (se muestra con 3 reseñas o más). */
  rating?: number;
  reviews?: number;
  about?: Bilingual;
  amenities: string[];
  photos: string[];
}

const SOHA_BASE = ['HAIRDRYER', 'SHAMPOO', 'HOT_WATER', 'WASHER', 'DRYER', 'TOILETRIES', 'HANGERS', 'IRON', 'TV', 'GYM', 'SNOWFLAKE', 'DETECTOR_SMOKE', 'DETECTOR_CO', 'FIRE_EXTINGUISHER', 'WI_FI', 'WORKSPACE', 'COOKING_BASICS', 'MAPS_CAR_RENTAL', 'POOL', 'LUGGAGE_DROP', 'CALENDAR', 'KEY', 'DOORMAN'];
const KITCHEN_FULL = ['REFRIGERATOR', 'MICROWAVE', 'DISHES_AND_SILVERWARE', 'STOVE', 'OVEN', 'COFFEE_MAKER', 'TOASTER', 'BLENDER'];
const VILLAS16 = ['SOAP', 'HOT_WATER', 'TOILETRIES', 'TV', 'SNOWFLAKE', 'SURVEILLANCE', 'FIRE_EXTINGUISHER', 'FIRST_AID_KIT', 'WI_FI', 'MAPS_CAR_RENTAL', 'LUGGAGE_DROP', 'BREAKFAST', 'CALENDAR', 'KEY', 'DOORMAN', 'CLEAN'];

const SOHA_ES =
  'Cuenta con Smart TV, wifi y cocina equipada para que tu estadía sea lo más cómoda posible. Está en una de las zonas más exclusivas de Santiago, cerca de plazas, restaurantes y lugares de recreación.';
const SOHA_EN =
  'It has a Smart TV, Wi-Fi and an equipped kitchen to make your stay as comfortable as possible. It is in one of the most exclusive areas of Santiago, close to shopping centers, restaurants and places to unwind.';
const V16_ES =
  'Alojamiento en Villas Sixteen, en la Autopista Ramón Cáceres, una de las zonas más céntricas de Moca. Incluye un desayuno durante tu estadía y cuenta con menú de comidas y bebidas nacionales e internacionales.';
const V16_EN =
  'A stay at Villas Sixteen, on Autopista Ramón Cáceres, one of the most central areas of Moca. One breakfast is included during your stay, and there is a menu of local and international food and drinks.';

export const listingDetails: Record<string, ListingDetail> = {
  // Soha Suites I A11
  '54195008': {
    capacity: 4, rating: 4.71, reviews: 24,
    about: {
      es: `Moderno y elegante apartamento de dos habitaciones en el piso 11, totalmente amueblado. ${SOHA_ES} Los huéspedes tienen acceso a piscina, gimnasio, parqueo y terraza.`,
      en: `Modern, elegant two-bedroom apartment on the 11th floor, fully furnished. ${SOHA_EN} Guests have access to the pool, gym, parking and terrace.`,
    },
    amenities: [...SOHA_BASE, 'BATHTUB', 'SOAP', 'BLANKETS', 'BLACKOUT_SHADES', 'WARDROBE', ...KITCHEN_FULL, 'DINING_TABLE'],
    photos: ['h:ad454885-8236-46fa-b641-8cdd2c61ffe9.jpeg', 'h:f512d6a4-d711-4d6d-814c-ef690ded30f3.jpeg', 'h:b16f1d59-1d06-4cf0-8975-e4126defb448.jpeg', 'h:f767ed15-b3a0-4c7d-ae53-f0ce5b0808bb.jpeg', 'h:9ccbfa76-89ec-4731-8b7a-13f4f54aafe2.jpeg', 'h:b9b3a8a4-f534-4e70-8ade-d2ffbb083f11.jpeg', 'h:e0fad4c2-37f4-415b-ac61-85ee0f2310d3.jpeg', 'h:8e786e12-5eba-48f5-98e0-a407fc2b4b16.jpeg', 'h:f4886941-ba15-485e-9356-fee2e934d4e4.jpeg', 'h:18e2951a-b802-4049-b57e-256b0c9dfa12.jpeg', 'h:2f4f2b5c-38e7-4e23-bc0f-f56de6bac597.jpeg', 'h:66772cc0-b44b-47a1-9a3b-223ecda74a9b.jpeg'],
  },
  // Soha Suites I B13
  '559396609765907593': {
    capacity: 2, rating: 4.58, reviews: 19,
    about: {
      es: `Acogedor apartamento de una habitación en el piso 13, totalmente amueblado. ${SOHA_ES} Al llegar, te registras en el lobby y se te asigna un parqueo.`,
      en: `Cozy one-bedroom apartment on the 13th floor, fully furnished. ${SOHA_EN} On arrival, you check in at the lobby and are assigned a parking spot.`,
    },
    amenities: [...SOHA_BASE, 'SOAP', ...KITCHEN_FULL, 'DINING_TABLE'],
    photos: ['b:5e93c8d2-f865-4c20-9f03-c599eabe5598.jpeg', 'm:23b1bf14-5a9f-4a98-ba2b-bfd31b542777.jpeg', 'b:b6913166-2171-4fb8-8aaf-d0f9d706c370.jpeg', 'b:d0c02f1d-e686-4fbd-a619-e84bc686b86f.jpeg', 'm:5052d739-0286-483e-adc8-c6a7d1c34bb8.jpeg', 'b:9868a273-6645-4f5e-8e00-0de1488e4317.jpeg', 'm:f9be555b-55cc-43eb-ab39-b4f370e96a80.jpeg', 'm:89a4d89a-2f07-4154-bec5-a470a28bbdaa.jpeg', 'b:47e86ab5-dfae-4f01-9f23-241ef251813b.jpeg', 'm:c56e7439-01c9-4006-bc99-0694ad990f9a.jpeg', 'm:8ee412ef-8091-4b4b-a648-f632262558ba.jpeg', 'm:92491cbb-07ff-4700-a749-96107d0b12e3.jpeg'],
  },
  // Soha Suites I B14
  '54097155': {
    capacity: 2, rating: 4.5, reviews: 4,
    about: {
      es: `Moderno apartamento de una habitación, totalmente amueblado. ${SOHA_ES}`,
      en: `Modern one-bedroom apartment, fully furnished. ${SOHA_EN}`,
    },
    amenities: [...SOHA_BASE, 'SURVEILLANCE', 'FIRST_AID_KIT'],
    photos: ['m:cc3f379a-8214-4ee1-ab45-3805d6c9e26f.jpeg', 'm:e83ad7dd-1d22-4a00-b78e-168bb1c0e0f2.jpeg', 'm:785d30fc-ed51-49bb-afd2-1c3afe46412d.jpeg', 'm:d5578c29-fdfd-4098-be65-eb5633f21270.jpeg', 'm:d2600949-178d-4a7e-9116-233bbceb3618.jpeg', 'm:0a46c69f-49b3-40ae-8c1d-941e86abd297.jpeg', 'm:55ee3030-1808-454d-a477-52c3dfa15489.jpeg', 'm:d9b7ab9d-f3b2-4d8c-b75a-7b00e767464c.jpeg', 'm:e0913be3-8700-42fa-b45e-7998e14f81b3.jpeg', 'm:1c68ddf1-6d19-4f6a-b317-0907f192ba25.jpeg', 'm:ac0e678d-a625-44b4-bb0b-d18c163ccc58.jpeg', 'm:636cf99f-f8c1-49fe-a328-c7135593defc.jpeg'],
  },
  // Soha Suites I C1
  '545529207234719975': {
    capacity: 2, rating: 4.1, reviews: 20,
    about: {
      es: `Moderno apartamento de una habitación, totalmente amueblado. ${SOHA_ES}`,
      en: `Modern one-bedroom apartment, fully furnished. ${SOHA_EN}`,
    },
    amenities: [...SOHA_BASE, 'PILLOW', 'SAFE', 'COFFEE_MAKER', 'ELEVATOR'],
    photos: ['m:2b667579-29ec-4e6f-b44a-4fbcf551e541.jpeg', 'm:e9ad4cf4-b7a8-481d-9ada-6ce20e1f5a6f.jpeg', 'm:f4ffa426-efc2-472e-88db-75979c6fc27b.jpeg', 'm:aa685cd8-dc2c-44d1-a517-c25076a3e4db.jpeg', 'm:2ba589d1-0748-4b10-bef0-79e126d6ed6a.jpeg', 'm:88d26987-a416-4f65-aa07-12ea9379bd2b.jpeg', 'm:570c8490-73d3-4f8d-8e67-088c20922397.jpeg', 'm:42052898-07c8-4845-9674-5618711f50a7.jpeg', 'm:6400de33-0fd0-4710-8d7b-ada9b53f9316.jpeg', 'm:bbd5742e-23fa-4d55-8897-c8badd437110.jpeg', 'm:07379590-ccee-4d3d-a07e-456fd1f8ce48.jpeg', 'm:b9974b49-9665-4a80-868c-b1407945ceb7.jpeg'],
  },
  // Soha Suites II A5
  '549129435277308587': {
    capacity: 4, rating: 4.83, reviews: 12,
    about: {
      es: `Moderno y acogedor apartamento de dos habitaciones en el piso 5, totalmente amueblado, con piscina y gimnasio. ${SOHA_ES}`,
      en: `Modern, cozy two-bedroom apartment on the 5th floor, fully furnished, with pool and gym. ${SOHA_EN}`,
    },
    amenities: [...SOHA_BASE, 'SURVEILLANCE', 'REFRIGERATOR', 'DISHES_AND_SILVERWARE', 'COFFEE_MAKER'],
    photos: ['m:ce7b023d-661e-4e71-86ae-56e941f9f598.jpeg', 'm:07ea34e4-4abf-48fe-a6d2-ccfb5824563b.jpeg', 'm:a1bbd6ca-eb6f-4bfc-8598-0372d4080931.jpeg', 'm:be9a6589-6655-4bda-9293-485556d32e5f.jpeg', 'm:b2430080-b18f-4e3d-916d-711f54c758e4.jpeg', 'm:62c65067-b62f-4143-90f1-11fdf352a5a9.jpeg', 'm:e7622acd-460a-4786-bfd8-8b0aa8c3c7f2.jpeg', 'm:950c101a-303a-4af4-8e40-8a466d17f475.jpeg', 'm:1cd7d3c0-6c84-4c89-bb78-ee3dbfa95583.jpeg', 'm:c567d189-0969-4aee-9697-4b764ff5e586.jpeg', 'm:ee95e4ab-cee2-47b8-80b8-583a9d1645ab.jpeg', 'm:c3d5949d-70db-4cef-ab60-859e9d4f345e.jpeg'],
  },
  // Soha Suites II B14
  '1752233341333580825': {
    capacity: 4, rating: 4.5, reviews: 4,
    about: {
      es: 'Moderno y lujoso apartamento de dos habitaciones en el piso 14, con vista panorámica de Santiago. Un espacio elegante, cómodo y totalmente equipado para descansar o trabajar, a 2 minutos de Ágora Santiago Center y cerca de restaurantes y tiendas.',
      en: 'Modern, luxurious two-bedroom apartment on the 14th floor with a panoramic view of Santiago. An elegant, comfortable, fully equipped space to rest or work, 2 minutes from Ágora Santiago Center and close to restaurants and shops.',
    },
    amenities: ['WASHER', 'TV', 'SNOWFLAKE', 'WI_FI', 'COOKING_BASICS', 'MAPS_CAR_RENTAL', 'POOL'],
    photos: ['h:ac787396-54cc-4281-b603-89ccecc2b5e1.jpeg', 'h:bb9e0213-1a7c-47e9-88a4-105aaf36cb60.jpeg', 'h:2f39ab5f-2fcf-4d5e-af93-e033e8304471.jpeg', 'h:c9647180-eb03-4ee4-856e-c98a3ba6523f.jpeg', 'h:ae6f3388-260a-4151-9d7e-184d4ca29db6.jpeg', 'h:b88a4300-fa75-4223-9b87-3e0f173305a3.jpeg', 'h:0cd67b40-fb4c-4275-8025-224936aa3b54.jpeg', 'h:68f5139e-fe3e-420f-915a-0eece9b6c08e.jpeg', 'h:c5bf17b3-27c9-4bf2-a14d-8490ebc3a8cb.jpeg', 'h:71e492de-0817-4f94-902e-9575193e25de.jpeg', 'h:7a0155ef-a6b5-49df-8be3-7f7b878d9a6d.jpeg', 'h:cb5acc10-a715-4183-a962-f84e2373f23f.jpeg'],
  },
  // Soha Suites II C10
  '1442712931756921659': {
    capacity: 2, rating: 4, reviews: 6,
    about: {
      es: 'Elegante apartamento de una habitación y baño y medio en el centro de Santiago, a minutos de Ágora Mall. Tiene sala con aire acondicionado y cocina totalmente equipada; ideal para viajes de negocios, parejas o estadías largas.',
      en: 'Elegant one-bedroom, one-and-a-half-bath apartment in central Santiago, minutes from Ágora Mall. It has an air-conditioned living room and a fully equipped kitchen; ideal for business trips, couples or long stays.',
    },
    amenities: ['WASHER', 'TV', 'GYM', 'SNOWFLAKE', 'WI_FI', 'COOKING_BASICS', 'MAPS_CAR_RENTAL', 'POOL'],
    photos: ['h:199acd5a-383e-4f06-ab29-01bcaa2b9fae.jpeg', 'h:049c533d-2d0c-46aa-95a1-beedccf80c1c.jpeg', 'h:bcfa8230-e626-462a-93f0-6f7fda9ac432.jpeg', 'h:1af7a38e-fc46-4acc-b67c-48a846b2229a.jpeg', 'm:18b9bfcb-cf6e-4b30-95fc-5f8871dec0c7.jpeg', 'm:53c58381-e91f-42c2-9788-60d57a0bee89.jpeg', 'm:bc4bbe28-f0d7-476b-8242-00ce6d6e586b.jpeg', 'm:4a9d67ae-7913-40f2-8ee6-5599185e51aa.jpeg', 'm:09ad283a-7d7d-4293-b0e3-efe7d97ca840.jpeg', 'm:35656be5-c5b4-442a-b5a6-f456c4b912d1.jpeg', 'm:4c300dc5-d9f9-42d8-879e-d623ca4e84d2.jpeg'],
  },
  // Soha Suites II C14
  '970200236153044741': {
    capacity: 2, rating: 5, reviews: 9,
    about: {
      es: 'Exclusivo apartamento de una habitación en el piso 14, con una vista excepcional. Está en La Esmeralda, en el centro de Santiago, a menos de 5 minutos de supermercados, tiendas y restaurantes.',
      en: 'Exclusive one-bedroom apartment on the 14th floor with an exceptional view. It is in La Esmeralda, in central Santiago, less than 5 minutes from supermarkets, shops and restaurants.',
    },
    amenities: [...SOHA_BASE, 'FIRST_AID_KIT'],
    photos: ['m:2f79fdbd-3549-47d2-b53d-5616afc916c7.jpeg', 'm:f7ebd00d-b4c9-4237-b91c-b8f39379a8ed.jpeg', 'm:534ed738-3182-44e6-8cd8-68ec97d23521.jpeg', 'm:5a4eaa1a-2a13-47d3-b70c-356ee1376111.jpeg', 'm:c462ceca-15f3-4e98-ad75-a3b4d40e10af.jpeg', 'm:ccc537b3-380b-4a81-8fca-e34f1c0bb321.jpeg', 'm:394ed644-527c-4ee8-a300-0cb8ba2bdc01.jpeg', 'm:0ca1db5f-61c6-4767-bede-271068302b75.jpeg', 'm:c887c378-722d-4fcb-b485-8e1b4e1585c8.jpeg', 'm:5c9eec67-29cc-4708-8492-21f6e803325b.jpeg', 'm:29ff22cb-3d46-4bad-8b4a-62f0cfe5aac4.jpeg', 'm:7f1554ad-9185-4720-87e7-be95571ac25b.jpeg'],
  },
  // Soha Suites II D9
  '1162313630839868672': {
    capacity: 2, rating: 5, reviews: 6,
    about: {
      es: 'Alojamiento tranquilo y céntrico en el piso 9, con vista a la ciudad. Está en La Esmeralda, una de las zonas más exclusivas de Santiago, a menos de 5 minutos de supermercados, tiendas y restaurantes.',
      en: 'A quiet, central stay on the 9th floor with a city view. It is in La Esmeralda, one of the most exclusive areas of Santiago, less than 5 minutes from supermarkets, shops and restaurants.',
    },
    amenities: [...SOHA_BASE, 'SURVEILLANCE', 'FIRST_AID_KIT'],
    photos: ['m:0786384c-4951-434d-84d7-df01e73dc6a7.jpeg', 'm:02484d0a-6210-4bd2-b80d-649c26ffd71b.jpeg', 'm:11e020b5-045a-48db-a32c-8187f98f44fc.jpeg', 'm:80ba9b35-205a-4ab0-9944-a2b73aa0aa56.jpeg', 'm:826e6bc7-7664-4c11-a455-559ceaa6c716.jpeg', 'm:617182ca-6dfc-4b00-a486-016cd174ba7c.jpeg', 'm:e7979555-0054-483f-a240-5887f465b650.jpeg', 'm:b024e8c2-04b5-4d24-8a49-e3b8bbd4f401.jpeg', 'm:47940381-9730-4af4-9a43-2829bac62fc3.jpeg', 'm:9f31aca8-beac-410c-aaa7-6a82239fd798.jpeg', 'm:1d5f4e0b-dae2-49f9-9b50-393704f874fa.jpeg', 'm:3b5f7661-d794-46b8-b537-e600b881dc47.jpeg'],
  },
  // Soha Panorama A2
  '796961132636426916': {
    capacity: 4, rating: 4.76, reviews: 63,
    about: {
      es: 'Precioso y minimalista apartamento en Soha Panorama, con piscina en la azotea, área social, gimnasio y parqueo privado para huéspedes. Hay servicio de entrega de restaurantes y minimercados, y fácil acceso a bares y restaurantes.',
      en: 'A lovely, minimalist apartment at Soha Panorama, with a rooftop pool, social area, gym and private guest parking. Restaurants and mini markets deliver here, with easy access to bars and restaurants.',
    },
    amenities: [...SOHA_BASE, 'BATHTUB', 'SOAP', 'SURVEILLANCE', 'FIRST_AID_KIT', 'DISHES_AND_SILVERWARE'],
    photos: ['m:690f7b49-cb58-4e8a-8e8f-537417c31308.jpeg', 'm:52328fd3-36ca-4530-94f3-44d2f88a222d.jpeg', 'm:2a8cb4f8-e1d1-4c5f-b23c-76122fd140ed.jpeg', 'm:6f8aa9a1-e514-45ef-8d7f-cd6c81ede5ce.jpeg', 'm:339bed0e-7052-429a-a9fc-89e1f3caad80.jpeg', 'm:eb9f8616-a27e-4ee4-a90d-d8c9f1273962.jpeg', 'm:81a4c662-95bf-4a29-af2e-2b0da5871839.jpeg', 'm:f9bf3a93-2df2-481c-a22c-531246baa473.jpeg', 'm:08686327-a44b-4aac-91fe-b9b1b3f021f9.jpeg', 'm:d78e75b0-5d01-4112-b68c-3be10babd2b4.jpeg', 'm:43b3975f-620c-4274-8e3d-8727a7f1a29b.jpeg', 'm:8d64ac20-4e0c-479b-9d5c-331b20a8c3e3.jpeg'],
  },
  // Soha Panorama A07
  '545498928051919866': {
    capacity: 4, rating: 4.84, reviews: 122,
    about: {
      es: `Moderno y elegante apartamento de dos habitaciones, totalmente amueblado. ${SOHA_ES}`,
      en: `Modern, elegant two-bedroom apartment, fully furnished. ${SOHA_EN}`,
    },
    amenities: [...SOHA_BASE, 'SOAP', 'BLANKETS', 'SAFE', 'SURVEILLANCE', ...KITCHEN_FULL.filter((a) => a !== 'BLENDER'), 'DINING_TABLE', 'ELEVATOR', 'CLEAN'],
    photos: ['m:0b690437-14ed-4a46-80bd-d82d134b8eae.jpeg', 'm:e40ab34d-f311-4a4f-9568-28c848581055.jpeg', 'm:bf23ae60-1648-4cd2-aa57-617ffdb2f729.jpeg', 'm:70b837bc-b151-4984-900f-97207cbcd69f.jpeg', 'm:d9083b24-881d-4a15-8b9f-f5390c4078c0.jpeg', 'm:9284bc74-271a-49c9-ba07-2740154152fe.jpeg', 'm:52145cab-314c-4b9c-aa73-c6fab557e1f1.jpeg', 'm:bf6e1880-103a-4372-b7f5-c3e2836f0783.jpeg', 'm:580f7be1-0c21-4ebb-883c-b6e4c19cd0e5.jpeg', 'm:b929cdd5-2a4a-4f91-9cc2-e6ab654ae541.jpeg', 'm:31124b1a-6737-44cb-b07b-6fcebe29f1cb.jpeg', 'm:7799c623-eb05-439c-b24e-6cc4e620e905.jpeg'],
  },
  // Soha Panorama A14
  '655753195260415817': {
    capacity: 4, rating: 4.76, reviews: 17,
    about: {
      es: 'Precioso y acogedor apartamento en torre, con piscina en la azotea, área social, gimnasio y parqueo privado para huéspedes. Hay servicio de entrega de restaurantes y minimercados, y fácil acceso a bares y restaurantes.',
      en: 'A lovely, cozy apartment in a tower with a rooftop pool, social area, gym and private guest parking. Restaurants and mini markets deliver here, with easy access to bars and restaurants.',
    },
    amenities: [...SOHA_BASE, 'BATHTUB', 'SOAP', 'PILLOW', 'SAFE', 'SURVEILLANCE', 'DISHES_AND_SILVERWARE', 'COFFEE_MAKER', 'ELEVATOR'],
    photos: ['h:3c0c446f-b653-45ce-b903-18a7f1a9b467.jpeg', 'm:d0dd952b-896a-4677-80b4-f2d21e84deb2.png', 'h:a44327ec-18d3-43cf-9221-1b05427616ef.jpeg', 'm:537467f2-a6ec-46fc-9e7e-8cdd1d1441a5.png', 'h:e1a97e20-8a8b-4240-bd2e-88133392ea40.jpeg', 'm:6f0296ca-0343-4c4f-a492-ec832158723e.png', 'm:0709b056-ae5d-4c0c-8083-c1cdd8bf03a0.png', 'm:75d2008c-f5c3-460a-b57e-672b9de685c7.png', 'm:977ac881-346a-497e-b39e-f955de29f0aa.png', 'm:406a247d-e96b-4efb-9df5-5370450d69cd.png', 'm:a0ee6eb5-54c3-4773-9b18-694b3a07a297.png', 'm:51134d54-7d91-4efb-aeab-e15e4e9ae628.jpeg'],
  },
  // Soha Panorama B1
  '1375539035192677827': {
    capacity: 2, rating: 4.71, reviews: 7,
    about: {
      es: 'Moderno y cómodo apartamento en el piso 1 de Soha Panorama, con todas las amenidades necesarias. La torre ofrece seguridad 24/7, ascensor, parqueo privado, gimnasio y una terraza con piscina en la azotea.',
      en: 'A modern, comfortable apartment on the 1st floor of Soha Panorama, with all the amenities you need. The tower has 24/7 security, elevator, private parking, gym and a rooftop terrace with pool.',
    },
    amenities: [...SOHA_BASE, 'SOAP', 'PILLOW', 'SAFE', 'SURVEILLANCE', 'FIRST_AID_KIT', 'REFRIGERATOR', 'MICROWAVE', 'DISHES_AND_SILVERWARE', 'OVEN', 'COFFEE_MAKER', 'TOASTER', 'BLENDER', 'ELEVATOR'],
    photos: ['m:cdebe8c0-4b97-4af9-a06c-f98c1bb93c62.jpeg', 'b:25de4ef3-1f28-4191-9840-bf7b37d5f9d7.jpeg', 'm:1ba78db5-4120-4a40-a856-d34663a5f9b0.jpeg', 'm:b9066b47-f0f2-4623-96e2-f4a9678357ac.jpeg', 'm:d4395563-5867-485b-92b7-ce3533e9bea7.jpeg', 'm:e022aba1-4feb-423e-a6eb-1f7c3fc4f713.jpeg', 'm:1df0fb46-afa7-4360-93cf-349f4a6a62d9.jpeg', 'm:abcd840c-30df-4002-9d60-b31583b40820.jpeg', 'm:c109d666-485e-4392-9676-3c7e8219bd54.jpeg', 'm:d96e5119-4af0-42cc-857f-6578749b8bc7.jpeg', 'b:b71554d6-4399-4522-a33f-a106b6126354.jpeg', 'b:eda11c5f-a631-46a2-b747-63d69a32429f.jpeg'],
  },
  // Soha Panorama C2
  '1688728441025361991': {
    capacity: 2, rating: 4.8, reviews: 5,
    about: {
      es: 'Moderno y acogedor apartamento totalmente equipado, con habitación amplia, sala luminosa, cocina completa, aire acondicionado y Smart TV. Su diseño minimalista crea un ambiente tranquilo, perfecto para descansar o trabajar.',
      en: 'A modern, cozy, fully equipped apartment with a spacious bedroom, bright living room, full kitchen, air conditioning and Smart TV. Its minimalist design creates a calm space to rest or work.',
    },
    amenities: ['WASHER', 'TV', 'SNOWFLAKE', 'SURVEILLANCE', 'WI_FI', 'COOKING_BASICS', 'MAPS_CAR_RENTAL', 'POOL'],
    photos: ['h:05699994-275c-4058-8fa2-2dc9f258f3c0.jpeg', 'h:5943e663-dc79-486b-a15b-24854acecfcb.jpeg', 'h:c16cd332-f899-4edc-ba63-bc81b3e79dcf.jpeg', 'h:decc945b-6043-4c41-a6d8-ca45d4ab1284.jpeg', 'h:63a2ae72-87c6-44d8-9fde-f2d277b13e6f.jpeg', 'h:aa879293-72f9-42e9-9934-9cfcba3aee9b.jpeg', 'h:a496cf5c-bc8e-4245-b691-3a1bde78774f.jpeg', 'h:9dd370bd-9295-415b-8e0f-2a55f8ab7f4e.jpeg'],
  },
  // Soha Panorama C13
  '786820800834863617': {
    capacity: 2, rating: 4.92, reviews: 37,
    about: {
      es: 'Alojamiento céntrico, cómodo y elegante en el piso 13 de Soha Panorama, completo y con las amenidades necesarias. La torre cuenta con seguridad 24/7, ascensor, parqueo privado, gimnasio, terraza y piscina en la azotea.',
      en: 'A central, comfortable and elegant stay on the 13th floor of Soha Panorama, complete with everything you need. The tower has 24/7 security, elevator, private parking, gym, terrace and rooftop pool.',
    },
    amenities: [...SOHA_BASE, 'SOAP', 'PILLOW', 'SAFE', 'SURVEILLANCE', 'FIRST_AID_KIT', 'REFRIGERATOR', 'MICROWAVE', 'DISHES_AND_SILVERWARE', 'OVEN', 'COFFEE_MAKER', 'TOASTER', 'BLENDER', 'ELEVATOR'],
    photos: ['m:42156cab-ce0e-4bbd-99c1-51125ed1f960.jpeg', 'm:b8f119c9-9502-4f3e-913d-74e12b8c9951.jpeg', 'm:2888fb26-347f-413f-9988-f67cc07edf57.jpeg', 'm:1088d22b-ccb5-425e-9cd6-0b0a358a8917.jpeg', 'm:878847ae-669a-46d1-82e7-80a7d8139347.jpeg', 'm:231fdd58-4c86-4570-bc7a-946805bd4fac.jpeg', 'm:066c716e-2f72-4436-9d71-1570effb0a93.jpeg', 'm:1eeb0d82-67ae-47e5-aa5b-dc46c01e8c92.jpeg', 'm:cf232d27-60cc-4b77-9924-14dde390c90b.jpeg', 'm:f29cae1b-4855-4241-ab4d-82e362c0db49.jpeg', 'm:6dd41018-f0df-4a29-8b6f-5723ac84a6c9.jpeg', 'm:a1ac46b6-bb3c-4302-98e2-96d21fe118a9.jpeg'],
  },
  // Soha Panorama D2
  '692030630299002134': {
    capacity: 2, rating: 4.73, reviews: 11,
    about: {
      es: 'Precioso apartamento en torre, con piscina en la azotea, área social, gimnasio y parqueo privado para huéspedes. Tiene freidora de aire, y hay servicio de entrega de restaurantes y minimercados.',
      en: 'A lovely apartment in a tower with a rooftop pool, social area, gym and private guest parking. It has an air fryer, and restaurants and mini markets deliver here.',
    },
    amenities: ['BATHTUB', 'HAIRDRYER', 'CLEANING_SUPPLIES', 'SHAMPOO', 'SOAP', 'HOT_WATER', 'WASHER', 'DRYER', 'TOILETRIES', 'HANGERS', 'BLANKETS', 'BLACKOUT_SHADES', 'IRON', 'SAFE', 'CABLE', 'TV', 'SPEAKERS', 'GYM', 'SNOWFLAKE', 'DETECTOR_SMOKE', 'DETECTOR_CO', 'FIRE_EXTINGUISHER', 'FIRST_AID_KIT', 'WI_FI', 'WORKSPACE', 'COOKING_BASICS', 'MICROWAVE', 'DISHES_AND_SILVERWARE', 'REFRIGERATOR', 'DISHWASHER', 'STOVE', 'OVEN', 'COFFEE_MAKER', 'TOASTER', 'BLENDER', 'DOOR', 'PATIO_BALCONY', 'MAPS_CAR_RENTAL', 'POOL', 'ELEVATOR', 'LUGGAGE_DROP', 'CALENDAR', 'KEY', 'BUZZER'],
    photos: ['h:30267f8f-3586-4c1a-b89d-67ea589ae63a.png', 'h:32f69fe2-baab-404c-943b-780fb8a4c88a.jpeg', 'h:9073f8ad-b216-495e-ae59-f57de713e49f.jpeg', 'h:635a0165-7d1a-4108-961e-3edff56d648e.jpeg', 'h:f273e837-35ca-4655-9dbb-fcbb1ed7ada4.jpeg', 'h:50bfdebd-a708-4fb5-a2d2-7a0413ac6735.jpeg', 'h:0dc45acf-7dfd-4ffc-acd6-26d72e052fc9.jpeg', 'h:3bb802eb-87d5-4c10-81fc-4d9eaa5c4018.jpeg', 'h:1df53428-847e-419b-a82a-b83bf02a33ad.jpeg', 'h:21d5d0b5-f5a2-4093-b8d9-1e3a93db0171.jpeg', 'h:ab42fce6-fe69-4cf1-a01a-85b35b45deb0.jpeg', 'm:b286d7f1-0487-4977-8980-222d90e378b2.jpeg'],
  },
  // TH Trinitaria A5
  '1351486858160113261': {
    capacity: 3, rating: 4.96, reviews: 26,
    about: {
      es: 'Condominio Art Deco a 2 minutos de Ágora Mall y del Monumento, con piscina infinita y salón de barbacoa en la azotea, gimnasio con vista a la ciudad y parqueo techado. Tiene wifi rápido, Smart TV, escritorio y cama premium; ideal para parejas, negocios y estadías largas.',
      en: 'An Art Deco condo 2 minutes from Ágora Mall and the Monument, with a rooftop infinity pool and BBQ lounge, a gym with city views and covered parking. It has fast Wi-Fi, a Smart TV, a work desk and a premium bed; ideal for couples, business and long stays.',
    },
    amenities: ['VIEW_CITY', 'HAIRDRYER', 'CLEANING_SUPPLIES', 'SHAMPOO', 'SOAP', 'HOT_WATER', 'WASHER', 'HANGERS', 'BLANKETS', 'PILLOW', 'BLACKOUT_SHADES', 'IRON', 'WARDROBE', 'TV', 'SPEAKERS', 'GYM', 'WINDOW_GUARD', 'SNOWFLAKE', 'SURVEILLANCE', 'FIRE_EXTINGUISHER', 'FIRST_AID_KIT', 'WI_FI', 'WORKSPACE', 'COOKING_BASICS', 'REFRIGERATOR', 'MICROWAVE', 'DISHES_AND_SILVERWARE', 'MINI_BAR', 'STOVE', 'OVEN', 'COFFEE_MAKER', 'BLENDER', 'DINING_TABLE', 'DOOR', 'PATIO_BALCONY', 'SUN_DECK', 'MAPS_CAR_RENTAL', 'POOL', 'ELEVATOR', 'CALENDAR', 'KEY', 'DOORMAN'],
    photos: ['h:62bddafd-86b2-4a93-bd9d-0b1247443208.jpeg', 'b:9bc7ac56-a398-43c7-a201-ff72688efe16.png', 'b:fc353aa3-b6fa-432a-aa7b-0b137edd4aa9.png', 'b:80f5944a-b46b-4960-9d00-b098abfd6324.png', 'b:20a8885c-a94c-4a64-ab84-4f29a796aa9b.png', 'b:6ab002db-be3f-433d-943a-ce499e17f7cd.png', 'b:65ce1c8a-da3d-4306-afe5-b1e7d3d21d8d.png', 'b:b0189f7c-0608-4950-9b61-5fac5f75f04b.png', 'b:38d6d1a3-251c-4f33-90c7-7d93eed3539f.jpeg', 'b:7d9b5309-1fdf-411d-9928-e78caae84298.png', 'b:3f4e4535-a023-47c5-8cf2-7bf332597286.png', 'b:5d4c6cee-0a7f-4684-9205-388a93d3f970.png'],
  },
  // Torre Rialto B4
  '660682595089721584': {
    capacity: 4, rating: 5, reviews: 9,
    about: {
      es: 'Precioso y acogedor apartamento en torre, con piscina en la azotea, área social, gimnasio y parqueo privado para huéspedes. Hay servicio de entrega de restaurantes y minimercados, y fácil acceso a bares y restaurantes.',
      en: 'A lovely, cozy apartment in a tower with a rooftop pool, social area, gym and private guest parking. Restaurants and mini markets deliver here, with easy access to bars and restaurants.',
    },
    amenities: [...SOHA_BASE, 'SOAP', 'PILLOW', 'SAFE', 'WARDROBE', 'SURVEILLANCE', 'MICROWAVE', 'STOVE', 'COFFEE_MAKER', 'BLENDER', 'ELEVATOR', 'CLEAN'],
    photos: ['m:b3b65663-a2d9-4b36-bfd1-305f00472c46.jpeg', 'm:f26cd7d0-6615-4b9d-a8f7-2df9c9a69e57.jpeg', 'm:66ad834f-be02-4740-b13f-d4b3ddcea5df.jpeg', 'm:ecaf3fd1-f721-4c78-b1af-f6e6ab097c20.jpeg', 'm:9dea3349-500a-4b00-8bf5-9dab123d4ad5.jpeg', 'm:fbf220e0-d76e-4f7f-984c-f31d18f2b601.jpeg', 'm:abab7691-3bbd-404b-bab5-bae208a44465.jpeg', 'm:a6653f97-8076-4d32-8e1a-2e6ad0560923.jpeg', 'm:d1a7ca22-339e-4a67-8e5d-4d3db4130e6a.jpeg', 'm:ee84d16a-d18a-4487-9bcf-49b463caaea3.jpeg', 'm:5ff09fbf-1dac-4ef8-81e3-49e26e91b0a5.jpeg', 'm:51c6df74-27b7-4265-bc72-80e7807b9fe8.jpeg'],
  },
  // Torre Rialto C13
  '1064398121899183759': {
    capacity: 2, rating: 4.65, reviews: 17,
    about: {
      es: `Alojamiento tranquilo y céntrico en el piso 13 de Rialto Residences, totalmente amueblado. ${SOHA_ES}`,
      en: `A quiet, central stay on the 13th floor of Rialto Residences, fully furnished. ${SOHA_EN}`,
    },
    amenities: [...SOHA_BASE, 'REFRIGERATOR', 'DISHES_AND_SILVERWARE', 'PATIO_BALCONY'],
    photos: ['m:d1945323-c7bb-4ff0-8631-4ddeea7ba167.jpeg', 'h:876dde4e-8173-4e70-977b-d6ee2c3f380d.jpeg', 'm:fd96b8f1-84bc-4ce0-8615-f8746dfa3694.jpeg', 'm:53ba44aa-1c3a-4046-8da0-d4d74b4b7560.jpeg', 'm:59d68382-7bf4-4f5b-8ce0-a62e162775ed.jpeg', 'm:996c3947-facc-43c1-ae14-02e8c0435871.jpeg', 'm:10e6e509-dbcf-43fd-baf6-4debaf172d61.jpeg', 'm:d5aa82cd-0dab-4b85-9ac9-99e5820dfd45.jpeg', 'm:60de9db3-4337-44fb-905e-721bf32beafe.jpeg', 'm:18f8689f-bb3f-4ae3-ab40-45667d41fc06.jpeg', 'm:d2c88d9b-60a8-4a76-a066-3128df6462a1.jpeg', 'm:f4f59604-8dc9-47aa-a395-add6d84cf7c3.jpeg'],
  },
  // Torre Barletta A10
  '1131828491006453848': {
    capacity: 4, rating: 4.69, reviews: 32,
    about: {
      es: `Moderno y elegante apartamento de dos habitaciones en el piso 10, totalmente amueblado. ${SOHA_ES}`,
      en: `Modern, elegant two-bedroom apartment on the 10th floor, fully furnished. ${SOHA_EN}`,
    },
    amenities: ['HAIRDRYER', 'SHAMPOO', 'SOAP', 'HOT_WATER', 'WASHER', 'DRYER', 'TOILETRIES', 'HANGERS', 'IRON', 'WARDROBE', 'TV', 'GYM', 'SNOWFLAKE', 'SURVEILLANCE', 'DETECTOR_SMOKE', 'DETECTOR_CO', 'FIRE_EXTINGUISHER', 'WI_FI', 'WORKSPACE', 'COOKING_BASICS', 'REFRIGERATOR', 'MICROWAVE', 'DISHES_AND_SILVERWARE', 'STOVE', 'COFFEE_MAKER', 'TOASTER', 'BLENDER', 'PATIO_BALCONY', 'MAPS_CAR_RENTAL', 'LUGGAGE_DROP', 'CALENDAR', 'KEY', 'DOORMAN'],
    photos: ['h:8d226678-355c-4d36-ab2f-6e3b9dade4e7.jpeg', 'h:717b57ea-b663-4914-8780-77f3492fe05d.jpeg', 'm:63fc91c5-1c5b-43a5-a62e-fc7b33992874.jpeg', 'm:0977cc77-d2f6-4b20-9d86-830fba0dc0ed.jpeg', 'm:c0ad25fd-57c0-4317-aad7-38c7cddb7de8.jpeg', 'm:5cf3b3f8-4b61-4d51-ba4c-c8e452ccef0c.jpeg', 'm:98904b22-4cc7-4be1-8543-caa0f5cb5caa.jpeg', 'm:2156d13a-80c2-4d9a-976e-ffcdf021f271.jpeg', 'm:97ddf2a0-21cd-43f1-9822-dd6c956b9b23.jpeg', 'm:8f96a537-538f-4780-bcdf-5a77dede57a6.jpeg', 'm:70cfbb63-b684-4180-aff8-7ff4f362613e.jpeg', 'm:5068cb7b-f481-4807-b6ec-84e899b95e00.jpeg'],
  },
  // 8 Brothers Tower A5
  '1769816300096020740': {
    capacity: 6, reviews: 2, rating: 5,
    about: { es: 'Este elegante alojamiento es ideal para viajes en grupo.', en: 'This elegant place is ideal for group trips.' },
    amenities: ['SHAMPOO', 'HOT_WATER', 'WASHER', 'DRYER', 'PILLOW', 'TV', 'GYM', 'SNOWFLAKE', 'SURVEILLANCE', 'FIRE_EXTINGUISHER', 'WI_FI', 'COOKING_BASICS', 'MAPS_CAR_RENTAL', 'POOL'],
    photos: ['h:3e6249b9-877c-4d60-abd8-569fb77bb527.jpeg', 'h:af1812a7-a918-4617-a7e8-99007a615966.jpeg', 'h:0200ad02-a3bf-4987-9233-f0aa9ab3569f.jpeg', 'h:518d297c-b689-435e-be34-1b5baa2e380b.jpeg', 'h:0f97e59c-6342-42dd-ad73-c1baad2ae5ae.jpeg', 'h:14801d7f-129e-404e-8df4-ac5bec0a20d5.jpeg', 'h:9e5a53f6-46f8-45d2-9742-5678ab2fe930.jpeg', 'h:e071f86a-3ebe-4138-be0b-09594c7dce00.jpeg', 'h:935bba65-3017-4ed2-bd98-f18fbbd6b524.jpeg', 'h:11f2ff64-6362-48f2-ab3c-90b2ca8cbe00.jpeg', 'h:cfa104cd-fba5-46e9-852f-3fb335e7df5f.jpeg', 'h:4cb3ecee-0343-41fe-a513-738c7e4da4a0.jpeg'],
  },
  // 8 Brothers Tower A6 (la descripción del anuncio no coincide con el apartamento; no se usa)
  '1766902402599087141': {
    capacity: 6, rating: 5, reviews: 1,
    amenities: ['SHAMPOO', 'HOT_WATER', 'WASHER', 'WARDROBE', 'TV', 'SNOWFLAKE', 'SURVEILLANCE', 'WI_FI', 'COOKING_BASICS', 'COFFEE_MAKER', 'MAPS_CAR_RENTAL', 'POOL', 'ELEVATOR'],
    photos: ['h:cad40371-ff86-4af3-bccc-3a5df8cd9dbe.jpeg', 'h:db79a8b4-cd98-4f71-8ab3-6d9613a67e2c.jpeg', 'h:3964ba18-d7fe-4bca-a469-c594afc90a4e.jpeg', 'h:1ca0055d-17e6-4893-aaa9-4a0efa58e8a8.jpeg', 'h:d1665085-905c-4e7d-a081-a198158c2f02.jpeg', 'h:f29a1d7d-3ac7-43f6-a771-2cf9691d4216.jpeg', 'h:57215877-5fa7-42ae-93c3-aea05865a520.jpeg', 'h:eebee0d7-3d48-4be6-990c-318a108bc2f5.jpeg', 'h:03b79fbe-3fd0-4cec-81cb-cabf2f4b30ca.jpeg', 'h:f51e52b3-b4b4-4046-90af-2806521d4244.jpeg', 'h:d84639bc-90d8-423c-8669-c43cddd2c759.jpeg', 'h:9ead06c3-c3b0-46a0-8120-d2d2f3cd8a29.jpeg'],
  },
  // 8 Brothers Tower A8
  '1766035551796424984': {
    capacity: 6, rating: 5, reviews: 1,
    about: {
      es: 'Amplio apartamento de 3 habitaciones, ideal para familias, grupos de amigos o viajes de trabajo. Un espacio acogedor y funcional para relajarte y sentirte como en casa.',
      en: 'A spacious three-bedroom apartment, ideal for families, groups of friends or work trips. A cozy, practical space to relax and feel at home.',
    },
    amenities: ['WASHER', 'DRYER', 'TV', 'GYM', 'SNOWFLAKE', 'LOCK_ON_DOOR', 'SURVEILLANCE', 'FIRE_EXTINGUISHER', 'WI_FI', 'COOKING_BASICS', 'MAPS_CAR_RENTAL', 'POOL'],
    photos: ['h:887948f2-c8ac-4e46-8e2a-19c4131c4496.jpeg', 'h:c7a0ea72-7497-4f6e-b1ee-eba25742af96.jpeg', 'h:1e713482-d5f0-4eb0-9964-2cc3e5367bd9.jpeg', 'h:ab27613e-762a-4b7a-ab18-b4609efab393.jpeg', 'h:1cca5db8-1d70-429e-be08-ea2045293a7f.jpeg', 'h:a81081dd-0894-4d75-8568-ffa6ce99bad2.jpeg', 'h:74cebaf1-0717-47d1-81f8-c322df9bcf2f.jpeg', 'h:eed7be8e-6671-4dc1-95f8-2c4217d2bad2.jpeg', 'h:ff532c7a-7145-4f45-8205-53546c15430b.jpeg', 'h:94aa64eb-cf57-4ac5-990f-6fa24d03cfd4.jpeg', 'h:dad35eb5-d4aa-4f7a-b5c9-82b879e19813.jpeg', 'h:d44a0113-e812-4c10-b847-bf165f12f11b.jpeg'],
  },
  // 8 Brothers Tower B9
  '1674114200848615968': {
    capacity: 4, rating: 4.67, reviews: 3,
    about: {
      es: 'Elegante apartamento en el piso 9 de una torre contemporánea, a pocos minutos del aeropuerto de Santiago. Tiene 2 habitaciones y un amplio balcón con vista panorámica; la torre ofrece piscina. Ideal para viajes de negocios o de placer.',
      en: 'An elegant apartment on the 9th floor of a contemporary tower, a few minutes from Santiago airport. It has 2 bedrooms and a large balcony with panoramic views; the tower has a pool. Ideal for business or leisure.',
    },
    amenities: ['HAIRDRYER', 'HOT_WATER', 'SOAP', 'WASHER', 'DRYER', 'HANGERS', 'BLANKETS', 'PILLOW', 'IRON', 'SAFE', 'WARDROBE', 'TV', 'GYM', 'SNOWFLAKE', 'FIRE_EXTINGUISHER', 'WI_FI', 'COOKING_BASICS', ...KITCHEN_FULL.filter((a) => a !== 'DISHES_AND_SILVERWARE'), 'MAPS_CAR_RENTAL', 'POOL', 'ELEVATOR', 'DOORMAN', 'CALENDAR'],
    photos: ['h:e479d82b-52e4-416e-8818-dcbc6da4bee1.jpeg', 'h:8e8f56a6-6b63-4b5b-8ff0-d56e6a302923.jpeg', 'h:079a777b-b9ba-4ca2-b291-346cd48c44f0.jpeg', 'h:b4f87cef-f462-4b23-9e11-f27f5eecaa46.jpeg', 'h:f2ad3569-9399-474a-8365-81acb4038568.jpeg', 'h:8fe6bbe6-1f2d-4858-a2d7-cf06b42002af.jpeg', 'h:75554629-b056-49e4-a11e-df3000d960ac.jpeg', 'h:fbc012eb-d00d-47a7-aaec-58066c31e398.jpeg', 'h:c5436c99-6d5b-4a04-97d3-7799ec6769a6.jpeg', 'h:ae8213ee-ca7e-4d07-b723-3b8983071fa6.jpeg', 'h:a28029f9-2933-4289-8d27-7355a9355d0e.jpeg', 'h:9d622f71-3c5f-49fa-9b55-95397cb86d92.jpeg'],
  },
  // 8 Brothers Tower C3
  '1746506475083547797': {
    capacity: 2,
    about: {
      es: 'Moderno apartamento de 1 habitación a solo 4 minutos del aeropuerto, ideal para viajes de negocios o descanso. Tiene cocina equipada, wifi y aire acondicionado; la torre ofrece piscina, gimnasio, área social y seguridad 24/7. A 2 minutos del restaurante Mr. Grilled y a 15 del Monumento.',
      en: 'A modern one-bedroom apartment just 4 minutes from the airport, ideal for business or a getaway. It has an equipped kitchen, Wi-Fi and air conditioning; the tower has a pool, gym, social area and 24/7 security. 2 minutes from Mr. Grilled restaurant and 15 from the Monument.',
    },
    amenities: ['HAIRDRYER', 'SHAMPOO', 'SOAP', 'HOT_WATER', 'WASHER', 'HANGERS', 'BLANKETS', 'PILLOW', 'IRON', 'WARDROBE', 'TV', 'GYM', 'SNOWFLAKE', 'SURVEILLANCE', 'WI_FI', 'COOKING_BASICS', 'REFRIGERATOR', 'MICROWAVE', 'DISHES_AND_SILVERWARE', 'COFFEE_MAKER', 'TOASTER', 'MAPS_CAR_RENTAL', 'POOL', 'ELEVATOR', 'CALENDAR'],
    photos: ['h:4362a6c7-7702-48ff-9c8b-3d266d1d6acd.jpeg', 'h:37221163-b345-4701-8108-69f7d7a46d40.jpeg', 'h:3bac63c2-19c8-4c21-b91e-6c371432611d.jpeg', 'h:06cd0301-6a2d-422c-9d2c-a5febff3ec80.jpeg', 'h:36476c31-6917-4389-8ed3-c186b919a09f.jpeg', 'h:5cda61d7-3b01-4e3c-a589-eed306e7680a.jpeg', 'h:fda6d8a6-deb7-4c3e-807f-d6ba76bb976e.jpeg', 'h:294ffb9f-2dc4-4e02-a6f3-b26b33eea1ad.jpeg', 'h:e1de7bb4-d110-4996-bfe9-5c0288aa8337.jpeg', 'h:66b18379-bee6-469a-8b0f-526d8eb5a281.jpeg', 'h:4161e461-32e4-4a65-a38a-5dd29f29d82a.jpeg', 'h:78b71d88-98da-4faf-b569-38e5044db806.jpeg'],
  },
  // 8 Brothers Tower C8
  '1732107288892967637': {
    capacity: 2, rating: 5, reviews: 1,
    about: {
      es: 'Acogedor y moderno apartamento de 1 habitación. El residencial ofrece piscina, área de BBQ y espacio de juegos. Está a 4 minutos del Aeropuerto Internacional del Cibao, con una rentadora de vehículos al lado y el restaurante Mr. Grilled a 2 minutos caminando.',
      en: 'A cozy, modern one-bedroom apartment. The residence has a pool, BBQ area and play area. It is 4 minutes from Cibao International Airport, with a car rental next door and Mr. Grilled restaurant a 2-minute walk away.',
    },
    amenities: ['HAIRDRYER', 'SHAMPOO', 'HOT_WATER', 'WASHER', 'HANGERS', 'PILLOW', 'WARDROBE', 'TV', 'GYM', 'SNOWFLAKE', 'SURVEILLANCE', 'WI_FI', 'COOKING_BASICS', 'REFRIGERATOR', 'MICROWAVE', 'DISHES_AND_SILVERWARE', 'OVEN', 'COFFEE_MAKER', 'TOASTER', 'BLENDER', 'MAPS_CAR_RENTAL', 'POOL', 'ELEVATOR', 'DOORMAN'],
    photos: ['h:e003bf90-e431-4667-97e3-892e94797887.jpeg', 'h:d0c98a76-77e0-4bb2-89db-b7e0fe5310fa.jpeg', 'h:e9798c03-1e96-49b1-97b1-694622c20317.jpeg', 'h:b0bcdc78-bcaa-430f-836d-691b63cceb9a.jpeg', 'h:f8a91fe5-fa7a-4ac0-8df4-c3c3484ac80e.jpeg', 'h:afcab8e2-391b-41d6-b264-63c733f08025.jpeg', 'h:4260f453-bdff-4467-90bd-14ada01c1fa6.jpeg', 'h:ecc5a4d9-6de8-4328-89c0-9610059ee23b.jpeg', 'h:37a47698-8138-46c3-87f9-4e26ad4676fc.jpeg', 'h:16729b1d-66ea-4f07-9b64-3d48d4452ef4.jpeg', 'h:08e4b78d-4599-403c-a621-c26cae4cb5cb.jpeg', 'h:c8d953d6-1f2b-4c6f-a5d6-ecc18de7e05b.jpeg'],
  },
  // 8 Brothers Tower D3
  '1775606766850390270': {
    capacity: 2, rating: 5, reviews: 3,
    about: {
      es: 'Elegante apartamento de 1 habitación y 1 baño, de 42 m², con cocina abierta y sala de estar modernas, balcón privado y acabados contemporáneos.',
      en: 'A stylish one-bedroom, one-bathroom apartment of 42 m², with a modern open-plan kitchen and living area, private balcony and contemporary finishes.',
    },
    amenities: ['WASHER', 'TV', 'GYM', 'SNOWFLAKE', 'DETECTOR_SMOKE', 'WI_FI', 'COOKING_BASICS', 'MAPS_CAR_RENTAL', 'POOL', 'KEY', 'LOCK_ON_DOOR'],
    photos: ['h:b7a02ac4-5467-43c1-81b8-336cc0a70960.jpeg', 'h:026a1252-6ea3-4d02-8579-be082fa75eb0.jpeg', 'h:4281c264-f0ae-4b02-aeec-3712025eed89.jpeg', 'h:a5ad5623-4e28-4c19-94ce-5bcb3a85228b.jpeg', 'h:9d014eb4-3f56-43e9-86dd-ec8bfe6f6421.jpeg', 'h:f99ff061-d4df-447d-bfc1-e1891f8fe296.jpeg', 'h:2d55142a-7270-427c-953c-1101332e9283.jpeg', 'h:6932b8f1-fda9-4155-a4e4-e60f74d81027.jpeg', 'h:9f2b1659-7ef2-4d8b-af32-6648b5a36742.jpeg', 'h:36723d5c-cadd-44e7-b8a7-fdc0d70e0068.jpeg', 'h:16d29a5f-e54e-41d0-97b3-270a9ea10f95.jpeg', 'h:8e632f12-9027-4384-83cc-f94b6d1e5178.jpeg'],
  },
  // 8 Brothers Tower D7
  '1752254060918370410': {
    capacity: 3,
    about: {
      es: 'Hermoso apartamento de 1 habitación en el piso 7, justo en la calle del aeropuerto, con una vista espectacular y espacios acogedores. Perfecto para parejas, viajeros de negocios o quienes quieren una ubicación práctica y segura en Santiago.',
      en: 'A beautiful one-bedroom apartment on the 7th floor, right on the airport road, with a spectacular view and cozy spaces. Perfect for couples, business travelers or anyone who wants a practical, safe location in Santiago.',
    },
    amenities: ['TV', 'GYM', 'SNOWFLAKE', 'SURVEILLANCE', 'WI_FI', 'COOKING_BASICS', 'MAPS_CAR_RENTAL', 'POOL', 'JACUZZI'],
    photos: ['h:95178e2d-e7d4-482c-954a-938162826ee1.jpeg', 'h:633b940c-d02d-4913-a1e9-c68c61e619aa.jpeg', 'h:c675ee0e-5919-4098-8c48-1ba1433ec78c.jpeg', 'h:0bb46e5a-217d-4e64-a237-73229e3658c8.jpeg', 'h:cef1d8ef-5df7-471d-b237-79a0c5277218.jpeg', 'h:4d38e03f-5030-4659-9199-76cbb7e366fa.jpeg', 'h:3e37257c-2dc6-47c0-9258-0b3e67602835.jpeg', 'h:a6401705-e7d8-4728-bc7f-be3dce78061a.jpeg', 'h:cfcf3c65-140d-47ea-81ea-b0f205217414.jpeg', 'h:7fd8572f-f03f-4da1-9a7f-9ddf6bbee676.jpeg', 'h:049cf218-e102-40c1-9e85-168b58fd65dd.jpeg', 'h:44aa0e9e-984f-4f0a-992e-477e8691658b.jpeg'],
  },
  // 8 Brothers Tower E8
  '1719601019298342905': {
    capacity: 6, rating: 5, reviews: 3,
    about: {
      es: 'Moderno apartamento de 3 habitaciones a 5 minutos del Aeropuerto Internacional del Cibao, con vista espectacular y espacios amplios; ideal para familias, grupos o viajes de negocios. Tiene cocina equipada, wifi y aire acondicionado, y acceso a piscina, gimnasio, área de juegos, parqueo y seguridad 24/7.',
      en: 'A modern three-bedroom apartment 5 minutes from Cibao International Airport, with a spectacular view and spacious rooms; ideal for families, groups or business trips. It has an equipped kitchen, Wi-Fi and air conditioning, plus access to a pool, gym, play area, parking and 24/7 security.',
    },
    amenities: ['HAIRDRYER', 'HOT_WATER', 'WASHER', 'DRYER', 'HANGERS', 'BLANKETS', 'PILLOW', 'BLACKOUT_SHADES', 'SAFE', 'WARDROBE', 'TV', 'GYM', 'PLAY_SLIDE', 'SNOWFLAKE', 'SURVEILLANCE', 'FIRE_EXTINGUISHER', 'WI_FI', 'COOKING_BASICS', 'REFRIGERATOR', 'MICROWAVE', 'STOVE', 'OVEN', 'COFFEE_MAKER', 'TOASTER', 'BLENDER', 'MAPS_CAR_RENTAL', 'POOL', 'ELEVATOR', 'DOORMAN'],
    photos: ['h:e7d3c049-a730-411f-aaf3-4c96747d884a.jpeg', 'h:2ed1fb6e-33c0-42a7-84c3-c8e81c11681b.jpeg', 'h:6612376c-ba3b-49a7-9b4c-8a208459907c.jpeg', 'h:5334034f-fe4c-4672-8bf2-6f91ae334791.jpeg', 'h:7843b94f-f6b9-4b03-b1f4-ee5a05c2c427.jpeg', 'h:0f04d2ce-38f3-460c-9ab4-75d9a1e205f6.jpeg', 'h:365cbb1b-1890-4159-9efa-a955e5072c16.jpeg', 'h:02eeee58-cf46-462c-b768-fef9d7800898.jpeg', 'h:cf5fc377-d12d-4666-b08d-303b27234f43.jpeg', 'h:7046ba36-6f07-43c4-b8e2-32296f419051.jpeg', 'h:77dae0bf-0ea5-429d-9c09-fb58ef54dd63.jpeg', 'h:1e0e6dec-405b-4280-bdf4-e2d451b8d562.jpeg'],
  },
  // Villas Sixteen Suite Especial 01
  '792636543021249639': {
    capacity: 2,
    about: { es: `${V16_ES} La suite está señalizada como "Especial 01".`, en: `${V16_EN} The suite is marked "Especial 01".` },
    amenities: [...VILLAS16, 'DETECTOR_SMOKE', 'DETECTOR_CO'],
    photos: ['m:f548f972-5fc7-4bc6-bc22-ef500ede729c.jpeg', 'm:84a216fb-269f-413d-a3d6-2f32e7a58db7.jpeg', 'm:c9c8d286-e3f4-4b32-bb7f-b4a347f42764.jpeg', 'm:3d6dfe6c-e0c9-463d-bd30-18bca2e26fa8.jpeg', 'm:8037cbbc-90f5-401b-b6d1-9f315f52cb7d.jpeg', 'm:a16d7861-e163-439e-a3f6-166d7468d2fe.jpeg', 'm:426a9e58-f530-46ce-82bd-4b52111bd3a2.jpeg', 'm:e00e7973-7698-463e-8831-d239b0412400.jpeg', 'm:34d0787d-3550-4b42-a43f-69d858218deb.jpeg', 'm:3d347427-63c6-4214-bcd9-baf749c71698.jpeg', 'm:9ce27b00-a659-425c-8978-00844914d9fa.jpeg', 'm:45e92aaf-8ca0-45aa-8309-4b41459cb081.jpeg'],
  },
  // Villas Sixteen Suite Especial 02
  '1015810667406770695': {
    capacity: 2, rating: 3, reviews: 1,
    about: {
      es: 'Una estancia única y tranquila en un lugar elegante, preparado con las amenidades necesarias para que te sientas como en casa. Cuenta con menú de comidas y bebidas nacionales e internacionales.',
      en: 'A unique, quiet stay in an elegant place, prepared with everything you need to feel at home. There is a menu of local and international food and drinks.',
    },
    amenities: ['SHAMPOO', 'SOAP', 'HOT_WATER', 'TOILETRIES', 'BLANKETS', 'BLACKOUT_SHADES', 'SAFE', 'TV', 'SNOWFLAKE', 'DETECTOR_SMOKE', 'DETECTOR_CO', 'WI_FI', 'DINING_TABLE', 'MAPS_CAR_RENTAL', 'LUGGAGE_DROP', 'BREAKFAST', 'KEY', 'DOORMAN', 'CLEAN'],
    photos: ['m:4759abbf-9bee-454f-a8dd-3074f693e240.jpeg', 'm:417f3275-22bc-4452-836f-4a1daa73b795.jpeg', 'm:f378b317-24b6-4f3d-a6f6-8c9fe1d8ad15.jpeg', 'm:b0fb3ad7-1b62-4618-97c8-d308225f9533.jpeg', 'm:f79c6b45-c0d7-4dca-97e9-e1288dab8774.jpeg', 'm:14ba8601-b0ae-4833-9684-68e3d0ead400.jpeg', 'm:6fe2255e-6dbd-4c98-8902-3e25abdf1af3.jpeg', 'm:844427e8-5c24-485c-89c6-37f7a97c3568.jpeg', 'm:28b24f81-3f65-45ca-af89-405fcb2bd199.jpeg', 'm:58f56552-066d-4fa5-9cae-be000f7fc943.jpeg', 'm:1fdcfb7c-1947-40f7-a401-9c30cbb4cea8.jpeg', 'm:df2765a3-032d-4da4-b9c8-985313557973.jpeg'],
  },
  // Villas Sixteen Suite Superior 03
  '1086948751039018652': {
    capacity: 2, rating: 5, reviews: 1,
    about: { es: `${V16_ES} La entrada está identificada como "Superior 03".`, en: `${V16_EN} The entrance is marked "Superior 03".` },
    amenities: [...VILLAS16, 'DETECTOR_SMOKE', 'DETECTOR_CO'],
    photos: ['m:95d9ca05-efff-4021-90b9-7a8dce4263a2.jpeg', 'm:3cdb4ddf-01b8-496e-a56f-d05b856de8e4.jpeg', 'm:4a625298-7001-46ea-88ea-b2cde1707244.jpeg', 'm:9f461811-8fc5-4eba-9440-0f4a26512f98.jpeg', 'm:fa630490-6d2e-4b37-8e4e-091fb393d9dd.jpeg', 'm:6b045afd-aab1-4028-8adf-4dc5a9af02f1.jpeg', 'm:86c2b52d-6cd8-4d2a-94f7-71df95834fe7.jpeg', 'm:e33a2053-8ec5-4b14-8929-e810e8db2a93.jpeg', 'm:7e64c853-719c-44e5-bdb1-43909f04ae7f.jpeg', 'm:74d89c1c-212a-464f-bd72-1672011e577a.jpeg', 'm:9a195dac-296b-4b96-868a-639841ea2ca2.jpeg', 'm:c2abf069-6bad-4a2a-9c6e-3dd2664c9203.jpeg'],
  },
  // Villas Sixteen Suite Superior 04
  '1087594010023957905': {
    capacity: 2, rating: 4, reviews: 2,
    about: { es: `${V16_ES} La entrada está identificada como "4 Suite Superior".`, en: `${V16_EN} The entrance is marked "4 Suite Superior".` },
    amenities: [...VILLAS16, 'DETECTOR_SMOKE', 'DETECTOR_CO'],
    photos: ['m:92b52e80-f9a2-4129-8ab4-cc6e4a69398d.jpeg', 'm:2a16071e-ce06-4977-b7ef-0d41d1b8b66e.jpeg', 'm:94e7e983-0558-42a0-afde-749dcd1f2af5.jpeg', 'm:f34129b1-c784-442f-b625-fdb6b9a71bcd.jpeg', 'm:1fca8e8a-5f6e-4e16-ba4f-b3fca31fd5ba.jpeg', 'm:6b03e68e-fec8-4a39-b64d-2d6108b4f6e3.jpeg', 'm:6f7816c1-28db-47a3-8713-e9db81b6959a.jpeg', 'm:106803c9-8c25-4346-a3c7-c6301605e254.jpeg', 'm:32b992e3-8125-454f-8697-a9c560ecc25d.jpeg', 'm:c976f678-d718-45ce-accb-511663e136bc.jpeg', 'm:ffd039a8-118a-4f3b-9dde-f7f941c8ee99.jpeg', 'm:aaa3200f-8c78-46c0-8fc9-a9bcf1e19ba9.jpeg'],
  },
  // Villa Premium Plus 09
  '1087604413890329548': {
    capacity: 2, rating: 4.57, reviews: 7,
    about: { es: V16_ES, en: V16_EN },
    amenities: [...VILLAS16, 'DINING_TABLE', 'DOOR', 'JACUZZI'],
    photos: ['m:a78d8641-4444-42f3-a256-787712388467.jpeg', 'm:41ee582c-712f-45db-9171-bb2e875510f7.jpeg', 'm:8110c219-d348-47ed-acda-63b1e2b52fb8.jpeg', 'm:aba3192b-0283-4c2d-930e-510940715957.jpeg', 'm:7233ea89-9fe9-475d-906f-ca7ada1efb18.jpeg', 'm:e5efa230-68dd-4f3d-a2fe-24dbdb76ce8a.jpeg', 'm:d36d3b06-17eb-41f0-8923-dd5dad7869c0.jpeg', 'm:b7d8423c-c963-4978-a381-7dbe9b653077.jpeg', 'm:ac7aad92-fc0d-42a5-9a75-45349362d7ee.jpeg', 'm:af4a1bb4-d70c-4f40-8246-84f8c86a43e5.jpeg', 'm:cb9a9ed7-ae36-480c-9920-15cdf6223238.jpeg', 'm:ea2c3ba8-fb4d-42a5-b954-33130fe7ff96.jpeg'],
  },
  // Villa Premium Plus 10
  '1087640454124344686': {
    capacity: 2, rating: 4.94, reviews: 16,
    about: { es: V16_ES, en: V16_EN },
    amenities: [...VILLAS16, 'DINING_TABLE', 'DOOR', 'POOL'],
    photos: ['m:239be998-12e3-4178-b002-835b9de1addf.jpeg', 'm:0ec2544e-2b24-40db-9de2-8ff3290a3b1e.jpeg', 'm:bc6735a2-758a-444c-9e19-43687d869ee3.jpeg', 'm:2e1c4ea4-6530-4a5f-9b18-85f4fef734f7.jpeg', 'm:d20c7189-1990-4ba0-94f4-9a1106afc145.jpeg', 'm:ac8b438e-64f4-4ecd-8d6a-86cf069a3167.jpeg', 'm:1b64785f-097e-4681-84f7-e8254ad2189d.jpeg', 'm:13242ade-7288-47d8-8fea-7f3ca28f84c7.jpeg', 'm:fd97dfeb-d15c-40f2-8848-f020c56385a6.jpeg', 'm:78c57fb7-ba46-4345-ba66-e38945859707.jpeg', 'm:729be660-37d7-42d4-bce5-ce0d7c80fc0b.jpeg', 'm:99e19f9a-885b-4454-b6e8-c570b4bb45c6.jpeg'],
  },
  // Villa Santorini
  '1429711843610828548': {
    capacity: 10,
    about: {
      es: 'Villa inspirada en la arquitectura de Santorini, frente al mar Caribe, en la zona de Punta Minitas, Casa de Campo. Diseño blanco minimalista, arcos mediterráneos y detalles en azul, con vistas panorámicas al mar.',
      en: 'A villa inspired by Santorini architecture, facing the Caribbean Sea in the Punta Minitas area of Casa de Campo. Minimalist white design, Mediterranean arches and blue details, with panoramic sea views.',
    },
    amenities: ['BATHTUB', 'HAIRDRYER', 'IRON', 'TV', 'SNOWFLAKE', 'FAN_CEILING', 'WI_FI', 'WORKSPACE', 'COOKING_BASICS', 'REFRIGERATOR', 'DISHES_AND_SILVERWARE', 'OVEN', 'BEACH', 'PATIO_BALCONY', 'SUN_DECK', 'MAPS_CAR_RENTAL', 'POOL'],
    photos: ['m:1e4306bc-5f65-4f85-bf42-8896179c7d00.jpeg', 'm:68e24a1a-d4e3-4a03-a84e-d061665b0903.jpeg', 'm:78c24a27-a5f4-46a5-bf21-bf70714d0310.jpeg', 'm:790717d8-9d89-4d8b-9f05-a9f2658bca77.jpeg', 'm:a25993a9-a8af-4bf9-9bdc-e087e2963820.jpeg', 'm:d99b8396-2e20-430f-8733-5189a8175b11.jpeg', 'm:e97b6a27-99e6-4e5d-8bf2-439e0a858554.jpeg', 'm:e14f6641-59d6-4413-8d06-802fd8a65678.jpeg', 'm:2d953f5f-663e-43d8-8f15-128e2caf74a8.jpeg', 'm:3ee484ec-206e-4ee6-a0d9-4a1ee12bd5a7.jpeg', 'm:58524a50-9a2a-4a90-b372-53638cb62b0a.jpeg', 'm:9a079c61-4594-4098-8f3a-6c3687e1781b.jpeg'],
  },
};

function toBase64(text: string): string {
  if (typeof btoa === 'function') return btoa(text);
  return Buffer.from(text).toString('base64');
}

/** Full Airbnb photo address for a stored photo, at the requested width. */
export function listingPhoto(airbnbId: string, token: string, width = 960): string {
  const [kind, file] = [token.slice(0, 1), token.slice(2)];
  const folder =
    kind === 'm'
      ? `miso/Hosting-${airbnbId}`
      : kind === 'h'
        ? `hosting/Hosting-${airbnbId}`
        : `hosting/Hosting-${toBase64(`StaySupplyListing:${airbnbId}`)}`;
  return `https://a0.muscache.com/im/pictures/${folder}/original/${file}?im_w=${width}`;
}

/** srcset for an Airbnb photo, so phones download a smaller file. */
export function listingSrcSet(airbnbId: string, token: string): string {
  return [480, 720, 1200].map((w) => `${listingPhoto(airbnbId, token, w)} ${w}w`).join(', ');
}
