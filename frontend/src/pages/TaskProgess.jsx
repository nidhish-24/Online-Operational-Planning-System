import Sidebar from "../components/UserSidebar";
import TaskCard from "../components/TaskCard";
import "../styles/taskProgress.css";
import { useState, useEffect } from "react";
import { supabase } from "../supabase";

function TaskProgress() {
  const [tasks, setTasks] = useState([]);
  const [expandedTaskId, setExpandedTaskId] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    // 🔹 Get logged-in user
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    // 🔹 Fetch assigned tasks with join
    const { data, error } = await supabase
  .from("task_assignments")
  .select(`
    id,
    status,
    progress,
    document_url,
    review_status,
    admin_remark,
    task_id,
    tasks (
      title,
      description
    )
  `)
  .eq("staff_id", user.id)
  .neq("review_status", "approved");

    if (error) {
      console.error("Error fetching tasks:", error);
      return;
    }

    // 🔹 Format data for UI
    const formattedTasks = data.map((item) => ({
      id: item.task_id,
      assignment_id: item.id,
      title: item.tasks.title,
      description: item.tasks.description,
      status: item.status,
      progress: item.progress,
      document_url: item.document_url,
    }));

    setTasks(formattedTasks);
  };

  const uploadDocument = async (assignmentId, file) => {
    if (!file) return null;

    const filePath = `task_docs/${assignmentId}-${file.name}`;

    const { error } = await supabase.storage
      .from("documents")
      .upload(filePath, file);

    if (error) {
      console.error("Upload error:", error);
      return null;
    }

    const publicUrl =
      supabase.storage.from("documents").getPublicUrl(filePath).data.publicUrl;

    return publicUrl;
  };

  const updateTask = async (updatedTask, file) => {
    let documentUrl = updatedTask.document_url;

    if (file) {
      documentUrl = await uploadDocument(updatedTask.assignment_id, file);
    }

    await supabase
  .from("task_assignments")
  .update({
    status: updatedTask.status,
    progress: updatedTask.progress,
    document_url: documentUrl,
    review_status: "pending",   // ⭐ reset review
    admin_remark: null,         // ⭐ clear old remark
    updated_at: new Date(),
  })
  .eq("id", updatedTask.assignment_id); // 🔥 IMPORTANT FIX

    fetchTasks(); // refresh after update
    setExpandedTaskId(null);
  };

  return (
    <div className="task-page">
     <Sidebar role="user" active="Task Progress" />

      <div className="task-content">
        <h2>Task Progress</h2>

        <div className="task-grid">
          {tasks.map((task) => (
            <TaskCard
              key={task.assignment_id}
              task={task}
              isExpanded={expandedTaskId === task.assignment_id}
              onExpand={() =>
                setExpandedTaskId(
                  expandedTaskId === task.assignment_id
                    ? null
                    : task.assignment_id
                )
              }
              onUpdate={updateTask}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default TaskProgress;