import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import Input from "../components/Input";
import Button from "../components/Button";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    // 🔐 Basic validation
    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        setLoading(false);
        return;
      }

      // ✅ Save token
 if (data.token) {
  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));

  alert("Login successful");

  if (data.user.role === "admin") {
    navigate("/admin");
  } else {
    navigate("/dashboard");
  }
} else {
        setError("Invalid response from server");
      }
    } catch (err) {
      setError("Server not responding");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="space-y-6">

        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-bold text-white">
            Welcome Back
          </h1>

          <p className="text-zinc-400 mt-2">
            Login to your account
          </p>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="bg-red-500/20 text-red-400 p-2 rounded text-sm">
            {error}
          </div>
        )}

        {/* INPUTS */}
        <div className="space-y-4">
          <Input
            type="email"
            placeholder="Enter your email"
            onChange={(e: any) => setEmail(e.target.value)}
          />

          <Input
            type="password"
            placeholder="Enter your password"
            onChange={(e: any) => setPassword(e.target.value)}
          />

          <Button
            title={loading ? "Logging in..." : "Login"}
            onClick={handleLogin}
            loading={loading}
            type="button"
          />
        </div>

        {/* REGISTER LINK */}
        <p className="text-zinc-400 text-sm text-center">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-blue-500 cursor-pointer hover:underline"
          >
            Sign up
          </span>
        </p>
      </div>
    </AuthLayout>
  );
}

export default Login;