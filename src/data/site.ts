import type { ImageMetadata } from "astro";
import profileContent from "./profile.json";
import projectContent from "./projects.json";

const assets = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/**/*.{[pP][nN][gG],[jJ][pP][gG],[jJ][pP][eE][gG],[wW][eE][bB][pP]}",
  { eager: true },
);

export const image = (path: string): ImageMetadata => {
  const assetPath = path.replace(/^\/src\/assets\//, "../assets/");
  const asset = assets[assetPath];
  if (!asset) throw new Error(`Image not found in src/assets: ${path}`);
  return asset.default;
};

export const profile = { ...profileContent, portrait: image(profileContent.portrait) };

export interface Project {
  title: string;
  summary: string;
  image: ImageMetadata;
  alt: string;
  gallery?: { image: ImageMetadata; alt: string }[];
  details: { label: string; value: string }[];
  href?: string;
}

export const projects: Project[] = projectContent.projects.map((project) => ({
  ...project,
  image: image(project.image),
  gallery: project.gallery?.map((slide) => ({ ...slide, image: image(slide.image) })),
}));

/** A link within the site, including the site's base path if it is ever served from a sub-folder. */
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, "") + path;

/** URL-safe id fragment, e.g. "nära Grannar" -> "nara-grannar". */
export const slug = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
