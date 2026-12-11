
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "./pages/MainLayout.jsx";
import About from "./pages/About.jsx";
import MeetOurTeam from "./components/MeetOurTeam.jsx";
import Services from "./components/Services.jsx";
import ExperiencePage from "./pages/ExperiencePage.jsx";
import Contact from "./sections/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import HomePageSkeleton from "./components/HomePageSkeleton.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Privacy from "./components/Privacy.jsx";
import Terms from "./components/Terms.jsx";
import Login from "./pages/Login.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

import InventoryLayout from "./pages/Inventory/InventoryLayout.jsx";
import InventoryDashboard from "./pages/Inventory/InventoryDashboard.jsx";
import StockEntry from "./pages/Inventory/StockEntry.jsx";
import StockDispatch from "./pages/Inventory/StockDispatch.jsx";
import StockReturn from "./pages/Inventory/StockReturns.jsx";
import StockHistory from "./pages/Inventory/StockHistory.jsx";

import Courier from "./pages/Courier.jsx";
import ProtectedRoute from "./components/Auth/ProtectedRoute.jsx";
import LaunchIntro from "./components/LaunchIntro.jsx";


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

const HomeLayout = lazy(() => import("./pages/HomeLayout.jsx"));

export default function App() {
  return (
    <>
     <LaunchIntro/>
      <ScrollToTop />
      <CustomCursor />

      <Routes>
        {/* Main Website */}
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
          <Route path="/team" element={<MeetOurTeam />} />
          <Route path="/login" element={<Login />} />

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

<Route
  path="/admin"
  element={
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AdminDashboard />
    </ProtectedRoute>
  }
/>


        {/* Inventory */}
        <Route
          path="/admin/inventory"
          element={
            <ProtectedRoute allowedRoles={INVENTORY_VIEW_ROLES}>
              <InventoryLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<InventoryDashboard />} />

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

          <Route path="history" element={<StockHistory />} />
        </Route>
      </Routes>
    </>
  );
}
