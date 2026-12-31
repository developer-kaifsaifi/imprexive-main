
import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

// Main Website
import CampaignList from "./modules/campaign/admin/CampaignList.jsx";
import CreateCampaign from "./modules/campaign/admin/CreateCampaign.jsx";
import MainLayout from "./pages/MainLayout.jsx";
import About from "./pages/About.jsx";
import Services from "./components/Services.jsx";
import ExperiencePage from "./pages/ExperiencePage.jsx";
import Contact from "./sections/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import HomePageSkeleton from "./components/HomePageSkeleton.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Privacy from "./components/Privacy.jsx";
import Terms from "./components/Terms.jsx";
import Login from "./pages/Login.jsx";

// Admin
import AdminDashboard from "./pages/AdminDashboard.jsx";
import ProtectedRoute from "./components/Auth/ProtectedRoute.jsx";

// Inventory
import InventoryLayout from "./pages/Inventory/InventoryLayout.jsx";
import InventoryDashboard from "./pages/Inventory/InventoryDashboard.jsx";
import StockEntry from "./pages/Inventory/StockEntry.jsx";
import StockDispatch from "./pages/Inventory/StockDispatch.jsx";
import StockReturn from "./pages/Inventory/StockReturns.jsx";
import StockHistory from "./pages/Inventory/StockHistory.jsx";

// Courier
import Courier from "./pages/Courier.jsx";

// Campaign
import CampaignLayout from "./modules/campaign/admin/CampaignLayout.jsx";
import CampaignDashboard from "./modules/campaign/admin/CampaignDashboard.jsx";
import CampaignDetails from "./modules/campaign/admin/CampaignDetails.jsx";
import EditCampaign from "./modules/campaign/admin/EditCampaign.jsx";
import Registrations from "./modules/campaign/admin/Registrations.jsx";

// Public Campaign Landing Page
import ServiceNowLandingPage from "./modules/campaign/public/ServiceNowLandingPage.jsx";

// Global Components
import LaunchIntro from "./components/LaunchIntro.jsx";
import SmoothCursor from "./components/ui/smooth-cursor.jsx";

// Role Permissions
const INVENTORY_VIEW_ROLES = [
  "ADMIN",
  "INVENTORY_MANAGER",
  "BUSINESS_HEAD",
];

const INVENTORY_MANAGE_ROLES = [
  "ADMIN",
  "INVENTORY_MANAGER",
];

const COURIER_ROLES = [
  "ADMIN",
  "BUSINESS_HEAD",
  "COURIER_MANAGER",
];

const CAMPAIGN_ROLES = [
  "ADMIN",
  "BUSINESS_HEAD",
];

// Lazy Loading
const HomeLayout = lazy(() => import("./pages/HomeLayout.jsx"));

export default function App() {
  const location = useLocation();

  // Standalone campaign landing page detection
  const isCampaignPage = location.pathname.startsWith("/campaign/");

  return (
    <>
      {/* IMPREXIVE Global Components */}
      {!isCampaignPage && <LaunchIntro />}

      {!isCampaignPage && <ScrollToTop />}

      {!isCampaignPage && <SmoothCursor />}

      <Routes>

        {/* =========================================
            MAIN WEBSITE
        ========================================= */}

        <Route element={<MainLayout />}>

          <Route
            path="/"
            element={
              <Suspense fallback={<HomePageSkeleton />}>
                <HomeLayout />
              </Suspense>
            }
          />

          <Route path="/about" element={<About />} />

          <Route path="/services" element={<Services />} />

          <Route path="/experience" element={<ExperiencePage />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/privacy" element={<Privacy />} />

          <Route path="/terms" element={<Terms />} />

          <Route path="/login" element={<Login />} />

          {/* Courier */}
          <Route
            path="/admin/courier"
            element={
              <ProtectedRoute allowedRoles={COURIER_ROLES}>
                <Courier />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />

        </Route>

        {/* =========================================
            ADMIN DASHBOARD
        ========================================= */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* =========================================
            CAMPAIGN MODULE
            ADMIN + BUSINESS_HEAD
        ========================================= */}

        <Route
          path="/admin/campaign"
          element={
            <ProtectedRoute allowedRoles={CAMPAIGN_ROLES}>
              <CampaignLayout />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={<CampaignDashboard />}
          />

          <Route
            path="campaigns"
            element={<CampaignList />}
          />

          <Route
            path="create"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <CreateCampaign />
              </ProtectedRoute>
            }
          />

          <Route
            path="campaigns/:id/edit"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <EditCampaign />
              </ProtectedRoute>
            }
          />

          <Route
            path="registrations"
            element={<Registrations />}
          />

          <Route
            path="campaigns/:id"
            element={<CampaignDetails />}
          />

        </Route>

        {/* =========================================
            INVENTORY MODULE
        ========================================= */}

        <Route
          path="/admin/inventory"
          element={
            <ProtectedRoute allowedRoles={INVENTORY_VIEW_ROLES}>
              <InventoryLayout />
            </ProtectedRoute>
          }
        >

          <Route
            index
            element={<InventoryDashboard />}
          />

          <Route
            path="entry"
            element={
              <ProtectedRoute allowedRoles={INVENTORY_MANAGE_ROLES}>
                <StockEntry />
              </ProtectedRoute>
            }
          />

          <Route
            path="dispatch"
            element={
              <ProtectedRoute allowedRoles={INVENTORY_MANAGE_ROLES}>
                <StockDispatch />
              </ProtectedRoute>
            }
          />

          <Route
            path="return"
            element={
              <ProtectedRoute allowedRoles={INVENTORY_MANAGE_ROLES}>
                <StockReturn />
              </ProtectedRoute>
            }
          />

          <Route
            path="history"
            element={<StockHistory />}
          />

        </Route>

        {/* =========================================
            STANDALONE PUBLIC CAMPAIGN LANDING PAGE
            No IMPREXIVE Header / Footer / Cursor
        ========================================= */}

        <Route
          path="/campaign/:slug"
          element={<ServiceNowLandingPage />}
        />

      </Routes>
    </>
  );
}
