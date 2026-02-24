import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 🔐 Use SERVICE ROLE KEY
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

console.log("Service key loaded:", process.env.SUPABASE_SERVICE_ROLE_KEY ? "YES" : "NO");

// =============================
// CREATE STAFF API
// =============================
app.post("/create-staff", async (req, res) => {
  const { full_name, staff_id, email, password, phone, age } = req.body;

  try {
    console.log("Incoming staff creation request:", req.body);

    // 1️⃣ Create Auth User
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { role: "staff" },
    });

    if (error) {
      console.error("Auth Create Error:", error);
      return res.status(400).json({ error: error.message });
    }

    const user = data.user;

    // 2️⃣ Insert into profiles
    const { error: profileError } = await supabase
      .from("profiles")
      .insert([
        {
          id: user.id,
          full_name,
          staff_id,
          email,
          phone,
          age: parseInt(age),
          role: "staff",
        },
      ]);

    if (profileError) {
      console.error("Profile Insert Error:", profileError);

      // Rollback if profile insert fails
      await supabase.auth.admin.deleteUser(user.id);

      return res.status(400).json({ error: profileError.message });
    }

    res.json({ message: "Staff created successfully" });

  } catch (err) {
    console.error("Server Crash Error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// =============================
// START SERVER
// =============================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});