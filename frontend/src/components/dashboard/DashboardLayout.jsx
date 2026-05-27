import { useState } from "react";

import Sidebar from "./Sidebar";

import Topbar from "./Topbar";

import MobileSidebar from "./MobileSidebar";

function DashboardLayout({ children }) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* MOBILE SIDEBAR */}

      <MobileSidebar
        isOpen={isMobileSidebarOpen}
        setIsOpen={setIsMobileSidebarOpen}
      />

      <div className="flex">
        {/* DESKTOP SIDEBAR */}

        <Sidebar />

        {/* MAIN SECTION */}

        <div
          className="

          flex-1
          flex
          flex-col

          lg:ml-72

          min-h-screen
          w-full

        "
        >
          {/* TOPBAR */}

          <Topbar setIsMobileSidebarOpen={setIsMobileSidebarOpen} />

          {/* PAGE CONTENT */}

          <main
            className="

            flex-1

            p-4
            sm:p-6
            lg:p-8

            overflow-x-hidden

          "
          >
            <div
              className="

              w-full
              max-w-400
              mx-auto

            "
            >
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
