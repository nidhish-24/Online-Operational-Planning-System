import { useState } from "react";
import "../styles/assignTask.css";
import UserSidebar from "../components/Sidebar";

function AssignTask() {
  const [formData, setFormData] = useState({
    staffId: "",
    taskName: "",
    startDate: "",
    deadline: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 🔹 TEMP (later → Supabase insert)
    console.log("Assigned Task:", formData);

    // reset
    setFormData({
      staffId: "",
      taskName: "",
      startDate: "",
      deadline: "",
    });
  };

  return (
    <div className="assign-container">
      <UserSidebar />

      <div className="assign-content">
        <h2>Assign Task</h2>

        <form className="assign-form" onSubmit={handleSubmit}>
          
          {/* Staff ID */}
          <div className="form-group">
            <label>Staff ID</label>
            <input
              type="text"
              name="staffId"
              value={formData.staffId}
              onChange={handleChange}
              placeholder="Enter Staff ID"
              required
            />
          </div>

          <div className="form-group">
            <label>Task Name</label>
            <input
              type="text"
              name="taskName"
              value={formData.taskName}
              onChange={handleChange}
              placeholder="Enter Task Name"
              required
            />
          </div>

          <div className="form-group">
            <label>Start Date</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Deadline</label>
            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="assign-btn">
            Assign Task
          </button>
        </form>
      </div>
    </div>
  );
}

export default AssignTask;
