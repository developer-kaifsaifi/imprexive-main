
import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import CampaignSidebar from "./CampaignSidebar.jsx";
import CampaignHeader from "./CampaignHeader.jsx";
import AuthenticatedNavbar from "../../../components/AuthenticatedNavbar.jsx";

const pageTitles = {
  "/admin/campaign": "Dashboard",
  "/admin/campaign/campaigns": "Campaigns",
  "/admin/campaign/create": "Create Campaign",
  "/admin/campaign/registrations": "Registrations",
};

export default function CampaignLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const title = pageTitles[location.pathname] || "Campaign Management";

  return (
    <div className="min-h-screen bg-[#f7f7fb]">
      <AuthenticatedNavbar />

      <CampaignSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen lg:pl-64">
        <CampaignHeader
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
