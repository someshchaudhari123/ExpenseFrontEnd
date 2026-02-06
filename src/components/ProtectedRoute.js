import { Navigate, Outlet } from "react-router-dom";
import { getToken } from "../utils/tokenService";

function ProtectedRoute() {
  const token = getToken();
  return token ? <Outlet /> : <Navigate to="/" />;
}

export default ProtectedRoute;
