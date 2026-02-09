// import React from "react";

// export default function MyGrievance() {
//   const grievances = [
//     {
//       id: 1,
//       type: "Marksheet",
//       subject: "Final year marksheet not received",
//       status: "Pending",
//       date: "12 Jan 2026",
//     },
//     {
//       id: 2,
//       type: "Exam Form",
//       subject: "Exam form payment deducted",
//       status: "Resolved",
//       date: "05 Jan 2026",
//     },
//   ];

//   return (
//     <div className="h-screen w-screen bg-linear-to-br from-blue-500 to-violet-400">

//       {/* Sidebar */}
//       <aside className="w-64 bg-slate-800 text-white hidden md:block">
//         <div className="p-6 text-xl font-bold border-b border-slate-700">
//           CSVTU Portal
//         </div>
//         <nav className="p-4 space-y-2">
//           <a className="block px-4 py-2 rounded bg-slate-700" onClick={() => navigate("/dashboard")}>
//             Dashboard</a>
//           <a className="block px-4 py-2 rounded hover:bg-slate-700 cursor-pointer" onClick={() => navigate("/helpdesk")}>
//             Help Desk
//           </a>
//           <a className="block px-4 py-2 rounded hover:bg-slate-700" onClick={() => navigate("/mygrievance")}>
//             My Grievances
//           </a>
//           <a
//             className="block px-4 py-2 rounded hover:bg-slate-700 cursor-pointer"
//             onClick={() => {
//               localStorage.removeItem("isAuth");
//               navigate("/");
//             }}
//           >
//             Logout
//           </a>
//         </nav>
//       </aside>

      
      
//       {/* Main Content */}
//       <main className="flex-1 p-6">
//         {/* Header */}
//         <div className="bg-white rounded-xl shadow-2xl p-6 mb-6">
//           <h1 className="text-2xl font-bold text-slate-800">
//             My Grievances
//           </h1>
//           <p className="text-sm text-slate-600">
//             Track status of your submitted grievances
//           </p>
//         </div>

//         {/* Table */}
//         <div className="bg-amber-100 rounded-xl shadow-2xl p-6 overflow-x-auto">
//           <table className="w-full border-collapse">
//             <thead>
//               <tr className="bg-slate-800 text-white">
//                 <th className="p-3 text-left">#</th>
//                 <th className="p-3 text-left">Problem Type</th>
//                 <th className="p-3 text-left">Subject</th>
//                 <th className="p-3 text-left">Date</th>
//                 <th className="p-3 text-left">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {grievances.map((item, index) => (
//                 <tr
//                   key={item.id}
//                   className="border-b hover:bg-slate-100"
//                 >
//                   <td className="p-3">{index + 1}</td>
//                   <td className="p-3">{item.type}</td>
//                   <td className="p-3">{item.subject}</td>
//                   <td className="p-3">{item.date}</td>
//                   <td className="p-3">
//                     <span
//                       className={`px-3 py-1 rounded-full text-sm font-semibold
//                         ${
//                           item.status === "Resolved"
//                             ? "bg-green-100 text-green-700"
//                             : "bg-yellow-100 text-yellow-700"
//                         }`}
//                     >
//                       {item.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           {/* Empty State */}
//           {grievances.length === 0 && (
//             <p className="text-center text-slate-500 mt-4">
//               No grievances found
//             </p>
//           )}
//         </div>
//       </main>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


export default function MyGrievance() {
  // const navigate = useNavigate();
  const navigate = useNavigate();
const [grievances, setGrievances] = useState([]);

useEffect(() => {
  const storedGrievances =
    JSON.parse(localStorage.getItem("grievances")) || [];
  setGrievances(storedGrievances);
}, []);


  // const grievances = [
  //   {
  //     id: 1,
  //     type: "Marksheet",
  //     subject: "Final year marksheet not received",
  //     status: "Pending",
  //     date: "12 Jan 2026",
  //   },
  //   {
  //     id: 2,
  //     type: "Exam Form",
  //     subject: "Exam form payment deducted",
  //     status: "Resolved",
  //     date: "05 Jan 2026",
  //   },
  // ];




  return (
    <div className="h-screen w-screen bg-linear-to-br from-blue-500 to-violet-400 flex">
      
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800 text-white hidden md:block">
        <div className="p-6 text-xl font-bold border-b border-slate-700">
          CSVTU Portal
        </div>
        <nav className="p-4 space-y-2">
          <a
            onClick={() => navigate("/dashboard")}
            className="block px-4 py-2 rounded hover:bg-slate-700 cursor-pointer"
          >
            Dashboard
          </a>
          <a
            onClick={() => navigate("/helpdesk")}
            className="block px-4 py-2 rounded hover:bg-slate-700 cursor-pointer"
          >
            Help Desk
          </a>
          <a
            className="block px-4 py-2 rounded bg-slate-700 cursor-pointer"
          >
            My Grievances
          </a>
          <a
            onClick={() => {
              localStorage.removeItem("isAuth");
              navigate("/");
            }}
            className="block px-4 py-2 rounded hover:bg-slate-700 cursor-pointer"
          >
            Logout
          </a>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold text-white mb-6">
          My Grievances
        </h1>

        {/* Table Card */}
        <div className="bg-linear-0 rounded-2xl shadow-lg p-6 overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-800 text-white">
                <th className="p-3 text-left">#</th>
                <th className="p-3 text-left">Problem Type</th>
                <th className="p-3 text-left">Subject</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {grievances.map((item, index) => (
                <tr
                  key={item.id}
                  className="border-b hover:bg-black"
                >
                  <td className="p-3">{index + 1}</td>
                  <td className="p-3">{item.type}</td>
                  <td className="p-3">{item.subject}</td>
                  <td className="p-3">{item.date}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        item.status === "Resolved"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {grievances.length === 0 && (
            <p className="text-center text-slate-500 mt-4">
              No grievances found
            </p>
          )}
        </div>
      </main>
    </div>
  );
}

