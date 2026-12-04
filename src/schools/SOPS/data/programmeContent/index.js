// Combines every SOPS course-content file into one lookup, keyed by course slug.
// To add a course: create ./<course-slug>.js (copy b-pharma.js as a template), import it here
// and add it with its slug as the key.
import dPharma from "./d-pharma.js";
import bPharma from "./b-pharma.js";
import mPharmPharmaceutics from "./m-pharm-pharmaceutics.js";
import mPharmPharmacology from "./m-pharm-pharmacology.js";
import mPharmPharmaceuticalQualityAssurance from "./m-pharm-pharmaceutical-quality-assurance.js";
import mPharmIndustrialPharmacy from "./m-pharm-industrial-pharmacy.js";

export default {
  "d-pharma": dPharma,
  "b-pharma": bPharma,
  "m-pharm-pharmaceutics": mPharmPharmaceutics,
  "m-pharm-pharmacology": mPharmPharmacology,
  "m-pharm-pharmaceutical-quality-assurance": mPharmPharmaceuticalQualityAssurance,
  "m-pharm-industrial-pharmacy": mPharmIndustrialPharmacy,
};
