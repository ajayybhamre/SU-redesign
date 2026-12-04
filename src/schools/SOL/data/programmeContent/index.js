// Combines every SOL course-content file into one lookup, keyed by course slug.
import baLlbHons from "./ba-llb-hons.js";
import bbaLlbHons from "./bba-llb-hons.js";
import llbHons from "./llb-hons.js";
import llmCriminalLaw from "./llm-criminal-law.js";
import llmMediationLaw from "./llm-mediation-law.js";
import researchCentre from "./research-centre.js";

export default {
  "ba-llb-hons": baLlbHons,
  "bba-llb-hons": bbaLlbHons,
  "llb-hons": llbHons,
  "llm-criminal-law": llmCriminalLaw,
  "llm-mediation-law": llmMediationLaw,
  "research-centre": researchCentre,
};
