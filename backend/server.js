import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// =========================
// SUPABASE CONNECTION
// =========================

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.error("❌ Missing Supabase environment variables");
  process.exit(1);
}

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

console.log("🔥 Supabase Service Role key loaded:", process.env.SUPABASE_SERVICE_ROLE_KEY ? "YES" : "NO");

// =========================
// CREATE STAFF API
// =========================

app.post("/create-staff", async (req, res) => {
  try {
    const { full_name, staff_id, email, password, phone, age } = req.body;

    console.log("📩 Incoming staff request:", req.body);

    // 🛑 Validate required fields
    if (!full_name || !staff_id || !email || !password) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // =========================
    // 1️⃣ CREATE SUPABASE AUTH USER
    // =========================
    const { data: authUser, error: authError } =
      await supabase.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { role: "staff" },
      });

    if (authError) {
      console.error("❌ Auth Create Error:", authError);
      return res.status(400).json({ error: authError.message });
    }

    const user = authUser.user;

    // =========================
    // 2️⃣ INSERT INTO PROFILES TABLE
    // =========================
    const { error: profileError } = await supabase
      .from("profiles")
      .insert([
        {
          id: user.id,
          full_name,
          staff_id,
          email,
          phone,
          age: Number(age),
          role: "staff",
        },
      ]);

    if (profileError) {
      console.error("❌ Profile Insert Error:", profileError);

      // 🔥 Rollback user from Auth if profile insert fails
      await supabase.auth.admin.deleteUser(user.id);

      return res.status(400).json({
        error: profileError.message || "Failed to insert staff profile",
      });
    }

    console.log("✅ Staff created successfully:", user.id);

    return res.json({
      message: "Staff created successfully",
      user_id: user.id,
    });

  } catch (err) {
    console.error("💀 Server Crash Error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// =========================
// START SERVER
// =========================

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});