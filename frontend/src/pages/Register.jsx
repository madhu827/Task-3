import {
  useState,
} from "react";

import {
  useNavigate,
  Link,
} from "react-router-dom";

import API from "../services/api";

function Register() {
  const navigate =
    useNavigate();

  const [form,
    setForm] =
    useState({
      name: "",
      email: "",
      password: "",
      profilePic:
        null,
    });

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
          "password",
          form.password
        );

        formData.append(
          "profilePic",
          form.profilePic
        );

        await API.post(
          "/auth/register",
          formData
        );

        alert(
          "Registration Successful"
        );

        navigate("/");
      } catch (error) {
        alert(
          error.response
            ?.data
            ?.message ||
          "Register failed"
        );
      }
    };

  return (
    <div className="h-screen flex justify-center items-center bg-slate-950">

      <form
        onSubmit={
          handleSubmit
        }
        className="bg-slate-900 p-8 rounded-xl shadow-xl w-100"
      >

        <h1 className="text-3xl font-bold text-center mb-6 text-white">
          Register
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={
            handleChange
          }
          className="w-full p-3 rounded bg-slate-800 text-white mb-4"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={
            handleChange
          }
          className="w-full p-3 rounded bg-slate-800 text-white mb-4"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={
            handleChange
          }
          className="w-full p-3 rounded bg-slate-800 text-white mb-4"
        />

        <input
          type="file"
          onChange={
            handleFile
          }
          className="w-full text-white mb-4"
        />

        <button
          className="w-full bg-green-600 hover:bg-green-700 p-3 rounded text-white"
        >
          Register
        </button>

        <p className="text-center text-gray-400 mt-4">
          Already have
          account?

          <Link
            to="/"
            className="text-blue-400 ml-1"
          >
            Login
          </Link>
        </p>

      </form>
    </div>
  );
}

export default Register;