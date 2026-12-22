/**
 * Amenidades de los apartamentos, tal como aparecen en cada anuncio de Airbnb.
 * Los códigos son los de Airbnb; aquí solo se les da un nombre en español e inglés
 * y un grupo para mostrarlos ordenados en la página de cada apartamento.
 */
import type { Bilingual } from './properties';

export type AmenityGroup = 'essentials' | 'kitchen' | 'building' | 'services' | 'safety';

export const amenityGroups: { id: AmenityGroup; label: Bilingual }[] = [
  { id: 'essentials', label: { es: 'Esenciales', en: 'Essentials' } },
  { id: 'kitchen', label: { es: 'Cocina y lavandería', en: 'Kitchen & laundry' } },
  { id: 'building', label: { es: 'Edificio y exteriores', en: 'Building & outdoors' } },
  { id: 'services', label: { es: 'Servicios', en: 'Services' } },
  { id: 'safety', label: { es: 'Seguridad', en: 'Safety' } },
];

export const amenities: Record<string, { label: Bilingual; group: AmenityGroup }> = {
  WI_FI: { label: { es: 'Wifi', en: 'Wi-Fi' }, group: 'essentials' },
  SNOWFLAKE: { label: { es: 'Aire acondicionado', en: 'Air conditioning' }, group: 'essentials' },
  TV: { label: { es: 'Televisión', en: 'TV' }, group: 'essentials' },
  WORKSPACE: { label: { es: 'Área para trabajar', en: 'Dedicated workspace' }, group: 'essentials' },
  HOT_WATER: { label: { es: 'Agua caliente', en: 'Hot water' }, group: 'essentials' },
  TOILETRIES: {
    label: { es: 'Toallas, sábanas, jabón y papel higiénico', en: 'Towels, bed sheets, soap and toilet paper' },
    group: 'essentials',
  },
  BLANKETS: { label: { es: 'Ropa de cama', en: 'Bed linens' }, group: 'essentials' },
  PILLOW: { label: { es: 'Almohadas y cobijas adicionales', en: 'Extra pillows and blankets' }, group: 'essentials' },
  BLACKOUT_SHADES: { label: { es: 'Cortinas opacas', en: 'Blackout curtains' }, group: 'essentials' },
  WARDROBE: { label: { es: 'Clóset', en: 'Closet' }, group: 'essentials' },
  HANGERS: { label: { es: 'Ganchos', en: 'Hangers' }, group: 'essentials' },
  IRON: { label: { es: 'Plancha', en: 'Iron' }, group: 'essentials' },
  HAIRDRYER: { label: { es: 'Secadora de pelo', en: 'Hair dryer' }, group: 'essentials' },
  SHAMPOO: { label: { es: 'Champú', en: 'Shampoo' }, group: 'essentials' },
  SOAP: { label: { es: 'Jabón corporal', en: 'Body soap' }, group: 'essentials' },
  BATHTUB: { label: { es: 'Bañera', en: 'Bathtub' }, group: 'essentials' },
  SAFE: { label: { es: 'Caja fuerte', en: 'Safe' }, group: 'essentials' },
  FAN_CEILING: { label: { es: 'Ventilador de techo', en: 'Ceiling fan' }, group: 'essentials' },
  CABLE: { label: { es: 'Conexión Ethernet', en: 'Ethernet connection' }, group: 'essentials' },
  SPEAKERS: { label: { es: 'Bocina Bluetooth', en: 'Bluetooth speaker' }, group: 'essentials' },
  CLEANING_SUPPLIES: { label: { es: 'Productos de limpieza', en: 'Cleaning products' }, group: 'essentials' },

  COOKING_BASICS: { label: { es: 'Cocina equipada', en: 'Equipped kitchen' }, group: 'kitchen' },
  REFRIGERATOR: { label: { es: 'Refrigerador', en: 'Refrigerator' }, group: 'kitchen' },
  MINI_BAR: { label: { es: 'Frigobar', en: 'Mini fridge' }, group: 'kitchen' },
  MICROWAVE: { label: { es: 'Microondas', en: 'Microwave' }, group: 'kitchen' },
  STOVE: { label: { es: 'Estufa', en: 'Stove' }, group: 'kitchen' },
  OVEN: { label: { es: 'Horno', en: 'Oven' }, group: 'kitchen' },
  COFFEE_MAKER: { label: { es: 'Cafetera', en: 'Coffee maker' }, group: 'kitchen' },
  TOASTER: { label: { es: 'Tostadora', en: 'Toaster' }, group: 'kitchen' },
  BLENDER: { label: { es: 'Licuadora', en: 'Blender' }, group: 'kitchen' },
  DISHWASHER: { label: { es: 'Lavavajillas', en: 'Dishwasher' }, group: 'kitchen' },
  DISHES_AND_SILVERWARE: { label: { es: 'Platos y cubiertos', en: 'Dishes and silverware' }, group: 'kitchen' },
  DINING_TABLE: { label: { es: 'Mesa de comedor', en: 'Dining table' }, group: 'kitchen' },
  WASHER: { label: { es: 'Lavadora', en: 'Washer' }, group: 'kitchen' },
  DRYER: { label: { es: 'Secadora', en: 'Dryer' }, group: 'kitchen' },

  POOL: { label: { es: 'Piscina', en: 'Pool' }, group: 'building' },
  GYM: { label: { es: 'Equipo para hacer ejercicio', en: 'Exercise equipment' }, group: 'building' },
  MAPS_CAR_RENTAL: { label: { es: 'Parqueo gratis en la propiedad', en: 'Free parking on premises' }, group: 'building' },
  ELEVATOR: { label: { es: 'Ascensor', en: 'Elevator' }, group: 'building' },
  PATIO_BALCONY: { label: { es: 'Balcón o patio privado', en: 'Private patio or balcony' }, group: 'building' },
  VIEW_CITY: { label: { es: 'Vista a la ciudad', en: 'City skyline view' }, group: 'building' },
  JACUZZI: { label: { es: 'Jacuzzi', en: 'Hot tub' }, group: 'building' },
  BEACH: { label: { es: 'Acceso a la playa', en: 'Beach access' }, group: 'building' },
  SUN_DECK: { label: { es: 'Tumbonas', en: 'Sun loungers' }, group: 'building' },
  PLAY_SLIDE: { label: { es: 'Parque infantil', en: 'Outdoor playground' }, group: 'building' },
  DOOR: { label: { es: 'Entrada privada', en: 'Private entrance' }, group: 'building' },

  KEY: { label: { es: 'Llegada autónoma', en: 'Self check-in' }, group: 'services' },
  DOORMAN: { label: { es: 'Personal del edificio', en: 'Building staff' }, group: 'services' },
  LUGGAGE_DROP: { label: { es: 'Se puede dejar el equipaje', en: 'Luggage drop-off allowed' }, group: 'services' },
  CALENDAR: { label: { es: 'Estadías de 28 días o más', en: 'Stays of 28 days or more' }, group: 'services' },
  BREAKFAST: { label: { es: 'Desayuno', en: 'Breakfast' }, group: 'services' },
  CLEAN: {
    label: { es: 'Limpieza durante la estadía (costo adicional)', en: 'Cleaning during the stay (extra cost)' },
    group: 'services',
  },

  SURVEILLANCE: {
    label: { es: 'Cámaras de seguridad en áreas exteriores', en: 'Exterior security cameras' },
    group: 'safety',
  },
  DETECTOR_SMOKE: { label: { es: 'Detector de humo', en: 'Smoke alarm' }, group: 'safety' },
  DETECTOR_CO: { label: { es: 'Detector de monóxido de carbono', en: 'Carbon monoxide alarm' }, group: 'safety' },
  FIRE_EXTINGUISHER: { label: { es: 'Extintor', en: 'Fire extinguisher' }, group: 'safety' },
  FIRST_AID_KIT: { label: { es: 'Botiquín', en: 'First aid kit' }, group: 'safety' },
  LOCK_ON_DOOR: { label: { es: 'Cerradura en la habitación', en: 'Lock on bedroom door' }, group: 'safety' },
  BUZZER: { label: { es: 'Cerradura con teclado', en: 'Keypad lock' }, group: 'safety' },
  WINDOW_GUARD: { label: { es: 'Protecciones en las ventanas', en: 'Window guards' }, group: 'safety' },
};
