import { useNavigate } from "react-router-dom";
import "../styles/adminDashboard.css";

function Sidebar({ role = "admin", active }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // later: supabase.auth.signOut()
    navigate("/");
  };

  const menuItems = {
    admin: [
      { label: "Dashboard", path: "/admin-dashboard" },
      { label: "Assign Tasks", path: "/assign-task" },
      { label: "User Progress", path: "/user-progress" },
      { label: "Add Staffs", path: "/add-staff" },
      { label: "Profile", path: "/profile" },
    ],
    user: [
      { label: "Dashboard", path: "/user-dashboard" },
      { label: "My Tasks", path: "/my-tasks" },
      { label: "Progress", path: "/progress" },
      { label: "Profile", path: "/profile" },
    ],
  };

  return (
    <aside className="sidebar">
      <h2 className="logo">OOPS</h2>

      <ul>
        {menuItems[role].map((item) => (
          <li
            key={item.label}
            className={active === item.label ? "active" : ""}
            onClick={() => navigate(item.path)}
          >
            {item.label}
          </li>
        ))}
      </ul>

      <div className="sidebar-bottom">
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
