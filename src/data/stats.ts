/** Real figures calculated from the apartment data (no hand-typed numbers). */
import { buildingOf, cityOf, properties } from './properties';
import { listingDetails } from './listings';

let weighted = 0;
let reviews = 0;
for (const d of Object.values(listingDetails)) {
  if (d.rating && d.reviews) {
    weighted += d.rating * d.reviews;
    reviews += d.reviews;
  }
}

export const stats = {
  stays: properties.length,
  cities: new Set(properties.map(cityOf)).size,
  buildings: new Set(properties.map(buildingOf)).size,
  /** Average Airbnb rating, weighted by number of reviews. */
  rating: reviews ? Math.round((weighted / reviews) * 100) / 100 : 0,
  reviews,
};

/** Best-rated stays with enough reviews, for the home page. */
export function featuredStays(count = 3) {
  return properties
    .filter((p) => !p.unlisted)
    .map((p) => ({ p, d: listingDetails[p.airbnbId] }))
    .filter(({ d }) => d?.rating && (d.reviews ?? 0) >= 10)
    .sort((a, b) => b.d!.rating! * Math.log(b.d!.reviews!) - a.d!.rating! * Math.log(a.d!.reviews!))
    // One per building, so the selection shows variety.
    .filter(({ p }, i, arr) => arr.findIndex((x) => buildingOf(x.p) === buildingOf(p)) === i)
    .slice(0, count)
    .map(({ p }) => p);
}
