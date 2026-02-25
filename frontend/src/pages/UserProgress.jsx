import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import "../styles/userProgress.css";
import UserSidebar from "../components/Sidebar";

function UserProgress() {
  const [progressData, setProgressData] = useState([]);

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      // 🔹 Get logged-in user (optional filtering)
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const { data, error } = await supabase
        .from("task_assignments")
        .select(`
          id,
          status,
          progress,
          deadline,
          document_url,
          tasks(title),
          profiles!task_assignments_staff_id_fkey(full_name, staff_id)
        `)
        // 🔥 OPTIONAL: enable if using multi-admin filtering
        // .eq("created_by", user.id)
        ;

      if (error) {
        console.error("Error fetching progress:", error.message);
        return;
      }

      setProgressData(data || []);
    } catch (err) {
      console.error("Unexpected error:", err.message);
    }
  };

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
                <th>Document</th>
              </tr>
            </thead>

            <tbody>
              {progressData.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    No tasks found
                  </td>
                </tr>
              ) : (
                progressData.map((item) => (
                  <tr key={item.id}>
                    {/* Staff ID */}
                    <td>{item.profiles?.staff_id || "N/A"}</td>

                    {/* Task Title */}
                    <td>{item.tasks?.title || "No Title"}</td>

                    {/* Status */}
                    <td>
                      <span
                        className={`status ${
                          item.status?.toLowerCase() || "pending"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    {/* Progress */}
                    <td>
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${item.progress || 0}%` }}
                        ></div>
                      </div>
                      <span className="progress-text">
                        {item.progress || 0}%
                      </span>
                    </td>

                    {/* ✅ Correct Deadline */}
                    <td>
                      {item.deadline
                        ? new Date(item.deadline).toLocaleDateString()
                        : "N/A"}
                    </td>

                    {/* ✅ Document Column */}
                    <td>
                      {item.document_url ? (
                        <a
                          href={item.document_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="doc-link"
                        >
                          View
                        </a>
                      ) : (
                        "Not Submitted"
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default UserProgress;