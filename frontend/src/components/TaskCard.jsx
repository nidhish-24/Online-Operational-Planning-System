import { useState } from "react";
import "../styles/taskcard.css";

function TaskCard({ task, isExpanded, onExpand, onUpdate }) {
  const [status, setStatus] = useState(task.status);
  const [progress, setProgress] = useState(task.progress);
  const [file, setFile] = useState(null); // NEW

  const handleSave = (e) => {
    e.stopPropagation(); // prevent closing

    const updatedTask = {
      ...task,
      status,
      progress,
    };

    onUpdate(updatedTask, file); // send file → TaskProgress
  };

  return (
    <div
      className={`task-card ${isExpanded ? "expanded" : ""}`}
      onClick={onExpand}
    >
      {/* Header */}
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className={`status ${status}`}>{status}</span>
      </div>

      {/* Expanded Body */}
      {isExpanded && (
        <div
          className="task-body"
          onClick={(e) => e.stopPropagation()}
        >
          <p>{task.description}</p>

          <label>Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="pending">Pending</option>
            <option value="started">Started</option>
            <option value="completed">Completed</option>
          </select>

          <label>Progress (%)</label>
          <input
            type="number"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => setProgress(e.target.value)}
          />

          {/* NEW: Upload Field */}
          <label>Upload Document (Optional)</label>
          <input
            type="file"
            accept="image/*,.pdf"
            onChange={(e) => setFile(e.target.files[0])}
          />

          {/* NEW: Existing Uploaded Document Link */}
          {task.document_url && (
  <div style={{ marginTop: "10px" }}>
    <a
      href={task.document_url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: "#6a5acd", fontWeight: "bold" }}
    >
      📄 View Uploaded Document
    </a>
  </div>
)}
          

          <button className="save-btn" onClick={handleSave}>
            Update Task
          </button>
        </div>
      )}
    </div>
  );
}

export default TaskCard;