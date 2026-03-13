import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import "../styles/taskHistory.css";
import "../styles/dashboard.css";
import UserSidebar from "../components/UserSidebar";

function TaskHistory() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTaskHistory();
  }, []);

  const fetchTaskHistory = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("task_assignments")
      .select(`
        id,
        status,
        review_status,
        admin_remark,
        deadline,
        created_at,
        tasks (
          title
        )
      `)
      .eq("staff_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching task history:", error);
      return;
    }

    const formattedTasks = data.map((item) => ({
      id: item.id,
      title: item.tasks?.title || "No Title",
      status: item.status,
      review_status: item.review_status,
      admin_remark: item.admin_remark,

      date: new Date(item.created_at).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),

      deadline: item.deadline
        ? new Date(item.deadline).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
        : "N/A",
    }));

    setTasks(formattedTasks);
  };

  return (
    <div className="dashboard">
      <UserSidebar active="Task History" />

      <main className="main-content">
        <header className="top-bar">
          <h2>Task History</h2>
          <span className="role-badge">User</span>
        </header>

        <section className="task-history-card">
          <table className="task-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Status</th>
                <th>Review</th>
                <th>Created on</th>
                <th>Deadline</th>
              </tr>
            </thead>

            <tbody>
              {tasks.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    No tasks found
                  </td>
                </tr>
              ) : (
                tasks.map((task) => (
                  <tr key={task.id}>
                    {/* Task Name */}
                    <td>{task.title}</td>

                    {/* Task Status */}
                    <td>
                      <span
                        className={`status-badge ${
                          task.status === "completed"
                            ? "completed"
                            : "pending"
                        }`}
                      >
                        {task.status}
                      </span>
                    </td>

                    {/* Review Status */}
                    <td>
                      <span
                        className={`review-badge ${task.review_status}`}
                      >
                        {task.review_status}
                      </span>

                      {/* Admin Remark */}
                      {task.review_status === "rejected" &&
                        task.admin_remark && (
                          <div className="remark">
                            Remark: {task.admin_remark}
                          </div>
                        )}
                    </td>

                    {/* Created Date */}
                    <td>{task.date}</td>

                    {/* Deadline */}
                    <td>{task.deadline}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

export default TaskHistory;