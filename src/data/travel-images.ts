import { imageById } from "@/data/images";

export interface TravelPhoto {
  src: string;
  alt: string;
  focalPosition: string;
}

function photo(id: string, focalPosition = "50% 50%"): TravelPhoto {
  const image = imageById(id);
  return { src: image.src, alt: image.alt, focalPosition };
}

export const dayImages: Record<number, TravelPhoto> = {
  1: photo("qvb", "50% 45%"),
  2: photo("darling-harbour", "50% 55%"),
  3: photo("opera-house-dec", "50% 50%"),
  4: photo("bondi", "50% 50%"),
  5: photo("usyd", "50% 50%"),
};

export type PageBackgroundKey = "itinerary" | "destinations" | "prepare" | "info";

export const pageBackgroundImages: Record<PageBackgroundKey, TravelPhoto> = {
  itinerary: photo("harbour-bridge", "50% 45%"),
  destinations: photo("view-from-opera-house", "50% 50%"),
  prepare: photo("harbour-bridge-2975", "50% 50%"),
  info: photo("harbour-night", "50% 50%"),
};
