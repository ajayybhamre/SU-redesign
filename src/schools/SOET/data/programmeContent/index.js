// Combines every course-content file in this folder into one lookup,
// keyed by course slug. To add a new SOET course:
//   1. Create ./<course-slug>.js in this folder (copy aerospace-engineering.js as a template).
//   2. Import it below and add it to the exported object with its slug as the key.
//
// IMPORTANT: the key must be the programme's slug exactly as written in
// schools/data/content/soet.js. A programme with no entry here shows
// "Details are being added" instead of its content.

// ── Undergraduate ───────────────────────────────────────────────
import aerospaceEngineering from "./aerospace-engineering.js";
import aeronauticalEngineering from "./aeronautical-engineering.js";
import bachelorOfPlanning from "./bachelor-of-planning.js";
import biotechnology from "./biotechnology.js";
import civilEngineering from "./civil-engineering.js";
import electricalEngineering from "./electrical-engineering.js";
import mechanicalEngineering from "./mechanical-engineering.js";
import electronicsTelecommunication from "./electronics-telecommunication.js";

// ── Postgraduate ────────────────────────────────────────────────
import mtechConstructionManagement from "./mtech-construction-management.js";
import mtechEnvironmentalEngineering from "./mtech-environmental-engineering.js";
import mtechStructuralEngineering from "./mtech-structural-engineering.js";
import mtechTransportationEngineeringPlanning from "./mtech-transportation-engineering-planning.js";
import mtechValuationLandBuilding from "./mtech-valuation-land-building.js";
import masterOfPlanningTownCountryPlanning from "./master-of-planning-town-country-planning.js";
import mtechDesignEngineering from "./mtech-design-engineering.js";
import mtechElectricalPowerSystem from "./mtech-electrical-power-system.js";
import mtechMechanicalEngineering from "./mtech-mechanical-engineering.js";
import mtechElectricalVehicles from "./mtech-electrical-vehicles.js";

export default {
  // Undergraduate
  "aerospace-engineering": aerospaceEngineering,
  "aeronautical-engineering": aeronauticalEngineering,
  "b-plan": bachelorOfPlanning,
  "biotechnology": biotechnology,
  "civil-engineering": civilEngineering,
  "electrical-engineering": electricalEngineering,
  "mechanical-engineering": mechanicalEngineering,
  "electronics-telecommunication": electronicsTelecommunication,

  // Postgraduate
  "mtech-construction-management": mtechConstructionManagement,
  "mtech-environmental-engineering": mtechEnvironmentalEngineering,
  "mtech-structural-engineering": mtechStructuralEngineering,
  "mtech-transportation-engineering-planning": mtechTransportationEngineeringPlanning,
  "mtech-valuation-land-building": mtechValuationLandBuilding,
  "master-of-planning-town-country-planning": masterOfPlanningTownCountryPlanning,
  "mtech-design-engineering": mtechDesignEngineering,
  "mtech-electrical-power-system": mtechElectricalPowerSystem,
  "mtech-mechanical-engineering": mtechMechanicalEngineering,
  "mtech-electrical-vehicles": mtechElectricalVehicles,
};
