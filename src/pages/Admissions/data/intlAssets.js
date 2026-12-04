// Pictures for International Admissions, read from src/assets/images/international/.
// Add or remove a file in those folders and it appears automatically.
const byName = (modules) =>
  Object.entries(modules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, image]) => ({ image, name: path.split("/").pop() }));

export const mouLogos = byName(import.meta.glob("../../../assets/images/international/mou/*.{png,jpg,jpeg,webp}", { eager: true, import: "default" }));
export const eventImages = byName(import.meta.glob("../../../assets/images/international/events/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" }));
export const galleryImages = byName(import.meta.glob("../../../assets/images/international/gallery/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" }));

// Names shown under each MoU logo, keyed by file name (without extension). A blank caption shows no text.
export const mouCaptions = {
  "b4": "B4YT",
  "baisago": "BA ISAGO University",
  "bntu": "Belarusian National Technical University (BNTU)",
  "ch": "Charles Sturt University",
  "city-university-malecia": "City University Malaysia",
  "cormack_consultancy_logo": "Cormack Consultancy Group",
  "dadb-india": "German Academy of Digital Education (DADB)",
  "diu": "Daffodil International University",
  "esic": "ESIC University",
  "eu": "Belarus State Economic University",
  "fed": "Ural Federal University",
  "fxua": "Fairfax University of America",
  "griffith": "Griffith College",
  "gstm": "Global School of Technology & Management (GSTM)",
  "ist": "Istanbul Aydin University",
  "jimei-university": "Jimei University",
  "jj": "Zhejiang Sci-Tech University",
  "kl": "Klaipeda State University of Applied Sciences",
  "kwagon": "Kwangwoon University",
  "lincon": "Lincoln University College",
  "ll1": "Polytechnic University of the Philippines",
  "ll3": "Shinawatra University",
  "mc": "Macquarie University",
  "mcm": "",
  "mg": "Belarusian State University of Informatics and Radioelectronics",
  "must": "Malaysia University of Science and Technology (MUST)",
  "nsbm": "NSBM Green University Town",
  "psb": "PSB Academy",
  "pu_logo_new": "Pokhara University",
  "riga": "Riga Building College",
  "salus": "",
  "ss": "SRH",
  "st": "St Petersburg University",
  "synergy": "Synergy University",
  "torent": "Torrens University Australia",
  "ud": "University of East Anglia",
  "ue": "University of Economics and Human Sciences in Warsaw",
  "unsilla": "Universitas Islam Sultan Agung (UNISSULA)",
  "upverter_education": "Upverter Education",
  "varna": "Varna University of Management",
  "via": "VIA University College",
  "vsb": "VSB Technical University of Ostrava",
  "ws": "Wayne State University",
  "yakin": "Near East University",
  "yester": "Yaşar University"
};
