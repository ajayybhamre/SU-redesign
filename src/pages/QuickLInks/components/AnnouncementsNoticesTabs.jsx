
import {
  HiOutlineBellAlert,
  HiOutlineCalendarDays,
} from "react-icons/hi2";

const tabs = [
  {
    id: "notices",
    title: "Announcements & Notices",
    icon: HiOutlineBellAlert,
  },
  {
    id: "calendars",
    title: "Academic Calendars",
    icon: HiOutlineCalendarDays,
  },
];

const AnnouncementsNoticesTabs = ({
  activeTab,
  setActiveTab,
}) => {
  return (
    <div
      className="
        flex flex-wrap gap-3 mb-8
        border-b border-gray-200
        dark:border-slate-700 pb-5
      "
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;

        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex items-center gap-2
              px-5 py-3 rounded-full
              text-sm font-semibold
              transition-all duration-300

              ${
                activeTab === tab.id
                  ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-slate-800 dark:text-gray-300 dark:hover:bg-slate-700"
              }
            `}
          >
            <Icon className="w-5 h-5" />
            {tab.title}
          </button>
        );
      })}
    </div>
  );
};

export default AnnouncementsNoticesTabs;
