import "../styles/taskHistory.css";
import "../styles/dashboard.css";
import UserSidebar from "../components/UserSidebar";

function TaskHistory() {

  // 🔸 TEMP DATA (replace with DB later)
  const tasks = [
  {
    id: 1,
    title: "Prepare weekly report",
    status: "Completed",
    date: "01 Feb 2026",
    deadline: "02 Feb 2026",
  },
  {
    id: 2,
    title: "Update client data",
    status: "Pending",
    date: "03 Feb 2026",
    deadline: "06 Feb 2026",
  },
  {
    id: 3,
    title: "Team meeting",
    status: "Completed",
    date: "04 Feb 2026",
    deadline: "04 Feb 2026",
  },
  {
    id: 4,
    title: "Fix dashboard bugs",
    status: "Pending",
    date: "05 Feb 2026",
    deadline: "08 Feb 2026",
  },
];


  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <UserSidebar active="Task History" />

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* Header */}
<header className="top-bar">
  <h2>Task History</h2>
  <span className="role-badge">User</span>
</header>



        {/* Task History Table */}
        <section className="task-history-card">
          <table className="task-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Status</th>
                <th>Created on</th>
                <th>Deadline</th>
              </tr>
            </thead>

            <tbody>
            {tasks.map((task) => (
                <tr key={task.id}>
                <td>{task.title}</td>

                <td>
                <span
                className={`status-badge ${
                task.status === "Completed" ? "completed" : "pending"
                }`}
                >
                {task.status}
                </span>
                </td>

                <td>{task.date}</td>
                <td>{task.deadline}</td>
                </tr>

              ))}
            </tbody>
          </table>
        </section>

      </main>
    </div>
  );
}

export default TaskHistory;
