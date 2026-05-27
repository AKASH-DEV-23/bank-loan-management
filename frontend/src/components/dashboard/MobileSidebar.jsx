import { X } from "lucide-react";

import Sidebar from "./Sidebar";

function MobileSidebar({ isOpen, setIsOpen }) {
  return (
    <>
      {/* OVERLAY */}

      <div
        onClick={() => setIsOpen(false)}
        className={`

          fixed
          inset-0
          z-40
          bg-black/60
          backdrop-blur-sm
          transition-all
          duration-300

          ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}

        `}
      />

      {/* SIDEBAR */}

      <div
        className={`

        fixed
        top-0
        left-0
        z-50
        h-screen
        transition-all
        duration-300

        ${isOpen ? "translate-x-0" : "-translate-x-full"}

      `}
      >
        <div className="relative">
          {/* CLOSE BUTTON */}

          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-5 right-5 z-50 h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center text-white"
          >
            <X className="h-5 w-5" />
          </button>

          <Sidebar />
        </div>
      </div>
    </>
  );
}

export default MobileSidebar;
