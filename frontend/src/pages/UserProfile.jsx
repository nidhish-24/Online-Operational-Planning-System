import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import "../styles/userprofile.css";
import "../styles/dashboard.css";
import UserSidebar from "../components/UserSidebar";

function UserProfile() {
  const [profile, setProfile] = useState(null);
  const [taskSummary, setTaskSummary] = useState({
    total: 0,
    completed: 0,
    pending: 0,
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    // 🔹 Fetch profile
    const { data: profileData, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (error) {
      console.error("Profile fetch error:", error);
      return;
    }

    setProfile(profileData);

    // 🔹 Fetch task summary from task_assignments
    const { data: assignments, error: taskError } = await supabase
      .from("task_assignments")
      .select("status")
      .eq("staff_id", user.id);

    if (!taskError && assignments) {
      const total = assignments.length;
      const completed = assignments.filter(
        (task) => task.status === "completed"
      ).length;
      const pending = total - completed;

      setTaskSummary({ total, completed, pending });
    }
  };

  if (!profile) return <div>Loading...</div>;

  return (
    <div className="dashboard">
      <UserSidebar active="Profile" />

      <main className="main-content">
        <div className="profile-header">
          <div className="avatar">
            {profile.full_name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2>{profile.full_name}</h2>
            <span className="role-badge">{profile.role}</span>
          </div>
        </div>

        <div className="profile-grid">
          <div className="profile-card">
            <h4>Personal Info</h4>
            <p><strong>Email:</strong> {profile.email}</p>
            <p><strong>Staff ID:</strong> {profile.staff_id || "N/A"}</p>
            <p><strong>Age:</strong> {profile.age || "Not set"}</p>
            <p><strong>Phone:</strong> {profile.phone || "Not set"}</p>
          </div>

          <div className="profile-card">
            <h4>Task Summary</h4>
            <p><strong>Total Tasks:</strong> {taskSummary.total}</p>
            <p><strong>Completed:</strong> {taskSummary.completed}</p>
            <p><strong>Pending:</strong> {taskSummary.pending}</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default UserProfile;