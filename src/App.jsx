// // import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'
// // import './App.css'
// // import HelpDesk from './components/helpdesk'
// // import Login from './components/loginpage'
// // import Signup from './components/signup'

// // function App() {
// //   const [count, setCount] = useState(0)

// //   return (
// //     <>
// //     <HelpDesk/>
// //     <Login/>
// //     <Signup/>
// //       </>
    
// //   )
// // }

// // export default App

// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import HelpDesk from "./components/helpdesk";
// import Login from "./components/loginpage";
// import Signup from "./components/signup";
// import ProtectedRoute from "./protectedcomponent/protectedRoute";
// import Dashboard from "./components/dashboard";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Login/>} />
//         <Route path="/signup" element={<Signup />} />
//           <Route
//           path="/helpdesk"
//           element={
//             <ProtectedRoute>
//               < HelpDesk/>
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
      
//     </BrowserRouter>
//   );
// }

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./components/loginpage";
import Signup from "./components/signup";
import Dashboard from "./components/dashboard";
import HelpDesk from "./components/helpdesk";
import Logout from "./components/logout";

import ProtectedRoute from "./protectedcomponent/protectedRoute";
import MyGrievance from "./components/mygrievance";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/helpdesk"
          element={
            <ProtectedRoute>
              <HelpDesk />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mygrievance"
          element={
            <ProtectedRoute>
              <MyGrievance/>
            </ProtectedRoute>
          }
        />

        <Route
          path="/logout"
          element={
            <ProtectedRoute>
              <Logout />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

