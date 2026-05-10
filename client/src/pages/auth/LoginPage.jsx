import { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

const LoginPage = () => {
  const navigate = useNavigate();

  const {
  setToken,
  setUser,
} = useAuth();
  const [email, setEmail] =
    useState("");

  const [
    password,
    setPassword,
  ] = useState("");

  const handleLogin =
    async (e) => {
      e.preventDefault();

      try {
        const response =
          await axios.post(
            "http://localhost:5000/api/auth/login",
            {
              email,
              password,
            }
          );

        const token =
          response.data.token;

        localStorage.setItem(
          "token",
          token
        );

        setToken(token);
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
        console.log(error);
        alert("Login failed. Please check your credentials.");
      }
    };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">

      <form
        onSubmit={handleLogin}
        className="bg-slate-900 border border-slate-800 rounded-2xl p-8 w-[400px]"
      >

        <h1 className="text-3xl font-bold mb-8 text-center">
          Login
        </h1>

        <div className="space-y-5">

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none"
          />

          <button className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 py-3 rounded-xl font-semibold">

            Login

          </button>

        </div>

      </form>

    </div>
  );
};

export default LoginPage;