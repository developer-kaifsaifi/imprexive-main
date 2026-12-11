
import { NavLink } from "react-router-dom";
import Favicon from "../Favicon.jsx";
import {
  LayoutDashboard,
  PackagePlus,
  Truck,
  PackageCheck,
  History,
  Boxes,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";

const menuItems = [
  {
    name: "Dashboard",
    path: "/admin/inventory",
    icon: LayoutDashboard,
    end: true,
    roles: ["ADMIN", "INVENTORY_MANAGER", "BUSINESS_HEAD"],
  },
  {
    name: "Stock Entry",
    path: "/admin/inventory/entry",
    icon: PackagePlus,
    roles: ["ADMIN", "INVENTORY_MANAGER"],
  },
  {
    name: "Stock Dispatch",
    path: "/admin/inventory/dispatch",
    icon: Truck,
    roles: ["ADMIN", "INVENTORY_MANAGER"],
  },
  {
    name: "Stock Return",
    path: "/admin/inventory/return",
    icon: PackageCheck,
    roles: ["ADMIN", "INVENTORY_MANAGER"],
  },
  {
    name: "Stock History",
    path: "/admin/inventory/history",
    icon: History,
    roles: ["ADMIN", "INVENTORY_MANAGER", "BUSINESS_HEAD"],
  },
];

export default function InventorySidebar({ open, onClose }) {
  const { user } = useAuth();

  const visibleMenuItems = menuItems.filter((item) =>
    item.roles.includes(user?.role)
  );

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-gray-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl text-white">
              <Favicon />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Imprexive
              </h2>
              <p className="text-xs text-gray-500">
                Inventory Management
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-gray-500 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Workspace
          </p>

          <nav className="space-y-1">
            {visibleMenuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white shadow-md shadow-purple-200"
                        : "text-gray-600 hover:bg-gray-50 hover:text-purple-600"
                    }`
                  }
                >
                  <Icon size={19} />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-gray-100 p-5">
          <p className="text-xs text-gray-400">
            Imprexive Marketing Solution
          </p>
          <p className="mt-1 text-xs font-medium text-gray-600">
            Inventory Panel
          </p>
        </div>
      </aside>
    </>
  );
}
