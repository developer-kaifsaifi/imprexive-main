
import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import InventorySidebar from "../../components/Inventory/InventorySidebar.jsx";
import InventoryHeader from "../../components/Inventory/InventoryHeader.jsx";
import AuthenticatedNavbar from "../../components/AuthenticatedNavbar.jsx";

const pageTitles = {
  "/admin/inventory": "Dashboard",
  "/admin/inventory/entry": "Stock Entry",
  "/admin/inventory/dispatch": "Stock Dispatch",
  "/admin/inventory/return": "Stock Return",
  "/admin/inventory/history": "Stock History",
};

export default function InventoryLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const title = pageTitles[location.pathname] || "Inventory";

  return (
    <div className="min-h-screen bg-[#f7f7fb]">

      <AuthenticatedNavbar />

      <InventorySidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen lg:pl-64">
        <InventoryHeader
          title={title}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
