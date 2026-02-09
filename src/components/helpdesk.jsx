// import React, {useState} from "react";

// export default function HelpDesk() {
//   const [formData, setFormData]= useState({ 
//     problemType:"",
//     semester:"",
//     subject:"",
//     details:"",
//   });

//   const handlechange =(e)=> {
//     setFormData({formData,[e.target.name]: e.target.value});
//   };

//   const handleSubmit = (e)=> {
//     e.preventDefault();
//     console.log("Grievance Submitted:", formData);
//     alert("Grievancce Subitted succcessfully");
//   };

//   return(

//     <div className="flex min-h-screen bg-linear-to-r from-violet-500 to-blue-500">
//       {/*------Sidebar-------*/}
//       <aside className="w- bg-slate-800 text-xl hidden md:block">
//         <div className="p-6 text-xl font-bold border-b border-slate-700">
//           CSVTU HELPDESK
//         </div>
//       <nav className="p-4 space-y-2">
//         <a className="block px-4 py-2 rounded hover:bg-green-500  "href="#">DashBoard</a>
//         <a className="block px-4 py-2 rounded hover:bg-green-500"href="#">Help Desk</a>
//         <a className="block px-4 py-2 rounded hover:bg-green-500"href="#">My Grievance</a>
//         <a className="block px-4 py-2 rounded hover:bg-green-500"href="#">Logout</a>
//       </nav>
//       </aside>

//       {/*main Content*/}

//       <main className="flex-1 p-6">
//         {/*Header*/}

//           <div className="bg-teal-100 rounded-xl shadow p-6 mb-6">
//           <h1 className="text-2xl font-bold text-slate-800">
//             Help Desk (Grievanc Redressal)
//           </h1>
//           <p className="text-sm text-blue-950 p-2">Submit Your University Related Issues</p>
//         </div>
//         {/*----------------FORM----------------- */}
//         <div className="bg-teal-100 rounded-xl shadow p-6">
//           <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6"></form>
//           <div>
//             <label className="block text-sm text-blue-950 font-semibold mb-1">Problem Type</label>
//             {/* <select name="problem"
//              onChange={handleChange}
//              className="w-full border rounded-lg p-2"
//             >
//               <option value="">Select</option>
//               <option></option>
//             </select> */}
            
//           </div>
          

//         </div>
        
//       </main>


//     </div>
//   )
// }
 
import React, { useState } from "react";
import { Link } from "react-router-dom";


export default function HelpDesk() {
  const [formData, setFormData] = useState({
    problemType: "",
    semester: "",
    subject: "",
    details: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log("Grievance Submitted:", formData);
  //   alert("Grievance submitted successfully");
  // };

  // const handleSubmit =(e) =>{
  //   e.preventDefault();

  //   const newGrievance ={
  //     id: Date.now(),
  //     type: formData.problemType,
  //     subject: formData.subject,
  //     status: "pending",
  //     date: new Date().toLocaleDateString("en-GB",{
  //       day: "2-digit",
  //       month: "short",
  //       year: "numeric",
  //     }),
  //   };

  //   // old grievance coming 
  //   const oldGrievances = 
  //   JSON.parse(localStorage.getItem("grievances")) || [];

  //   // New grievance is adding
  //   const updatedGrievances =[...oldGrievance, newGrievance];

  //   // localStorage me save hoga
  //   localStorage.setItem(
  //     "grievances",
  //     JSON.strin(updatedGrievances)
  //   );

  //   alert("Grievance Sumitted successfully");

  //   // form reset

  //   setFormData({
  //     problemType: "",
  //     semester: "",
  //     subject: "",
  //     details: "",
  //   });


  // };

  const handleSubmit = (e) => {
  e.preventDefault();

  const newGrievance = {
    id: Date.now(),
    type: formData.problemType,
    subject: formData.subject,
    status: "Pending",
    date: new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
  };

  const old =
    JSON.parse(localStorage.getItem("grievances")) || [];

  localStorage.setItem(
    "grievances",
    JSON.stringify([...old, newGrievance])
  );

  alert("Grievance submitted successfully");
};




  return (
    <div className="flex min-w-screen bg-linear-to-br from-blue-500 to-violet-400">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800 text-white hidden md:block">
        <div className="p-6 text-xl font-bold border-b border-slate-700">
          CSVTU Help Desk
        </div>
        <nav className="p-4 space-y-2">
          <Link to='/Dashboard' className="block px-4 py-2 rounded hover:bg-slate-700" >Dashboard</Link>
          <Link to='/HelpDesk' className="block px-4 py-2 rounded bg-slate-700"  >Help Desk</Link>
          <Link to='/MyGrievance' className="block px-4 py-2 rounded hover:bg-slate-700"  >My Grievances</Link>
          <Link to='/Logout' className="block px-4 py-2 rounded hover:bg-slate-700"  >Logout</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {/* Header */}
        <div className=" rounded-xl shadow-2xl p-6 mb-6">
          <h1 className="text-2xl font-bold text-slate-800">
            Help Desk (Grievance Redressal)
          </h1>
          <p className="text-sm text-black font-medium">Submit your university related issues</p>
        </div>

        {/* Form */}
        <div className="bg-teal-10 rounded-xl shadow-2xl p-6">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-black font-semibold mb-1">Problem Type</label>
              <select
                name="problemType"
                onChange={handleChange}
                className="w-full border rounded-lg p-2 text-black "
              >
                <option value="">Select</option>
                <option>Certificate</option>
                <option>E-Library</option>
                <option>Exam Form</option>
                <option>Marksheet</option>
                <option>Result Issue</option>
              </select>
            </div>

            <div>
              <label className="block  text-black font-semibold mb-1">Semester</label>
              <select
                name="semester"
                onChange={handleChange}
                className="w-full border rounded-lg p-2 text-black bg-teal-10"
              >
                <option value="">Select</option>
                <option>1 Semester</option>
                <option>2 Semester</option>
                <option>3 Semester</option>
                <option>4 Semester</option>
                <option>5 Semester</option>
                <option>6 Semester</option>
                <option>7 Semester</option>
                <option>8 Semester</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-black font-semibold mb-1">Subject</label>
              <input
                type="text"
                name="subject"
                onChange={handleChange}
                className="w-full border rounded-lg p-2 text-black bg-teal-10"
                placeholder="Enter subject"
              />
            </div>

            <div className="md:col-span-2 text-black ">
              <label className="block text-black font-semibold mb-1">Details</label>
              <textarea
                name="details"
                rows="4"
                onChange={handleChange}
                className="w-full border rounded-lg p-2"
                placeholder="Describe your issue"
              ></textarea>
            </div>

            <div className="md:col-span-2 text-right">
              <button
                type="submit"
                className="bg-slate-800 text-white px-6 py-2 rounded-lg  hover:bg-amber-50"
              >
                Submit Grievance
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
