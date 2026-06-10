import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import API from "../services/api";
import Sidebar from "../components/Sidebar";

function EditUser() {
  const { id } =
    useParams();

  const navigate =
    useNavigate();

  const [form,
    setForm] =
    useState({
      name: "",
      email: "",
      role: "user",
      profilePic:
        null,
    });

  const fetchUser =
    async () => {
      try {
        const res =
          await API.get(
            `/users/${id}`
          );

        setForm({
          name:
            res.data
              .name,
          email:
            res.data
              .email,
          role:
            res.data
              .role,
        });
      } catch (error) {
        console.log(
          error
        );
      }
    };

  useEffect(() => {
    fetchUser();
  }, []);

  const handleChange =
    (e) => {
      setForm({
        ...form,
        [e.target.name]:
          e.target.value,
      });
    };

  const handleFile =
    (e) => {
      setForm({
        ...form,
        profilePic:
          e.target.files[0],
      });
    };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        const formData =
          new FormData();

        formData.append(
          "name",
          form.name
        );

        formData.append(
          "email",
          form.email
        );

        formData.append(
          "role",
          form.role
        );

        if (
          form.profilePic
        ) {
          formData.append(
            "profilePic",
            form.profilePic
          );
        }

        await API.put(
          `/users/${id}`,
          formData
        );

        alert(
          "User updated successfully"
        );

        navigate(
          "/users"
        );
      } catch (error) {
        console.log(
          error
        );

        alert(
          "Update failed"
        );
      }
    };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <div className="ml-62.5 p-10">

        <h1 className="text-4xl font-bold mb-8">
          Edit User
        </h1>

        <form
          onSubmit={
            handleSubmit
          }
          className="bg-slate-900 p-8 rounded-xl w-125"
        >

          <input
            type="text"
            name="name"
            value={
              form.name
            }
            onChange={
              handleChange
            }
            placeholder="Name"
            className="w-full p-3 rounded bg-slate-800 mb-4"
          />

          <input
            type="email"
            name="email"
            value={
              form.email
            }
            onChange={
              handleChange
            }
            placeholder="Email"
            className="w-full p-3 rounded bg-slate-800 mb-4"
          />

          <select
            name="role"
            value={
              form.role
            }
            onChange={
              handleChange
            }
            className="w-full p-3 rounded bg-slate-800 mb-4"
          >
            <option value="user">
              User
            </option>

            <option value="admin">
              Admin
            </option>

          </select>

          <input
            type="file"
            onChange={
              handleFile
            }
            className="mb-4"
          />

          <button className="bg-blue-600 px-6 py-3 rounded hover:bg-blue-700">
            Update User
          </button>

        </form>
      </div>
    </div>
  );
}

export default EditUser;