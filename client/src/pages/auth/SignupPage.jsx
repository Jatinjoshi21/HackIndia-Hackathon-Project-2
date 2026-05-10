import { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

const SignupPage = () => {
  const navigate = useNavigate();

  const {
  setToken,
  setUser,
} = useAuth();

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
      role: "student",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  

 const handleSignup =
  async (e) => {
    e.preventDefault();

    try {
      const response =
        await axios.post(
          "http://localhost:5000/api/auth/signup",
          formData
        );

        setToken(
  response.data.token
);

setUser(
  response.data.user
);

      const role =
        response.data.user.role;

      if (role === "recruiter") {
        navigate("/recruiter");
      } else {
        navigate("/dashboard");
      }

    } catch (error) {
      console.log(
        error?.response?.data ||
        error.message
      );
      alert("Account already exists or invalid data. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">

      <form
        onSubmit={handleSignup}
        className="bg-slate-900 border border-slate-800 rounded-2xl p-8 w-[450px]"
      >

        <h1 className="text-3xl font-bold mb-8 text-center">
          Signup
        </h1>

        <div className="space-y-5">

          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={
              handleChange
            }
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={
              handleChange
            }
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={
              handleChange
            }
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none"
          />

          <select
            name="role"
            onChange={
              handleChange
            }
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none"
          >

            <option value="student">
              Student
            </option>

            <option value="recruiter">
              Recruiter
            </option>

          </select>

          <button className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 py-3 rounded-xl font-semibold">

            Signup

          </button>

        </div>

      </form>

    </div>
  );
};

export default SignupPage;