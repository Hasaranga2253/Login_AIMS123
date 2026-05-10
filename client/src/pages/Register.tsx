import { useState } from "react";
import { Link } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import Input from "../components/Input";
import Button from "../components/Button";

function Register() {
  const [username, setUsername] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] = useState("");

  const [loading, setLoading] =
    useState(false);

  const handleRegister = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");

    if (
      !username ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      setError("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      // Backend API later

      console.log({
        username,
        email,
        password,
      });

      setTimeout(() => {
        setLoading(false);
      }, 1000);

    } catch (err) {
      setLoading(false);
      setError("Registration failed");
    }
  };

  return (
    <AuthLayout>
      <form
        onSubmit={handleRegister}
        className="space-y-6"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">
            Create Account
          </h1>

          <p className="text-zinc-400 mt-2">
            Register your account
          </p>
        </div>

        {error && (
          <div
            className="
              bg-red-500/10
              border
              border-red-500
              text-red-400
              p-3
              rounded-xl
            "
          >
            {error}
          </div>
        )}

        <div className="space-y-4">
          <Input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
          />

          <Input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <Input
            type={
              showPassword
                ? "text"
                : "password"
            }
            placeholder="Enter password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <Input
            type={
              showPassword
                ? "text"
                : "password"
            }
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) =>
              setConfirmPassword(
                e.target.value
              )
            }
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(
                !showPassword
              )
            }
            className="
              text-sm
              text-cyan-400
              hover:text-cyan-300
            "
          >
            {showPassword
              ? "Hide Password"
              : "Show Password"}
          </button>

          <Button
            title="Register"
            loading={loading}
          />
        </div>

        <p className="text-zinc-400 text-center">
          Already have an account?{" "}
          <Link
            to="/"
            className="
              text-cyan-400
              hover:text-cyan-300
            "
          >
            Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default Register;