import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import "../styles/dashboard.css";
import UserSidebar from "../components/UserSidebar";

export default function UserDashboard() {
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    // 🔹 Get logged-in staff
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    // 🔹 Fetch staff task assignments
    const { data, error } = await supabase
      .from("task_assignments")
      .select("status")
      .eq("staff_id", user.id);

    if (error) {
      console.error("Error fetching dashboard stats:", error);
      return;
    }

    const total = data.length;
    const completed = data.filter(
      (task) => task.status === "completed"
    ).length;

    const pending = total - completed;

    setStats({
      total,
      completed,
      pending,
    });
  };

  return (
    <div className="dashboard">
      <UserSidebar active="Dashboard" />

      <main className="main-content">
        <header className="top-bar">
          <h2>Staff Dashboard</h2>
          <span className="role-badge">Staff</span>
        </header>

        {/* STAT CARDS */}
        <section className="stats-row">
          <div className="stat-card">
            <h3>On-going Tasks</h3>
            <p>{stats.pending}</p>
          </div>

          <div className="stat-card">
            <h3>Total Tasks</h3>
            <p>{stats.total}</p>
          </div>

          <div className="stat-card">
            <h3>Tasks Completed</h3>
            <p>{stats.completed}</p>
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
            <h3 className="progress-title">
              Task Completion Percentage
            </h3>
            <div className="chart-placeholder circle">
              {stats.total > 0
                ? `${Math.round(
                    (stats.completed / stats.total) * 100
                  )}%`
                : "0%"}
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}