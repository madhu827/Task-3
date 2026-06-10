import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import EditUser
from "./pages/EditUser";

import Login
from "./pages/Login";

import Register
from "./pages/Register";

import Dashboard
from "./pages/Dashboard";

import AdminDashboard
from "./pages/AdminDashboard";

import Users
from "./pages/Users";

import ProtectedRoute
from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/edit-user/:id"
          element={
        <ProtectedRoute
          adminOnly
        >
        <EditUser />
        </ProtectedRoute>
         }
        />

        <Route
          path="/register"
          element={
            <Register />
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute
              adminOnly
            >
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/users"
          element={
            <ProtectedRoute
              adminOnly
            >
              <Users />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;