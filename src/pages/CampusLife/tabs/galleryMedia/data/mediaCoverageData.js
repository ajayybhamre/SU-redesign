const modules = import.meta.glob(
  "../../../../../assets/images/campus-life/media-coverage/*.{jpg,jpeg,png,JPG,JPEG,PNG}",
  { eager: true, import: "default" }
);

const DATE_PREFIX = /^\d{4}-\d{2}-\d{2}/;

const mediaCoverageImages = Object.entries(modules)
  .map(([path, src]) => ({ id: path.split("/").pop(), src }))
  .sort((a, b) => {
    const aNew = DATE_PREFIX.test(a.id);
    const bNew = DATE_PREFIX.test(b.id);
    if (aNew !== bNew) return bNew - aNew; // dated files first
    return b.id.localeCompare(a.id, undefined, { numeric: true });
  });

console.log("first 5:", mediaCoverageImages.slice(0, 5).map((i) => i.id)); // remove after checking

export default mediaCoverageImages;