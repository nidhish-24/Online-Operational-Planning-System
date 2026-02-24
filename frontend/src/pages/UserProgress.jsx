import "../styles/userProgress.css";
import UserSidebar from "../components/Sidebar";

function UserProgress() {
  // 🔹 TEMP DATA (replace with Supabase later)
  const progressData = [
    {
      staffId: "STF001",
      taskName: "Prepare Weekly Report",
      status: "Completed",
      progress: 100,
      deadline: "05 Feb 2026",
    },
    {
      staffId: "STF002",
      taskName: "Update Client Data",
      status: "Started",
      progress: 60,
      deadline: "08 Feb 2026",
    },
    {
      staffId: "STF003",
      taskName: "Design Dashboard",
      status: "Pending",
      progress: 0,
      deadline: "10 Feb 2026",
    },
  ];

  return (
    <div className="progress-container">
      <UserSidebar />

      <div className="progress-content">
        <h2>User Progress</h2>

        <div className="table-wrapper">
          <table className="progress-table">
            <thead>
              <tr>
                <th>Staff ID</th>
                <th>Task Name</th>
                <th>Status</th>
                <th>Completion</th>
                <th>Deadline</th>
              </tr>
            </thead>

            <tbody>
              {progressData.map((item, index) => (
                <tr key={index}>
                  <td>{item.staffId}</td>
                  <td>{item.taskName}</td>

                  <td>
                    <span className={`status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>
                    <span className="progress-text">{item.progress}%</span>
                  </td>

                  <td>{item.deadline}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default UserProgress;
