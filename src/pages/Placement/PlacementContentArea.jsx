import PlacementOverview from "./tabs/PlacementOverview";
import StatsRecordsGroup from "./tabs/StatsRecordsGroup";
import TrainingEmployabilityGroup from "./tabs/TrainingEmployabilityGroup";
import CareerDevCellTab from "./tabs/CareerDevCellTab";
import CampusPrideTab from "./tabs/CampusPrideTab";
import ProcessGuidelinesGroup from "./tabs/ProcessGuidelinesGroup";
import SuccessStoriesGroup from "./tabs/SuccessStoriesGroup";
import PlacementCellGroup from "./tabs/PlacementCellGroup";

/*
  Plain content area: no border, no card, no shadow.
  The tab content sits directly on the page background, like the
  sections on the Home page. The background itself (warm tint + dots)
  is set on the Placements page wrapper.
*/
export default function PlacementContentArea({ activeTab }) {
  return (
    <div className="relative pt-8 md:pt-12 min-h-[500px] px-10">
      {activeTab === "overview" && <PlacementOverview />}

      {activeTab === "stats-records" && <StatsRecordsGroup />}

      {activeTab === "training-employability" && <TrainingEmployabilityGroup />}

      {activeTab === "career-dev-cell" && <CareerDevCellTab />}

      {activeTab === "campus-pride" && <CampusPrideTab />}

      {activeTab === "process-guidelines" && <ProcessGuidelinesGroup />}

      {activeTab === "success-stories" && <SuccessStoriesGroup />}

      {activeTab === "placement-cell" && <PlacementCellGroup />}
    </div>
  );
}