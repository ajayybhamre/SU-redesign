// Turns an eager import.meta.glob result into [{ src, alt }] for LabGallery / ImageGallery.
// Order is natural filename order. Pass `label` to name photos "<label> 1", "<label> 2"...
// instead of deriving the caption from the filename.

const byName = (a, b) => a.localeCompare(b, undefined, { numeric: true });

const captionFromPath = (path) =>
  path
    .split("/")
    .pop()
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+\d+$/, "")
    .replace(/\b\w/g, (c) => c.toUpperCase());

export const photosFrom = (modules, label) =>
  Object.keys(modules)
    .sort(byName)
    .map((path, index) => ({
      src: modules[path],
      alt: label ? `${label} ${index + 1}` : captionFromPath(path),
    }));
