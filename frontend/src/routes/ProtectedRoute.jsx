import { Navigate, Outlet } from "react-router-dom";
import { getUser } from "../api/auth";

// Only a logged-in user with the right role can enter
export default function ProtectedRoute({ role }) {
  const token = localStorage.getItem("token");
  const user = getUser();

  if (!token || user?.role !== role) {
    return <Navigate to={role === "admin" ? "/admin/login" : "/login"} replace />;
  }
  return <Outlet />;
}
