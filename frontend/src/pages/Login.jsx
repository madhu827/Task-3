import {
  useState,
} from "react";

import {
  useNavigate,
  Link,
} from "react-router-dom";

import API from "../services/api";

import { useAuth }
  from "../context/AuthContext";

function Login() {
  const navigate =
    useNavigate();

  const { login } =
    useAuth();

  const [form,
    setForm] =
    useState({
      email: "",
      password: "",
    });

  const handleChange =
    (e) => {
      setForm({
        ...form,
        [e.target.name]:
          e.target.value,
      });
    };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        const res =
          await API.post(
            "/auth/login",
            form
          );

        login(res.data);

        if (
          res.data.role ===
          "admin"
        ) {
          navigate(
            "/admin"
          );
        } else {
          navigate(
            "/dashboard"
          );
        }
      } catch (error) {
        alert(
          error.response
            ?.data
            ?.message ||
          "Login failed"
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
          Login
        </h1>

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

        <button
          className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded text-white"
        >
          Login
        </button>

        <p className="text-center text-gray-400 mt-4">
          No account?
          <Link
            to="/register"
            className="text-blue-400 ml-1"
          >
            Register
          </Link>
        </p>

      </form>
    </div>
  );
}

export default Login;