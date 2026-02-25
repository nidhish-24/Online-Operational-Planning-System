import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import "../styles/profile.css";
import "../styles/adminDashboard.css";
import Sidebar from "../components/Sidebar";

function Profile() {
  const [profile, setProfile] = useState(null);

  const [formData, setFormData] = useState({
    age: "",
    phone: "",
  });

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  // =========================
  // Fetch Profile
  // =========================
  const fetchProfile = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (error) {
      console.error("Profile fetch error:", error);
      return;
    }

    setProfile(data);

    // Fill edit form values
    setFormData({
      age: data.age || "",
      phone: data.phone || "",
    });
  };

  // =========================
  // Update Profile
  // =========================
  const handleUpdate = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { error } = await supabase
      .from("profiles")
      .update({
        age: formData.age ? parseInt(formData.age) : null,
        phone: formData.phone || null,
      })
      .eq("id", user.id);

    if (error) {
      console.error("Update error:", error);
      alert("Profile update failed");
      return;
    }

    alert("Profile updated successfully!");
    setIsEditing(false);
    fetchProfile();
  };

  if (!profile) return <div className="loading">Loading...</div>;

  return (
    <div className="admin-container">
      <Sidebar role={profile.role} active="Profile" />

      <main className="main-content">
        {/* ================= HEADER ================= */}
        <div className="profile-header">
          <div className="avatar">
            {profile.full_name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2>{profile.full_name}</h2>
            <span className={`role ${profile.role}`}>
              {profile.role}
            </span>
          </div>
        </div>

        {/* ================= PERSONAL INFO ================= */}
        <div className="profile-grid">
          <div className="profile-card">
            <h4>Personal Info</h4>

            <div className="info-row">
              <span>Email :</span>
              <span>{profile.email}</span>
            </div>

            {isEditing ? (
              <>
                <div className="info-row">
                  <span>Age :</span>
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        age: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="info-row">
                  <span>Phone :</span>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        phone: e.target.value,
                      })
                    }
                  />
                </div>

                <button
                  onClick={handleUpdate}
                  className="save-btn"
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <div className="info-row">
                  <span>Age :</span>
                  <span>{profile.age || "Not set"}</span>
                </div>

                <div className="info-row">
                  <span>Phone :</span>
                  <span>{profile.phone || "Not set"}</span>
                </div>

                <button
                  onClick={() => setIsEditing(true)}
                  className="edit-btn"
                >
                  Edit
                </button>
              </>
            )}
          </div>
        </div>

        {/* ================= ADMIN CONTROLS ================= */}
        {profile.role === "admin" && (
          <div className="profile-card admin-card">
            <h4>Admin Controls</h4>
            <p>✔ Manage Users</p>
            <p>✔ Assign Tasks</p>
            <p>✔ View Reports</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default Profile;