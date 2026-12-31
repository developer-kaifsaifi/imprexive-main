
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ServiceNowLandingPage from "./pages/ServiceNow/ServiceNowLandingPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/campaign/servicenow" replace />}
        />

        <Route
          path="/campaign/servicenow"
          element={<ServiceNowLandingPage />}
        />

        {/* Future campaign landing pages */}
        {/* <Route path="/campaign/another-campaign" element={<AnotherCampaign />} /> */}

        <Route
          path="*"
          element={
            <main className="flex min-h-screen items-center justify-center bg-[#071B32] text-white">
              <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
            </main>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
