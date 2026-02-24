import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

function UserSidebar({ active }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // later: supabase.auth.signOut()
    navigate("/");
  };

  const menuItems = [
    { label: "Dashboard", path: "/user-dashboard" },
    { label: "Task History", path: "/task-history" },
    { label: "Task Progress", path: "/task-progress" },
    { label: "Profile", path: "/user-profile" },
  ];

  return (
    <aside className="sidebar">
      <h1 className="logo">Oops</h1>

      <nav>
        {menuItems.map((item) => (
          <button
            key={item.label}
            className={`nav-item ${active === item.label ? "active" : ""}`}
            onClick={() => navigate(item.path)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </aside>
  );
}

export default UserSidebar;
