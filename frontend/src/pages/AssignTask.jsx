import { useState, useEffect } from "react";
import { supabase } from "../supabase";
import "../styles/assignTask.css";
import UserSidebar from "../components/Sidebar";

function AssignTask() {
  const [formData, setFormData] = useState({
    staffId: "",
    taskName: "",
    taskDescription: "",
    startDate: "",
    deadline: "",
  });

  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(false);

  // =============================
  // Fetch Staff Users
  // =============================
  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, full_name")
      .eq("role", "staff");

    if (error) {
      console.error("Error fetching staff:", error.message);
      return;
    }

    setStaffList(data || []);
  };

  // =============================
  // Handle Input Change
  // =============================
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // =============================
  // Handle Submit
  // =============================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 🔹 Get logged-in admin
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        alert("User not authenticated");
        setLoading(false);
        return;
      }

      const adminId = user.id;

      // =============================
      // 1️⃣ Insert into tasks table
      // =============================
      const { data: taskData, error: taskError } = await supabase
        .from("tasks")
        .insert([
          {
            title: formData.taskName,
            description: formData.taskDescription,
            created_by: adminId, // save admin
          },
        ])
        .select()
        .single();

      if (taskError) {
        console.error("Task creation error:", taskError.message);
        alert("Error creating task");
        setLoading(false);
        return;
      }

      const taskId = taskData.id;

      // =============================
      // 2️⃣ Insert into task_assignments
      // =============================
      const { error: assignError } = await supabase
        .from("task_assignments")
        .insert([
          {
            task_id: taskId,
            staff_id: formData.staffId,
            status: "pending",
            progress: 0,
            start_date: formData.startDate,
            deadline: formData.deadline,
            created_by: adminId, // 🔥 VERY IMPORTANT
          },
        ]);

      if (assignError) {
        console.error("Assignment error:", assignError.message);
        alert("Error assigning task");
        setLoading(false);
        return;
      }

      alert("Task Assigned Successfully");

      // =============================
      // Reset Form
      // =============================
      setFormData({
        staffId: "",
        taskName: "",
        taskDescription: "",
        startDate: "",
        deadline: "",
      });

    } catch (err) {
      console.error("Unexpected error:", err.message);
      alert("Something went wrong");
    }

    setLoading(false);
  };

  // =============================
  // UI
  // =============================
  return (
    <div className="assign-container">
      <UserSidebar role="admin" active="Assign Tasks" />


      <div className="assign-content">
        <h2>Assign Task</h2>

        <form className="assign-form" onSubmit={handleSubmit}>
          {/* Staff Dropdown */}
          <div className="form-group">
            <label>Select Staff</label>
            <select
              name="staffId"
              value={formData.staffId}
              onChange={handleChange}
              required
            >
              <option value="">-- Select Staff --</option>
              {staffList.map((staff) => (
                <option key={staff.id} value={staff.id}>
                  {staff.full_name}
                </option>
              ))}
            </select>
          </div>

          {/* Task Name */}
          <div className="form-group">
            <label>Task Name</label>
            <input
              type="text"
              name="taskName"
              value={formData.taskName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Task Description */}
          <div className="form-group">
            <label>Task Description</label>
            <textarea
              name="taskDescription"
              value={formData.taskDescription}
              onChange={handleChange}
              rows="3"
              required
            ></textarea>
          </div>

          {/* Start Date */}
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

          {/* Deadline */}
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

          <button type="submit" className="assign-btn" disabled={loading}>
            {loading ? "Assigning..." : "Assign Task"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AssignTask;