// Shop catalogue. Prices are in Swedish kronor. Checkout is not connected yet.
import type { ImageMetadata } from "astro";
import { image, url } from "./site";
import content from "./shop.json";

export interface Product {
  id: string;
  title: string;
  price: number;
  detail: string;
  image: ImageMetadata;
  alt: string;
  original?: boolean;
  sold?: boolean;
  description: string;
  gallery: { image: ImageMetadata; alt: string }[];
}

type ProductContent = Omit<Product, "image" | "gallery"> & {
  image: string;
  gallery?: { image: string; alt: string }[];
};

const ids = new Set<string>();
const makeProduct = (item: ProductContent, original: boolean): Product => {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id) || ids.has(item.id)) {
    throw new Error(`Invalid or duplicate shop product ID: ${item.id}`);
  }
  ids.add(item.id);
  return {
    ...item,
    image: image(item.image),
    gallery: (item.gallery ?? []).map((slide) => ({ ...slide, image: image(slide.image) })),
    original,
  };
};

export const lamps = content.lamps.map((item) => makeProduct(item, false));
export const originals = content.originals.map((item) => makeProduct(item, true));
export const products = [...lamps, ...originals];
export const shopText = {
  heading: content.heading,
  lampsHeading: content.lampsHeading,
  originalsHeading: content.originalsHeading,
  originalsIntro: content.originalsIntro,
};

export const productHref = (product: Product) => url(`/shop/${product.id}/`);
export const formatPrice = (kr: number) => `${new Intl.NumberFormat("sv-SE").format(kr)} kr`;
