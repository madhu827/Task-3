import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");
      setUsers(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch users");
    }
  };

  const deleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/users/${id}`);

      setUsers(
        users.filter(
          (user) => user._id !== id
        )
      );

      alert(
        "User deleted successfully"
      );
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(
    (user) =>
      user.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        ) ||
      user.email
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <div className="ml-62.5 p-10">
        <h1 className="text-4xl font-bold mb-8">
          Users Management
        </h1>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full mb-6 p-3 rounded-lg bg-slate-900 border border-slate-800 text-white outline-none"
        />

        {/* Table */}
        <div className="bg-slate-900 rounded-xl overflow-hidden shadow-lg">
          <table className="w-full">
            <thead className="bg-slate-800">
              <tr>
                <th className="p-4 text-left">
                  Profile
                </th>

                <th className="p-4 text-left">
                  Name
                </th>

                <th className="p-4 text-left">
                  Email
                </th>

                <th className="p-4 text-left">
                  Role
                </th>

                <th className="p-4 text-left">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length >
              0 ? (
                filteredUsers.map(
                  (user) => (
                    <tr
                      key={
                        user._id
                      }
                      className="border-b border-slate-800 hover:bg-slate-800 transition"
                    >
                      {/* Profile Image */}
                      <td className="p-4">
                        <img
                          src={`http://localhost:5000/${user.profilePic}`}
                          alt="Profile"
                          className="w-12 h-12 rounded-full object-cover border border-slate-700"
                        />
                      </td>

                      {/* Name */}
                      <td className="p-4">
                        {user.name}
                      </td>

                      {/* Email */}
                      <td className="p-4">
                        {user.email}
                      </td>

                      {/* Role */}
                      <td className="p-4 capitalize">
                        <span
                          className={`px-3 py-1 rounded-full text-sm ${
                            user.role ===
                            "admin"
                              ? "bg-green-600"
                              : "bg-blue-600"
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="p-4 flex gap-3">
                        <button
                          onClick={() =>
                            navigate(
                              `/edit-user/${user._id}`
                            )
                          }
                          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            deleteUser(
                              user._id
                            )
                          }
                          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  )
                )
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center p-8 text-gray-400"
                  >
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Users;