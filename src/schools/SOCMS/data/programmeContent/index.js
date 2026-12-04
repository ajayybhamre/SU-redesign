// Combines every course-content file in this folder into one lookup,
// keyed by course slug. To add a new SOCMS course:
//   1. Create ./<course-slug>.js in this folder (copy bba-financial-management.js as a template).
//   2. Import it below and add it to the exported object with its slug as the key.
// BBA is offered only through its specialisations, so each specialisation gets its own file.

import bbaFinancialManagement from "./bba-financial-management.js";
import bbaMarketingManagement from "./bba-marketing-management.js";
import bbaHumanResourceManagement from "./bba-human-resource-management.js";
import bbaInternationalBusiness from "./bba-international-business.js";
import bbaDigitalMarketing from "./bba-digital-marketing.js";
import mbaMarketingManagement from "./mba-marketing-management.js";
import mbaFinancialManagement from "./mba-financial-management.js";
import mbaHumanResourceManagement from "./mba-human-resource-management.js";
import mbaLogisticsSupplyChainManagement from "./mba-logistics-supply-chain-management.js";
import mbaEntrepreneurshipStartupManagement from "./mba-entrepreneurship-startup-management.js";
import newAgeMbaBusinessAnalytics from "./new-age-mba-business-analytics.js";
import newAgeMbaBankingFinancialServices from "./new-age-mba-banking-financial-services.js";

export default {
  "bba-financial-management": bbaFinancialManagement,
  "bba-marketing-management": bbaMarketingManagement,
  "bba-human-resource-management": bbaHumanResourceManagement,
  "bba-international-business": bbaInternationalBusiness,
  "bba-digital-marketing": bbaDigitalMarketing,
  "mba-marketing-management": mbaMarketingManagement,
  "mba-financial-management": mbaFinancialManagement,
  "mba-human-resource-management": mbaHumanResourceManagement,
  "mba-logistics-supply-chain-management": mbaLogisticsSupplyChainManagement,
  "mba-entrepreneurship-startup-management": mbaEntrepreneurshipStartupManagement,
  "new-age-mba-business-analytics": newAgeMbaBusinessAnalytics,
  "new-age-mba-banking-financial-services": newAgeMbaBankingFinancialServices,
};
