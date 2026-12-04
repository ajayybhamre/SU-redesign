// Combines every course-content file in this folder into one lookup,
// keyed by course slug. To add a new SOCSE course:
//   1. Create ./<course-slug>.js in this folder (copy computer-science-engineering.js as a template).
//   2. Import it below and add it to the exported object with its slug as the key.

import computerScienceEngineering from "./computer-science-engineering.js";
import cloudTechnologyInformationSecurity from "./computer-science-engineering-cloud-technology-information-security.js";
import cyberSecurityForensics from "./computer-science-engineering-cyber-security-forensics.js";
import artificialIntelligenceMachineLearning from "./computer-science-engineering-artificial-intelligence-machine-learning.js";
import computerScienceAiMlVr from "./computer-science-ai-ml-vr.js";
import mtechCloud from "./mtech-cloud-technology-information-security.js";
import mca from "./mca.js";
import bca from "./bca.js";

export default {
  "computer-science-engineering": computerScienceEngineering,
  "computer-science-engineering-cloud-technology-information-security": cloudTechnologyInformationSecurity,
  "computer-science-engineering-cyber-security-forensics": cyberSecurityForensics,
  "computer-science-engineering-artificial-intelligence-machine-learning": artificialIntelligenceMachineLearning,
  "computer-science-ai-ml-vr": computerScienceAiMlVr,
  bca,
  "mtech-cloud-technology-information-security": mtechCloud,
  mca,
};
