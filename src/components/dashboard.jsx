import React from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const user = {
    name: "Rahul Verma",
    enrollment: "CSVTU2021CSE123",
    roll: "21CSE045",
    photo:
      "https://i.pravatar.cc/150?img=12", // dummy profile photo
  };

  return (
    <div className="h-screen w-screen bg-linear-to-br from-blue-500 to-violet-400 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800 text-white hidden md:block">
        <div className="p-6 text-xl font-bold border-b border-slate-700">
          CSVTU Portal
        </div>
        <nav className="p-4 space-y-2">
          <a className="block px-4 py-2 rounded bg-slate-700" onClick={() => navigate("/dashboard")}>
            Dashboard</a>
          <a className="block px-4 py-2 rounded hover:bg-slate-700 cursor-pointer" onClick={() => navigate("/helpdesk")}>
            Help Desk
          </a>
          <a className="block px-4 py-2 rounded hover:bg-slate-700" onClick={() => navigate("/mygrievance")}>
            My Grievances
          </a>
          <a
            className="block px-4 py-2 rounded hover:bg-slate-700 cursor-pointer"
            onClick={() => {
              localStorage.removeItem("isAuth");
              navigate("/");
            }}
          >
            Logout
          </a>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold text-white mb-6">
          Student Dashboard
        </h1>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 max-w-xl">
          <div className="flex items-center text-amber-300  gap-6">
            {/* Profile Photo */}
            <img
              src={user.photo}
              alt="profile"
              className="w-24 h-24 rounded-full border-4 border-blue-500"
            />

            {/* Info */}
            <div>
              <h2 className="text-xl font-bold">{user.name}</h2>
              <p className="text-slate-600">
                Enrollment No:{" "}
                <span className="font-semibold">
                  {user.enrollment}
                </span>
              </p>
              <p className="text-slate-600">
                Roll No:{" "}
                <span className="font-semibold">{user.roll}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-teal-100 p-6 rounded-xl shadow">
            <h3 className="font-bold text-lg text-black">Raise Grievance</h3>
            <p className="text-sm mt-2 text-black">
              Submit academic or exam related issues
            </p>
            <button
              onClick={() => navigate("/helpdesk")}
              className="mt-4 bg-slate-800 text-white px-4 py-2 rounded"
            >
              Go
            </button>
          </div>

          <div className="bg-teal-100 p-6 rounded-xl shadow">
            <h3 className="font-bold text-black text-lg">My Grievances</h3>
            <p className="text-sm text-black mt-2">
              Track your submitted grievances
            </p>
            <button
              onClick={() => navigate("/mygrivance")}
              className="mt-4 bg-slate-800 text-white px-4 py-2 rounded"
            >
              Go
            </button>
          </div>

          <div className="bg-teal-100 p-6 rounded-xl shadow">
            <h3 className="font-bold text-lg text-black">Profile</h3>
            <p className="text-sm mt-2 text-black">
              View and manage profile details
            </p>
            <button
              onClick={() => navigate('/dashboard')}
              className="mt-4 bg-slate-800 text-white px-4 py-2 rounded">
                Go
              
            </button>
            
          </div>
        </div>
      </main>
    </div>
  );
}
