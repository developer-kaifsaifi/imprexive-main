
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  LayoutDashboard,
  Package,
  Truck,
  Megaphone,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AuthenticatedNavbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const navigate = useNavigate();

  if (!user) return null;

  const role = user.role;

  const links = [
    ...(role === "ADMIN"
      ? [{ name: "Admin Dashboard", path: "/admin", icon: LayoutDashboard }]
      : []),

    ...(["ADMIN", "INVENTORY_MANAGER", "BUSINESS_HEAD"].includes(role)
      ? [{ name: "Inventory", path: "/admin/inventory", icon: Package }]
      : []),

    ...(["ADMIN", "BUSINESS_HEAD", "COURIER_MANAGER"].includes(role)
      ? [{ name: "Courier", path: "/admin/courier", icon: Truck }]
      : []),
  ];

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await logout();
    } catch {
      // Local session is cleared by AuthContext.
    } finally {
      navigate("/login", { replace: true });
      setOpen(false);
      setLoggingOut(false);
    }
  };

  return (
    <div className="fixed right-5 top-5 z-[100]">
      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 shadow-md hover:bg-gray-50"
      >
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>

      {open && (
        <>
          <button
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
            className="fixed inset-0 -z-10 cursor-default"
          />

          <div className="absolute right-0 mt-3 w-64 rounded-2xl border border-gray-100 bg-white p-3 shadow-xl">

            {/* User Information */}
            <div className="border-b border-gray-100 px-3 py-3">
              <p className="font-semibold text-gray-900">
                {user.name}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {role.replaceAll("_", " ")}
              </p>
            </div>

            {/* Navigation Links */}
            <nav className="space-y-1 py-3">
              {links.map((link) => {
                const Icon = link.icon;

                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    end={link.path === "/admin"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium ${
                        isActive
                          ? "bg-purple-50 text-purple-700"
                          : "text-gray-600 hover:bg-gray-50"
                      }`
                    }
                  >
                    <Icon size={18} />
                    {link.name}
                  </NavLink>
                );
              })}

              {role === "ADMIN" && (
                <div className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-400">
                  <Megaphone size={18} />
                  Campaign
                  <span className="ml-auto text-[10px] font-semibold text-orange-500">
                    SOON
                  </span>
                </div>
              )}
            </nav>

            {/* Logout */}
            <div className="border-t border-gray-100 pt-3">
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
              >
                <LogOut size={18} className="shrink-0" />
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            </div>

          </div>
        </>
      )}
    </div>
  );
}
