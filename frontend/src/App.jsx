import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/login";
import Signup from "./pages/signup";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Profile from "./pages/Profile";
import UserProfile from "./pages/UserProfile";
import TaskHistory from "./pages/TaskHistory";
import TaskProgress from "./pages/TaskProgess";
import AssignTask from "./pages/AssignTask";
import AddStaff from "./pages/Addstaff";
import UserProgress from "./pages/UserProgress";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboards */}
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/user-profile" element={<UserProfile />} />
        <Route path="/task-history" element={<TaskHistory/>} />
        <Route path="/task-progress" element={<TaskProgress/>} />
        <Route path="/assign-task" element={<AssignTask/>} />
        <Route path="/add-staff" element={<AddStaff/>} />
        <Route path="/user-progress" element={<UserProgress/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
