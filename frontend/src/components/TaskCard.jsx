import { useState } from "react";
import "../styles/taskcard.css";

function TaskCard({ task, isExpanded, onExpand, onUpdate }) {
  const [status, setStatus] = useState(task.status);
  const [progress, setProgress] = useState(task.progress);
  const [file, setFile] = useState(null);

  const handleSave = (e) => {
    e.stopPropagation();

    const updatedTask = {
      ...task,
      status,
      progress,
    };

    onUpdate(updatedTask, file);
  };

  const isApproved = task.review_status === "approved";
  const isRejected = task.review_status === "rejected";

  return (
    <div
      className={`task-card ${isExpanded ? "expanded" : ""}`}
      onClick={onExpand}
    >
      {/* Header */}
      <div className="task-header">
        <h3>{task.title}</h3>

        <span className={`status ${status}`}>
          {status}
        </span>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div
          className="task-body"
          onClick={(e) => e.stopPropagation()}
        >
          <p>{task.description}</p>

          {/* Review Status Message */}

          {task.review_status === "pending" && status === "completed" && (
            <p className="review-msg pending">
              ⏳ Waiting for Admin Review
            </p>
          )}

          {isRejected && (
            <p className="review-msg rejected">
              ❌ Rejected: {task.admin_remark || "Fix and resubmit"}
            </p>
          )}

          {/* Status */}
          <label>Status</label>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            disabled={isApproved}
          >
            <option value="pending">Pending</option>
            <option value="started">Started</option>
            <option value="completed">Completed</option>
          </select>

          {/* Progress */}
          <label>Progress (%)</label>

          <input
            type="number"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => setProgress(e.target.value)}
            disabled={isApproved}
          />

          {/* Upload Document */}
          <label>Upload Document (Optional)</label>

          <input
            type="file"
            accept="image/*,.pdf"
            onChange={(e) => setFile(e.target.files[0])}
            disabled={isApproved}
          />

          {/* Existing Uploaded Document */}
          {task.document_url && (
            <div className="doc-link">
              <a
                href={task.document_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                📄 View Uploaded Document
              </a>
            </div>
          )}

          {/* Save Button */}

          {!isApproved && (
            <button
              className="save-btn"
              onClick={handleSave}
            >
              Update Task
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default TaskCard;