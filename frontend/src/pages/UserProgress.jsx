import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import "../styles/userprogress.css";
import UserSidebar from "../components/Sidebar";

function UserProgress() {
  const [progressData, setProgressData] = useState([]);
  const [remarks, setRemarks] = useState({});
  const [selectedReview, setSelectedReview] = useState({});

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    const { data, error } = await supabase
      .from("task_assignments")
      .select(`
        id,
        status,
        progress,
        deadline,
        document_url,
        review_status,
        admin_remark,
        tasks(title),
        profiles!task_assignments_staff_id_fkey(full_name, staff_id)
      `);

    if (error) {
      console.error(error);
      return;
    }

    setProgressData(data || []);
  };

  const updateReview = async (id) => {
    const status = selectedReview[id];
    const remark = remarks[id] || "";

    let updateData = {
      review_status: status,
      admin_remark: remark,
      reviewed_at: new Date(),
    };

    // If rejected reset progress
    if (status === "rejected") {
      updateData.progress = 0;
      updateData.status = "pending";
    }

    const { error } = await supabase
      .from("task_assignments")
      .update(updateData)
      .eq("id", id);

    if (error) {
      console.error("Review update error:", error);
      return;
    }

    fetchProgress();
  };

  return (
    <div className="progress-container">
     <UserSidebar role="admin" active="User Progress" />

      <div className="progress-content">
        <h2>User Progress</h2>

        <table className="progress-table">
          <thead>
            <tr>
              <th>Staff ID</th>
              <th>Task</th>
              <th>Status</th>
              <th>Progress</th>
              <th>Deadline</th>
              <th>Document</th>
              <th>Review Status</th>
            </tr>
          </thead>

          <tbody>
            {progressData.map((item) => (
              <tr key={item.id}>
                <td>{item.profiles?.staff_id}</td>

                <td>{item.tasks?.title}</td>

                <td>{item.status}</td>

                <td>{item.progress}%</td>

                <td>
                  {item.deadline
                    ? new Date(item.deadline).toLocaleDateString()
                    : "N/A"}
                </td>

                {/* Document */}
                <td>
                  {item.document_url ? (
                    <a
                      href={item.document_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="view-btn"
                    >
                      View
                    </a>
                  ) : (
                    "Not Submitted"
                  )}
                </td>

                {/* Review Status */}
                <td>
                  {/* If approved show badge */}
                  {item.review_status === "approved" ? (
                    <span className="review-badge approved">
                      approved
                    </span>
                  ) : item.progress === 100 ? (
                    <>
                      <select
                        className="review-dropdown"
                        value={selectedReview[item.id] || "pending"}
                        onChange={(e) =>
                          setSelectedReview({
                            ...selectedReview,
                            [item.id]: e.target.value,
                          })
                        }
                      >
                        <option value="pending">Pending</option>
                        <option value="approved">Approve</option>
                        <option value="rejected">Decline</option>
                      </select>

                      {/* Remark if rejected */}
                      {selectedReview[item.id] === "rejected" && (
                        <input
                          type="text"
                          placeholder="Add remark"
                          className="remark-input"
                          value={remarks[item.id] || ""}
                          onChange={(e) =>
                            setRemarks({
                              ...remarks,
                              [item.id]: e.target.value,
                            })
                          }
                        />
                      )}

                      {/* Save button */}
                      {selectedReview[item.id] &&
                        selectedReview[item.id] !== "pending" && (
                          <button
                            className="save-review-btn"
                            onClick={() => updateReview(item.id)}
                          >
                            Save
                          </button>
                        )}
                    </>
                  ) : (
                    <span className="review-badge pending">
                      waiting
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserProgress;