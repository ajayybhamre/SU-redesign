// All seven schools, in the order the Schools menu lists them.
//
// The text on each school page comes from ./raw/<code>.json (copied as supplied from the
// school's page on sandipuniversity.edu.in). To change a sentence, edit it there. Programmes,
// slugs and placement names are in ./<code>.js.
import soet from "./soet";
import socse from "./socse";
import socms from "./socms";
import sos from "./sos";
import sops from "./sops";
import sol from "./sol";
import sod from "./sod";

export const schools = [soet, socse, socms, sos, sops, sol, sod];

export const getSchool = (slug) => schools.find((school) => school.slug === slug) || null;

// Contact details shown on every school page.
export const admissionContact = {
  helpline: "1800-212-2714",
  helplineHref: "tel:18002122714",
  address: "Trimbak Road, Nashik, Maharashtra, India",
  email: "info@sandipuniversity.edu.in",
  phone: "+91 9545453092",
  phoneHref: "tel:+919545453092",
};

export default schools;
