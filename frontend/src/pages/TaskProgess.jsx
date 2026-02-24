import Sidebar from "../components/UserSidebar";
import TaskCard from "../components/TaskCard";
import "../styles/taskProgress.css";
import { useState } from "react";
import { supabase } from "../supabaseClient";

function TaskProgress() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Design Login Page",
      description: "Create modern UI for login screen",
      status: "started",
      progress: 40,
      document_url: null,
    },
    {
      id: 2,
      title: "API Integration",
      description: "Connect frontend with backend",
      status: "pending",
      progress: 0,
      document_url: null,
    },
  ]);

  const [expandedTaskId, setExpandedTaskId] = useState(null);

  const uploadDocument = async (taskId, file) => {
    if (!file) return null;

    const filePath = `task_docs/${taskId}-${file.name}`;

    const { data, error } = await supabase.storage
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
      documentUrl = await uploadDocument(updatedTask.id, file);
    }

    await supabase
      .from("task_assignments")
      .update({
        status: updatedTask.status,
        progress: updatedTask.progress,
        document_url: documentUrl,
        updated_at: new Date(),
      })
      .eq("task_id", updatedTask.id);

    setTasks((prev) =>
      prev.map((task) =>
        task.id === updatedTask.id
          ? { ...updatedTask, document_url: documentUrl }
          : task
      )
    );

    setExpandedTaskId(null);
  };

  return (
    <div className="task-page">
      <Sidebar />

      <div className="task-content">
        <h2>Task Progress</h2>

        <div className="task-grid">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              isExpanded={expandedTaskId === task.id}
              onExpand={() =>
                setExpandedTaskId(expandedTaskId === task.id ? null : task.id)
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