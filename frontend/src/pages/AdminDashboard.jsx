import "../styles/adminDashboard.css";
import Sidebar from "../components/Sidebar";

function AdminDashboard() {
  return (
    <div className="admin-container">

      {/* Sidebar Component */}
      <Sidebar role="admin" active="Dashboard" />

      {/* Main Content */}
      <main className="main-content">
        
        {/* Header */}
        <header className="header">
          <h1>Admin Dashboard</h1>
          <div className="admin-profile">Admin</div>
        </header>

        {/* Stats Cards */}
        <section className="stats">
          <div className="card">
            <h3>Total Staffs</h3>
            <p>120</p>
          </div>
          <div className="card">
            <h3>Total Tasks</h3>
            <p>45</p>
          </div>
          <div className="card">
            <h3>Tasks Completed</h3>
            <p>30</p>
          </div>
          <div className="card">
            <h3>Pending Tasks</h3>
            <p>15</p>
          </div>
        </section>

        {/* Charts */}
        <section className="chart-box">
          <h3>Weekly Progress Overview</h3>
          <div className="chart-placeholder">
            Chart goes here
          </div>
        </section>

      </main>
    </div>
  );
}

export default AdminDashboard;
