// import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";

// import Login from "./auth/Login";
// import Register from "./auth/Register";
// import Dashboard from "./pages/Dashboard";
// import AddExpense from "./pages/AddExpense";
// import ExpenseList from "./pages/ExpenseList";
// import AdminFrauds from "./pages/AdminFrauds";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import { getToken } from "./utils/tokenService";
// import Profile from "./pages/Profile";

// function AppWrapper() {
//   const location = useLocation();
//   const token = getToken();

//   // Hide Navbar on login & register
//   const hideNavbar =
//     location.pathname === "/login" ||
//     location.pathname === "/register";

//   return (
//     <>
//       {!hideNavbar && <Navbar />}

//       <Routes>
//         {/* ROOT redirect */}
//         <Route
//           path="/"
//           element={
//             token ? <Navigate to="/dashboard" /> : <Navigate to="/login" />
//           }
//         />

//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/profile" element={<Profile />} />

//         <Route path="/dashboard" element={<Dashboard />} />
//         <Route path="/add-expense" element={<AddExpense />} />
//         <Route path="/expenses" element={<ExpenseList />} />
//         <Route path="/admin/frauds" element={<AdminFrauds />} />
//       </Routes>
//     </>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppWrapper />
//     </BrowserRouter>
//   );
// }

// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   useLocation,
//   Navigate,
// } from "react-router-dom";

// import Login from "./auth/Login";
// import Register from "./auth/Register";

// import Dashboard from "./pages/Dashboard";
// import AddExpense from "./pages/AddExpense";
// import ExpenseList from "./pages/ExpenseList";
// import Profile from "./pages/Profile";

// import AdminFrauds from "./pages/MyFrauds";
// import AdminUsers from "./pages/AdminUsers";
// import AdminUserExpenses from "./pages/AdminUserExpenses";

// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

// import { getToken } from "./utils/tokenService";

// function AppWrapper() {
//   const location = useLocation();
//   const token = getToken();

//   // Hide Navbar & Footer on login/register
//   const hideLayout =
//     location.pathname === "/login" ||
//     location.pathname === "/register";

//   return (
//     <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      
//       {/* Navbar */}
//       {!hideLayout && <Navbar />}

//       {/* Main Content */}
//       <div style={{ flex: 1 }}>
//         <Routes>

//           {/* ROOT */}
//           <Route
//             path="/"
//             element={
//               token ? <Navigate to="/dashboard" /> : <Navigate to="/login" />
//             }
//           />

//           {/* AUTH */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />

//           {/* USER */}
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="/add-expense" element={<AddExpense />} />
//           <Route path="/expenses" element={<ExpenseList />} />
//           <Route path="/profile" element={<Profile />} />

//           {/* ADMIN */}
//           <Route path="/admin/frauds" element={<AdminFrauds />} />
//           <Route path="/admin/users" element={<AdminUsers />} />
//           <Route
//             path="/admin/users/:userId/expenses"
//             element={<AdminUserExpenses />}
//           />

//         </Routes>
//       </div>

//       {/* Footer */}
//       {!hideLayout && <Footer />}
//     </div>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppWrapper />
//     </BrowserRouter>
//   );
// }

// import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";

// import { getToken } from "./utils/tokenService";
// import AdminRoute from "./components/AdminRoute";

// import Login from "./auth/Login";
// import Register from "./auth/Register";

// import Dashboard from "./pages/Dashboard";
// import AddExpense from "./pages/AddExpense";
// import ExpenseList from "./pages/ExpenseList";
// import Profile from "./pages/Profile";
// import AdminFrauds from "./pages/MyFrauds";

// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";

// function AppWrapper() {
//   const location = useLocation();
//   const token = getToken();

//   const hideLayout =
//     location.pathname === "/login" ||
//     location.pathname === "/register";

//   return (
//     <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>

//       {/* Navbar */}
//       {token && !hideLayout && <Navbar />}

//       {/* Main Content */}
//       <div style={{ flex: 1 }}>
//         <Routes>

//           {/* ROOT REDIRECT */}
//           <Route
//             path="/"
//             element={
//               token ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />
//             }
//           />

//           {/* AUTH */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />

//           {/* USER ROUTES */}
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="/profile" element={<Profile />} />
//           <Route path="/add-expense" element={<AddExpense />} />
//           <Route path="/expenses" element={<ExpenseList />} />

//           {/* ADMIN ROUTES */}
//           <Route
//             path="/admin/frauds"
//             element={
//               <AdminRoute>
//                 <AdminFrauds />
//               </AdminRoute>
//             }
//           />

//         </Routes>
//       </div>

//       {/* Footer */}
//       {token && !hideLayout && <Footer />}
//     </div>
//   );
// }

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppWrapper />
//     </BrowserRouter>
//   );
// }
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import { getToken } from "./utils/tokenService";
import AdminRoute from "./components/AdminRoute";

import Login from "./auth/Login";
import Register from "./auth/Register";

import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";
import ExpenseList from "./pages/ExpenseList";
import Profile from "./pages/Profile";
import MyFrauds from "./pages/MyFrauds"; // user frauds
import AdminFrauds from "./pages/AdminFrauds"; // admin frauds

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function AppWrapper() {
  const location = useLocation();
  const token = getToken();

  // hide navbar/footer on auth pages
  const hideLayout =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      
      {/* NAVBAR */}
      {token && !hideLayout && <Navbar />}

      {/* MAIN CONTENT */}
      <div style={{ flex: 1 }}>
        <Routes>

          {/* ROOT */}
          <Route
            path="/"
            element={
              token
                ? <Navigate to="/dashboard" replace />
                : <Navigate to="/login" replace />
            }
          />

          {/* AUTH */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* USER */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/add-expense" element={<AddExpense />} />
          <Route path="/expenses" element={<ExpenseList />} />
          <Route path="/frauds" element={<MyFrauds />} />

          {/* ADMIN */}
          <Route
            path="/admin/frauds"
            element={
              <AdminRoute>
                <AdminFrauds />
              </AdminRoute>
            }
          />

        </Routes>
      </div>

      {/* FOOTER */}
      {token && !hideLayout && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}
