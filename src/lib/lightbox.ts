// Prepara (in build) la versione grande di un'immagine per PhotoSwipe.
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

const FULL_WIDTH = 1920;

/** Foto di DatoCMS: scaricata e ottimizzata in build, il sito pubblicato non dipende da DatoCMS */
export interface RemotePhoto {
  url: string;
  width: number;
  height: number;
}

export type Photo = ImageMetadata | RemotePhoto;

/** Attributi per <Image>: le foto remote hanno bisogno anche delle dimensioni */
type ImageAttributes = { src: ImageMetadata } | { src: string; width: number; height: number };

export interface LightboxImage {
  image: ImageAttributes;
  full: string;
  width: number;
  height: number;
}

export function toLightboxImages(photos: Photo[]): Promise<LightboxImage[]> {
  return Promise.all(
    photos.map(async (photo) => {
      const image: ImageAttributes =
        'url' in photo ? { src: photo.url, width: photo.width, height: photo.height } : { src: photo };
      const width = Math.min(photo.width, FULL_WIDTH);
      const height = Math.round((photo.height * width) / photo.width);
      const full = await getImage({ src: image.src, width, height, format: 'webp' });
      return { image, full: full.src, width, height };
    }),
  );
}
