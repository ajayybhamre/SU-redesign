// Files used by the "Explore SOL" page, picked up at build time.
//   PDFs   -> src/assets/pdfs/sol/...   (VAP brochures, board of studies, grievance committee, organogram, academic calendar, event reports)
//   Photos -> src/assets/images/sol/... (advisory board, achievements)
// A name that has no file returns "#", which the page shows as "Coming soon" instead of a broken link.

const pdfModules = import.meta.glob("../../assets/pdfs/sol/**/*.pdf", { eager: true, import: "default" });
const imageModules = import.meta.glob("../../assets/images/sol/**/*.{png,jpg,jpeg,webp}", { eager: true, import: "default" });

const byPath = (modules, folder) => {
  const map = {};
  for (const path in modules) map[path.split(folder)[1]] = modules[path];
  return map;
};

const pdfs = byPath(pdfModules, "/pdfs/sol/");
const images = byPath(imageModules, "/images/sol/");

/** pdf("organogram.pdf") -> URL of src/assets/pdfs/sol/organogram.pdf */
export const pdf = (path) => pdfs[path] || "#";

/** image("advisory/jayram-raghunath.png") -> URL, or null when the photo has not been added. */
export const image = (path) => images[path] || null;

/** Every photo inside one folder, e.g. imagesIn("achievements/") -> [{ name, url }] */
export const imagesIn = (folder) =>
  Object.entries(images)
    .filter(([path]) => path.startsWith(folder))
    .map(([path, url]) => ({ name: path.slice(folder.length), url }))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

// ---- Event reports ---------------------------------------------------------------------
// The PDFs come from download_events_from_page.py, which names each file "001_<event title>__<file>.pdf".
// Unzip each zip it makes into src/assets/pdfs/sol/events/<folder>/ (2026-27, 2025-26, past) and every event whose
// title matches a file name gets a PDF link; an event with no file is listed as text only.
const squash = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
const fileLabel = (title) => squash(title.replace(/[\\/:*?"<>|]+/g, "_").trim().slice(0, 80));

const eventFiles = {};
for (const path in pdfs) {
  const match = path.match(/^events\/([^/]+)\/(\d+)_(.*)__[^/]*\.pdf$/i);
  if (!match) continue;
  const [, folder, number, label] = match;
  ((eventFiles[folder] ||= {})[squash(label)] ||= []).push({ number: Number(number), url: pdfs[path] });
}
for (const folder in eventFiles) for (const key in eventFiles[folder]) eventFiles[folder][key].sort((a, b) => a.number - b.number);

/** Turns a list of titles into [{ title, url? }], handing out files in order when a title appears twice. */
export const eventItems = (folder, titles) => {
  const used = {};
  return titles.map((title) => {
    const key = fileLabel(title);
    const files = eventFiles[folder]?.[key];
    const index = (used[key] = (used[key] ?? -1) + 1);
    const file = files && (files[index] || files[files.length - 1]);
    return file ? { title, url: file.url } : { title };
  });
};
