import { useState } from "react";
import "../styles/addStaff.css";
import Sidebar from "../components/Sidebar";

function AddStaff() {
  const [formData, setFormData] = useState({
    name: "",
    staffId: "",
    email: "",
    phone: "",
    age: "",
    password: "",
    role: "staff",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  const API_URL = "https://oops-backend-lgx5.onrender.com";

  try {
    const response = await fetch(`${API_URL}/create-staff`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        full_name: formData.name,
        staff_id: formData.staffId,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        age: formData.age,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      alert(result.error || "Something went wrong");
      return;
    }

    alert("Staff created successfully!");

    setFormData({
      name: "",
      staffId: "",
      email: "",
      phone: "",
      age: "",
      password: "",
      role: "staff",
    });

  } catch (error) {
    console.error("Error creating staff:", error);
    alert("Server error. Please try again.");
  }
};

  return (
    <div className="staff-container">
      <Sidebar role="admin" active="Add Staffs" />

      <div className="staff-content">
        <h2>Add Staff</h2>

        <form className="staff-form" onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter full name"
              required
            />
          </div>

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
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />
          </div>

          <div className="form-group">
            <label>Phone No</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              required
            />
          </div>

          <div className="form-group">
            <label>Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Enter age"
              required
            />
          </div>

          {/* ✅ Password Field Added */}
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter temporary password"
              required
              minLength={6}
            />
          </div>

          <div className="form-group">
            <label>Role</label>
            <input type="text" value="Staff" disabled />
          </div>

          <button type="submit" className="staff-btn">
            Create Staff
          </button>

        </form>
      </div>
    </div>
  );
}

export default AddStaff;
