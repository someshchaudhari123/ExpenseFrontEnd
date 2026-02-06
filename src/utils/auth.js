// import jwtDecode from "jwt-decode";

// export const isAdmin = () => {
//   const token = localStorage.getItem("token");
//   if (!token) return false;

//   const decoded = jwtDecode(token);
//   return decoded.role === "ADMIN";
// };
// src/utils/auth.js
import { jwtDecode } from "jwt-decode";

export const getUserRole = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);
    return decoded.role; // must match backend
  } catch {
    return null;
  }
};

export const isAdmin = () => getUserRole() === "ADMIN";
