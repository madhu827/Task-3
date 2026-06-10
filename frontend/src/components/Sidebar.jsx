import {
  FaUsers,
  FaHome,
  FaSignOutAlt,
} from "react-icons/fa";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  useAuth,
} from "../context/AuthContext";

function Sidebar() {
  const navigate =
    useNavigate();

  const {
    logout,
    user,
  } = useAuth();

  const handleLogout =
    () => {
      logout();
      navigate("/");
    };

  return (
    <div className="w-62.5 h-screen bg-slate-900 fixed left-0 top-0 border-r border-slate-800">

      <div className="p-6">

        <h1 className="text-2xl font-bold text-white">
          Admin Panel
        </h1>

      </div>

      <div className="flex flex-col px-4 gap-4">

        <Link
          to={
            user?.role ===
            "admin"
              ? "/admin"
              : "/dashboard"
          }
          className="flex items-center gap-3 text-gray-300 hover:bg-slate-800 p-3 rounded-lg"
        >
          <FaHome />
          Dashboard
        </Link>

        {user?.role ===
          "admin" && (
          <Link
            to="/users"
            className="flex items-center gap-3 text-gray-300 hover:bg-slate-800 p-3 rounded-lg"
          >
            <FaUsers />
            Users
          </Link>
        )}

        <button
          onClick={
            handleLogout
          }
          className="flex items-center gap-3 text-red-400 hover:bg-slate-800 p-3 rounded-lg mt-8"
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>
    </div>
  );
}

export default Sidebar;