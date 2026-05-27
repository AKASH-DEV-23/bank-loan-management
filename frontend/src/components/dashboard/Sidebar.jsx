import {
  LayoutDashboard,
  Wallet,
  FileText,
  CreditCard,
  Users,
  LogOut,
  Landmark,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import { useAuthStore } from "@/store/authStore";

function Sidebar() {
  const { authUser, logout } = useAuthStore();

  const role = authUser?.role;

  const adminLinks = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin/dashboard",
    },

    {
      name: "Loan Products",
      icon: Wallet,
      path: "/admin/loan-products",
    },

    {
      name: "Applications",
      icon: FileText,
      path: "/admin/applications",
    },

    {
      name: "Repayments",
      icon: CreditCard,
      path: "/admin/repayments",
    },

    {
      name: "Employees",
      icon: Users,
      path: "/admin/employees",
    },
  ];

  const employeeLinks = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/employee/dashboard",
    },

    {
      name: "Applications",
      icon: FileText,
      path: "/employee/applications",
    },

    {
      name: "Repayments",
      icon: CreditCard,
      path: "/employee/repayments",
    },
  ];

  const customerLinks = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/customer/dashboard",
    },

    {
      name: "My Loans",
      icon: Wallet,
      path: "/customer/loans",
    },

    {
      name: "Applications",
      icon: FileText,
      path: "/customer/applications",
    },

    {
      name: "Repayments",
      icon: CreditCard,
      path: "/customer/repayments",
    },
  ];

  let links = [];

  if (role === "ADMIN") {
    links = adminLinks;
  } else if (role === "EMPLOYEE") {
    links = employeeLinks;
  } else {
    links = customerLinks;
  }

  return (
    <aside
      className="

  hidden
  lg:flex

  fixed
  left-0
  top-0
  z-40

  h-screen
  w-72

  border-r
  border-white/10

bg-black/80
backdrop-blur-2xl

flex-col
justify-between

"
    >
      <div>
        {/* LOGO */}

        <div className="h-20 px-8 flex items-center gap-4 border-b border-white/10">
          <div className="h-12 w-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/30">
            <Landmark className="h-6 w-6 text-white" />
          </div>

          <div>
            <h1 className="text-2xl font-black text-white">FINOVA</h1>

            <p className="text-xs text-slate-400"></p>
          </div>
        </div>

        {/* NAVIGATION */}

        <nav
          className="
              flex-1
              overflow-y-auto
              p-5
              space-y-2"
        >
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => `

                    flex
                    items-center
                    gap-4
                    px-5
                    py-4
                    rounded-2xl
                    transition-all
                    duration-300
                    text-sm
                    font-medium

                    ${
                      isActive
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }

                  `}
              >
                <Icon className="h-5 w-5" />

                {link.name}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* USER */}

      <div className="p-5 border-t border-white/10">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white">
              {authUser?.name?.charAt(0)}
            </div>

            <div>
              <h3 className="font-semibold text-white">{authUser?.name}</h3>

              <p className="text-sm text-slate-400">{authUser?.role}</p>
            </div>
          </div>

          <button
            onClick={logout}
            className="mt-5 w-full rounded-2xl border border-red-500/20 bg-red-500/10 py-3 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
