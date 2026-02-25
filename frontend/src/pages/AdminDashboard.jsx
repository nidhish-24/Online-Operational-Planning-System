import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import "../styles/adminDashboard.css";
import Sidebar from "../components/Sidebar";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalStaffs: 0,
    totalTasks: 0,
    completed: 0,
    pending: 0,
  });

  useEffect(() => {
    fetchAdminStats();
  }, []);

 const fetchAdminStats = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  // 🔹 Get tasks created by this admin
  const { data: tasks, error: taskError } = await supabase
    .from("tasks")
    .select("id")
    .eq("created_by", user.id);

  if (taskError) {
    console.error("Error fetching admin tasks:", taskError);
    return;
  }

  if (!tasks || tasks.length === 0) {
    setStats({
      totalStaffs: 0,
      totalTasks: 0,
      completed: 0,
      pending: 0,
    });
    return;
  }

  const taskIds = tasks.map((task) => task.id);

  // 🔹 Get assignments for those tasks
  const { data: assignments, error } = await supabase
    .from("task_assignments")
    .select("staff_id, status")
    .in("task_id", taskIds);

  if (error) {
    console.error("Admin dashboard error:", error);
    return;
  }

  const totalTasks = assignments.length;

  const completed = assignments.filter(
    (task) => task.status === "completed"
  ).length;

  const pending = totalTasks - completed;

  const uniqueStaffs = [
    ...new Set(assignments.map((task) => task.staff_id)),
  ];

  setStats({
    totalStaffs: uniqueStaffs.length,
    totalTasks,
    completed,
    pending,
  });
};

  return (
    <div className="admin-container">
      <Sidebar role="admin" active="Dashboard" />

      <main className="main-content">
        <header className="header">
          <h1>Admin Dashboard</h1>
          <div className="admin-profile">Admin</div>
        </header>

        <section className="stats">
          <div className="card">
            <h3>Total Staffs</h3>
            <p>{stats.totalStaffs}</p>
          </div>

          <div className="card">
            <h3>Total Tasks</h3>
            <p>{stats.totalTasks}</p>
          </div>

          <div className="card">
            <h3>Tasks Completed</h3>
            <p>{stats.completed}</p>
          </div>

          <div className="card">
            <h3>Pending Tasks</h3>
            <p>{stats.pending}</p>
          </div>
        </section>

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