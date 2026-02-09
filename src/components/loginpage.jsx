import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // dummy auth
    if (email && password) {
      localStorage.setItem("isAuth", "true");
      navigate("/helpdesk");
        // navigate("/dashboard");

    } else {
      alert("Fill all fields");
    }
  };

  return (
    <div className="min-w-screen h-screen flex items-center justify-center bg-linear-to-br from-blue-500 to-violet-400">
      <form
        onSubmit={handleLogin}
        className=" p-40 rounded-xl w-3xl"
      >
        <h2 className="text-2xl font-bold mb-8 text-center">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-4 rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-4 rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-slate-800 text-white py-2 rounded">
          Login
        </button>

        <p className="text-sm mt-4 text-center font-medium">
          Don't have an account?{" "}
          {/* <Link to="/signup" className=" font-semibold">
            Signup
          </Link> */}
          <Link to="/signup" className="font-semibold p-0.5" style={{color:"black"}}>
                      Sign-up
                    </Link>
        </p>
      </form>
    </div>
  );
}
 