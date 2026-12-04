// Files used by the "Explore SOCSE" page, picked up at build time.
//   PDFs   -> src/assets/pdfs/socse/...   (VAP brochures, event reports, newsletters, academic calendar)
//   Photos -> src/assets/images/socse/... (board of studies, infrastructure)
// A name that has no file returns "#", which the page shows as "Coming soon" instead of a broken link.

const pdfModules = import.meta.glob("../../assets/pdfs/socse/**/*.pdf", { eager: true, import: "default" });
const imageModules = import.meta.glob("../../assets/images/socse/**/*.{png,jpg,jpeg,webp}", { eager: true, import: "default" });

const byPath = (modules, folder) => {
  const map = {};
  for (const path in modules) map[path.split(folder)[1]] = modules[path];
  return map;
};

const pdfs = byPath(pdfModules, "/pdfs/socse/");
const images = byPath(imageModules, "/images/socse/");

/** pdf("vap/advanced-java-programming.pdf") -> URL of src/assets/pdfs/socse/vap/advanced-java-programming.pdf */
export const pdf = (path) => pdfs[path] || "#";

/** image("bos/umesh-pawar.png") -> URL, or null when the photo has not been added. */
export const image = (path) => images[path] || null;

/** Every photo inside one folder, e.g. imagesIn("infrastructure/") -> [{ name: "library-1.jpg", url }] */
export const imagesIn = (folder) =>
  Object.entries(images)
    .filter(([path]) => path.startsWith(folder))
    .map(([path, url]) => ({ name: path.slice(folder.length), url }))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
