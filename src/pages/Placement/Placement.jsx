import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import Header from "../../components/Header/Header";
import Footer from "../../components/Footer";
import Breadcrumb1 from "../../components/Breadcrumb/Breadcrumb1";

import placementBanner from "../../assets/images/placement-gallery/pg1.jpg";

import placement2 from "../../assets/images/home/about-2.jpg";
import placement3 from "../../assets/images/home/about-1.jpg";

import PlacementTabs from "./PlacementTabs";
import PlacementContentArea from "./PlacementContentArea";
import tabData from "./tabData";


export default function Placement({ tab }) {

  // Lets other pages deep-link to a tab, e.g. /placement?tab=success-stories
  const [searchParams] = useSearchParams();

  // `tab` comes from the route (e.g. /placements/placement-record); ?tab= still works for old links
  const requestedTab = tab || searchParams.get("tab");

  const initialTab = tabData.some((tab) => tab.id === requestedTab)
    ? requestedTab
    : "overview";

  const [activeTab, setActiveTab] = useState(initialTab);

  return (
    <>
      <Header />

      <Breadcrumb1
        badge="Careers & Placements"
        title="Placements at Sandip University"
        description="From industry-ready training and 200+ recruiting partners to real student success stories — explore everything that powers our placement record."
        currentPage="Placements"
       images={[ placement2, placement3,placementBanner]}
      />

      <section className="
        py-20
        bg-white
        dark:bg-black
        transition-colors
      ">

        <div className="
          max-w-[1600px]
          mx-auto
          px-0
        ">

          {/* Horizontal Section Tabs */}

          <div id="placement-tabs" className="
            flex
            justify-center
            mb-12
            w-full
            scroll-mt-28 px-5
          ">
            <PlacementTabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
          </div>

          {/* Content Below Tabs */}

          <div>
            <PlacementContentArea
              activeTab={activeTab}
            />
          </div>

        </div>

      </section>

      <Footer />

    </>
  );
}
