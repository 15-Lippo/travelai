import { findCityCenter, findPlaceCoordinates, findPlacePhoto, uniquePhotos } from '@/lib/place-photos'
import type { TripDay, TripLocation, TripPhoto } from '@/lib/trip-plan'

type CityCenter = Awaited<ReturnType<typeof findCityCenter>>

export function findLocationCenter(location: TripLocation): Promise<CityCenter> {
  return findCityCenter(location.cityEn, location.countryEn).catch(() => null)
}

/** Adds a photo and map coordinates to every stop. A failed lookup only leaves that stop without them. */
export async function enrichDay(
  day: Pick<TripDay, 'title' | 'theme' | 'activities'>,
  location: TripLocation,
  cityCenter: CityCenter,
  cityPhoto: TripPhoto | null,
): Promise<TripDay> {
  const stops = await Promise.all(day.activities.map(async (activity) => {
    const query = activity.photoQuery || `${activity.place}, ${location.cityEn}, ${location.countryEn}`
    const [photo, coordinates] = await Promise.all([
      findPlacePhoto(query, location.cityEn, cityCenter).catch(() => null),
      findPlaceCoordinates(query, location.cityEn, cityCenter).catch(() => null),
    ])
    return { activity: { ...activity, coordinates: coordinates ?? undefined }, photo }
  }))

  return {
    ...day,
    activities: stops.map((stop) => stop.activity),
    photos: uniquePhotos([...stops.map((stop) => stop.photo), cityPhoto]),
  }
}
