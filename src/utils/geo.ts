/** Distance and travel-time helpers shared by the Santiago Guide and the assistant. */

/** Straight-line distance in km between two coordinates. */
export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number) {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(a));
}

/** Rough door-to-door estimate: streets add ~35% to the straight line. */
export function estimate(km: number) {
  const road = km * 1.35;
  if (road <= 1) {
    return { mode: 'walk' as const, minutes: Math.max(2, Math.round((road / 4.8) * 60)), km: road };
  }
  const speed = road < 5 ? 22 : 38; // city traffic vs. avenues/highway
  return { mode: 'car' as const, minutes: Math.max(3, Math.round((road / speed) * 60)), km: road };
}

export function mapsUrl(name: string, placeId: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${name}, Santiago`,
  )}&query_place_id=${placeId}`;
}
