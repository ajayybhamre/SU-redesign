// Files used by the "Explore SOPS" page, picked up at build time.
//   PDFs   -> src/assets/pdfs/sops/...   (board of studies, student achievement certificates, organogram, academic calendar)
//   Photos -> src/assets/images/sops/... (faculty achievement certificates, departmental gallery)
// A name that has no file returns "#", which the page shows as "Coming soon" instead of a broken link.

const pdfModules = import.meta.glob("../../assets/pdfs/sops/**/*.pdf", { eager: true, import: "default" });
const imageModules = import.meta.glob("../../assets/images/sops/**/*.{png,jpg,jpeg,webp}", { eager: true, import: "default" });

const byPath = (modules, folder) => {
  const map = {};
  for (const path in modules) map[path.split(folder)[1]] = modules[path];
  return map;
};

const pdfs = byPath(pdfModules, "/pdfs/sops/");
const images = byPath(imageModules, "/images/sops/");

/** pdf("vap/advanced-java-programming.pdf") -> URL of src/assets/pdfs/sops/vap/advanced-java-programming.pdf */
export const pdf = (path) => pdfs[path] || "#";

/** image("bos/umesh-pawar.png") -> URL, or null when the photo has not been added. */
export const image = (path) => images[path] || null;

/** Every photo inside one folder, e.g. imagesIn("infrastructure/") -> [{ name: "library-1.jpg", url }] */
export const imagesIn = (folder) =>
  Object.entries(images)
    .filter(([path]) => path.startsWith(folder))
    .map(([path, url]) => ({ name: path.slice(folder.length), url }))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
