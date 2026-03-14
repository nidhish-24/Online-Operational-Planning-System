import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import "../styles/adminDashboard.css";
import Sidebar from "../components/Sidebar";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid
} from "recharts";

const COLORS = ["#7B5CFF", "#FF6B6B"];

function AdminDashboard() {

  const [stats, setStats] = useState({
    totalStaffs: 0,
    totalTasks: 0,
    completed: 0,
    pending: 0,
  });

  const [staffPerformance, setStaffPerformance] = useState([]);

  useEffect(() => {
    fetchAdminStats();
  }, []);

  const fetchAdminStats = async () => {

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    // get tasks created by this admin
    const { data: tasks, error: taskError } = await supabase
      .from("tasks")
      .select("id")
      .eq("created_by", user.id);

    if (taskError) {
      console.error(taskError);
      return;
    }

    if (!tasks || tasks.length === 0) return;

    const taskIds = tasks.map((task) => task.id);

    // get assignments
    const { data: assignments, error } = await supabase
      .from("task_assignments")
      .select("staff_id, status")
      .in("task_id", taskIds);

    if (error) {
      console.error(error);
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

    /* STAFF PERFORMANCE */

   const staffCount = {};

assignments.forEach(task => {
  if (task.status === "completed") {
    staffCount[task.staff_id] =
      (staffCount[task.staff_id] || 0) + 1;
  }
});

const staffIds = Object.keys(staffCount);

// get staff names from profiles table
const { data: staffProfiles } = await supabase
  .from("profiles")
  .select("id, full_name")
  .in("id", staffIds);

const performanceData = staffProfiles.map(profile => ({
  name: profile.full_name,
  tasks: staffCount[profile.id] || 0
}));

    setStaffPerformance(performanceData);
  };

  const pieData = [
    { name: "Completed", value: stats.completed },
    { name: "Pending", value: stats.pending },
  ];

  return (
    <div className="admin-container">

      <Sidebar role="admin" active="Dashboard" />

      <main className="main-content">

        <header className="header">
          <h1>Admin Dashboard</h1>
          <div className="admin-profile">Admin</div>
        </header>

        {/* STAT CARDS */}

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

        {/* CHART SECTION */}

        <section className="chart-box">

          <div className="chart-container">

            {/* STAFF PERFORMANCE BAR CHART */}

            <div className="chart-card">

              <h3>Staff Task Performance</h3>

              <ResponsiveContainer width="100%" height={300}>

                <BarChart
                  data={staffPerformance}
                  layout="vertical"
                  margin={{ left: 30 }}
                >

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis type="number" />

                  <YAxis
                    dataKey="name"
                    type="category"
                  />

                  <Tooltip />

                  <Bar
                    dataKey="tasks"
                    fill="#7B5CFF"
                    radius={[0,10,10,0]}
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>

            {/* TASK STATUS PIE CHART */}

            <div className="chart-card">

              <h3>Task Status</h3>

              <ResponsiveContainer width="100%" height={300}>

                <PieChart>

                  <Pie
                    data={pieData}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    outerRadius={110}
                    label
                  >

                    {pieData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}

                  </Pie>

                  <Tooltip />

                </PieChart>

              </ResponsiveContainer>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default AdminDashboard;