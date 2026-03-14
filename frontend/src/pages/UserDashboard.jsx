import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import "../styles/dashboard.css";
import UserSidebar from "../components/UserSidebar";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

const COLORS = ["#7B5CFF", "#C5B3FF"];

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
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("task_assignments")
      .select("status")
      .eq("staff_id", user.id);

    if (error) {
      console.error(error);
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

  const barData = [
    { name: "Completed", value: stats.completed },
    { name: "Pending", value: stats.pending },
  ];

  const pieData = [
    { name: "Completed", value: stats.completed },
    { name: "Pending", value: stats.pending },
  ];

  return (
    <div className="dashboard">
      <UserSidebar active="Dashboard" />

      <main className="main-content">
        <header className="top-bar">
          <h2>Staff Dashboard</h2>
          <span className="role-badge">Staff</span>
        </header>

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

        <section className="progress-wrapper">

          {/* BAR CHART */}

          <section className="progress-card">
            <h3 className="progress-title">Daily Tasks</h3>

            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#7B5CFF" />
              </BarChart>
            </ResponsiveContainer>

          </section>

          {/* PIE CHART */}

          <section className="progress-card">
            <h3 className="progress-title">
              Task Completion Percentage
            </h3>

            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  outerRadius={80}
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

          </section>

        </section>
      </main>
    </div>
  );
}