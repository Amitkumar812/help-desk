import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    console.log("User Registered:", form);
    alert("Signup successful");
    navigate("/");
  };

  return (
     <div className="w-screen h-screen flex items-center justify-center bg-linear-to-br from-blue-500 to-violet-400">
      <form
        onSubmit={handleSignup}
        className=" p-40 rounded-xl w-3xl"
      >
        <h2 className="text-2xl font-bold mb-8 text-center">Signup</h2>

        <input
          type="text"
          placeholder="Name"
          className="w-full border p-2 mb-4 rounded"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-4 rounded"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-4 rounded"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button className="w-full bg-slate-800 text-white py-2 rounded">
          Signup
        </button>

        <p className="text-sm mt-4 text-center font-medium">
          Already have an account? {"  "}
          <Link to="/" className="font-semibold p-0.5" style={{color:"black"}}>
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
