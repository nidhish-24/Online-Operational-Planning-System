import { useState } from "react";
import "../styles/signup.css";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabase";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    // 🔹 Password validation
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // 🔹 Only Admin allowed
    if (role !== "admin") {
      alert("Only Admin accounts can sign up.");
      return;
    }

    try {
      // 1️⃣ Create Auth User
   const { data, error } = await supabase.auth.signUp({
  email,
  password,
});

console.log("Signup response:", data);
console.log("Signup error:", error);

if (error) {
  alert(error.message);
  return;
}

      if (error) {
        console.log("Signup error:", error);
        alert(error.message);
        return;
      }

      // 🔹 If email confirmation is ON
      if (!data.session) {
        alert("Signup successful! Please verify your email before logging in.");
        return;
      }

      const user = data.user;

      if (!user) {
        alert("Signup failed");
        return;
      }

      // 2️⃣ Insert into profiles table
      const { error: profileError } = await supabase
        .from("profiles")
        .insert([
          {
            id: user.id,
            full_name: name,
            email: email,
            role: "admin",
            age: age ? parseInt(age) : null,
            phone: phone || null,
          },
        ]);

      if (profileError) {
        console.log("Profile insert error:", profileError);
        alert(profileError.message);
        return;
      }

      alert("Admin account created successfully!");
      navigate("/admin-dashboard");

    } catch (err) {
      console.error("Unexpected error:", err);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h1>Create Account</h1>
        <p>Start managing your tasks smarter</p>

        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >
            <option value="">Select Role</option>
            <option value="admin">Admin</option>
          </select>

          <button type="submit">Sign Up</button>
        </form>

        <span className="login-text">
          Already have an account? <Link to="/">Login</Link>
        </span>
      </div>
    </div>
  );
}

export default Signup;