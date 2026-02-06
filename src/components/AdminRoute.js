import { Navigate } from "react-router-dom";
import { getToken } from "../utils/tokenService";

function AdminRoute({ children }) {
  const token = getToken();
  const role = localStorage.getItem("role"); // saved at login

  // not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // logged in but not admin
  if (role !== "ADMIN") {
    return <Navigate to="/dashboard" replace />;
  }

  // admin allowed
  return children;
}

export default AdminRoute;
