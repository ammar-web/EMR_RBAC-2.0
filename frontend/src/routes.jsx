import { Routes, Route, Navigate } from "react-router-dom";
import EditHospitalAdmin from "./pages/PlatformAdmin/EditHospitalAdmin";
import ChangePassword from "./pages/HospitalAdmin/ChangePassword";

import PlatformLogin from "./pages/PlatformAdmin/Login";
import PlatformDashboard from "./pages/PlatformAdmin/Dashboard";
import CreateHospital from "./pages/PlatformAdmin/CreateHospital";
import CreateHospitalAdmin from "./pages/PlatformAdmin/CreateHospitalAdmin";
import ViewHospitals from "./pages/PlatformAdmin/ViewHospitals";
import ViewHospitalAdmins from "./pages/PlatformAdmin/ViewHospitalAdmins";

import HospitalLogin from "./pages/HospitalAdmin/Login";
import HospitalDashboard from "./pages/HospitalAdmin/Dashboard";
import CreateDoctor from "./pages/HospitalAdmin/CreateDoctor";
import ViewDoctors from "./pages/HospitalAdmin/ViewDoctors";
import DeleteDoctors from "./pages/HospitalAdmin/DeleteDoctors";

import ProtectedRoute from "./components/ProtectedRoute";
import NotFound from "./pages/NotFound";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/platform-admin" />} />

      {/* Public */}
      <Route path="/platform-admin" element={<PlatformLogin />} />
      <Route path="/hospital-admin" element={<HospitalLogin />} />

      {/* Platform Admin */}
      <Route
        path="/platform-dashboard"
        element={
          <ProtectedRoute role="platform-admin">
            <PlatformDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/create-hospital"
        element={
          <ProtectedRoute role="platform-admin">
            <CreateHospital />
          </ProtectedRoute>
        }
      />

      <Route
        path="/create-hospital-admin"
        element={
          <ProtectedRoute role="platform-admin">
            <CreateHospitalAdmin />
          </ProtectedRoute>
        }
      />

      <Route
        path="/view-hospitals"
        element={
          <ProtectedRoute role="platform-admin">
            <ViewHospitals />
          </ProtectedRoute>
        }
      />

      <Route
        path="/view-hospital-admins"
        element={
          <ProtectedRoute role="platform-admin">
            <ViewHospitalAdmins />
          </ProtectedRoute>
        }
      />

      <Route
  path="/edit-hospital-admin/:id"
  element={
    <ProtectedRoute role="platform-admin">
      <EditHospitalAdmin />
    </ProtectedRoute>
  }
/>

      {/* Hospital Admin */}


            <Route
            path="/change-password"
        element={
            <ProtectedRoute role="hospital-admin">
            <ChangePassword />
            </ProtectedRoute>
        }
        />

      <Route
        path="/hospital-dashboard"
        element={
          <ProtectedRoute role="hospital-admin">
            <HospitalDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/create-doctor"
        element={
          <ProtectedRoute role="hospital-admin">
            <CreateDoctor />
          </ProtectedRoute>
        }
      />

      <Route
        path="/view-doctors"
        element={
          <ProtectedRoute role="hospital-admin">
            <ViewDoctors />
          </ProtectedRoute>
        }
      />

      <Route
        path="/delete-doctors"
        element={
          <ProtectedRoute role="hospital-admin">
            <DeleteDoctors />
          </ProtectedRoute>
        }
      />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;