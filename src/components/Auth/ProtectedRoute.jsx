
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const getRoleHome = (role) => {
  if (role === "COURIER_MANAGER") {
    return "/admin/courier";
  }

  return "/admin/inventory";
};

export default function ProtectedRoute({
  children,
  allowedRoles,
}) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F7FB]">
        <p className="text-sm font-medium text-gray-500">
          Checking authentication...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={getRoleHome(user.role)} replace />;
  }

  return children;
}
