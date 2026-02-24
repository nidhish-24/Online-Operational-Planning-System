import "../styles/dashboard.css";
import UserSidebar from "../components/UserSidebar";

export default function UserDashboard() {
  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <UserSidebar active="Dashboard" />

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="top-bar">
          <h2>Staff Dashboard</h2>
          <span className="role-badge">Staff</span>
        </header>

        {/* STAT CARDS */}
        <section className="stats-row">
          <div className="stat-card">
            <h3>On-going Tasks</h3>
            <p>8</p>
          </div>

          <div className="stat-card">
            <h3>Total Tasks</h3>
            <p>20</p>
          </div>

          <div className="stat-card">
            <h3>Tasks Completed</h3>
            <p>12</p>
          </div>
        </section>

        {/* PROGRESS SECTION */}
        <section className="progress-wrapper">

          <section className="progress-card">
            <h3 className="progress-title">Daily Tasks Bar</h3>
            <div className="chart-placeholder">
              Bar chart goes here
            </div>
          </section>

          <section className="progress-card">
            <h3 className="progress-title">Task Completion Percentage</h3>
            <div className="chart-placeholder circle">
              Pie chart
            </div>
          </section>

        </section>

      </main>
    </div>
  );
}
