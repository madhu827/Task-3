import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

function AdminDashboard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <div className="ml-62.5 p-10">
        <h1 className="text-5xl font-bold">
          Welcome Admin,
        </h1>

        <h2 className="text-3xl text-blue-400 mt-3">
          {user?.name}
        </h2>
      </div>
    </div>
  );
}

export default AdminDashboard;