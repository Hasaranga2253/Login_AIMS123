import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

function UserDashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState<any>(null);
  const [username, setUsername] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  // LOAD USER
  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }

    fetch(`${API_BASE_URL}/api/user/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setUsername(data.username || "");
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // UPDATE PROFILE (USERNAME + PASSWORD TOGETHER)
const updateProfile = async () => {
  try {

    // UPDATE USERNAME
    const usernameRes = await fetch(
      `${API_BASE_URL}/api/user/username`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ username }),
      }
    );

    const usernameData = await usernameRes.json();

    if (!usernameRes.ok) {
      alert(usernameData.message);
      return;
    }

    // UPDATE PASSWORD
    if (oldPassword && newPassword) {

      const passwordRes = await fetch(
        `${API_BASE_URL}/api/user/password`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            oldPassword,
            password: newPassword,
          }),
        }
      );

      const passwordData = await passwordRes.json();

      if (!passwordRes.ok) {
        alert(passwordData.message);
        return;
      }
    }

    alert("Profile updated successfully ✅");

  } catch (err) {
    console.log(err);
    alert("Server error");
  }
};

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-900 text-white">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-900 text-white flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-zinc-800 rounded-2xl shadow-lg p-6 space-y-6">

        {/* HEADER */}
        <div className="text-center">
          <h1 className="text-2xl font-bold">User Dashboard</h1>
          <p className="text-zinc-400 text-sm">Manage your account</p>
        </div>

        {/* USER INFO */}
        {user && (
          <div className="bg-zinc-700/40 p-4 rounded-xl text-sm space-y-1">
            <p><span className="text-zinc-400">Email:</span> {user.email}</p>
            <p><span className="text-zinc-400">Role:</span> {user.role}</p>
          </div>
        )}

        {/* USERNAME */}
        <div className="space-y-2">
          <label className="text-sm text-zinc-400">Username</label>
          <input
            className="w-full p-2 rounded bg-zinc-700 text-white outline-none"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        {/* PASSWORD SECTION */}
        <div className="space-y-2">
          <label className="text-sm text-zinc-400">Old Password</label>
          <input
            type="password"
            className="w-full p-2 rounded bg-zinc-700 text-white outline-none"
            onChange={(e) => setOldPassword(e.target.value)}
          />

          <label className="text-sm text-zinc-400">New Password</label>
          <input
            type="password"
            className="w-full p-2 rounded bg-zinc-700 text-white outline-none"
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>

        {/* UPDATE BUTTON */}
        <button
          onClick={updateProfile}
          className="w-full bg-blue-500 hover:bg-blue-600 transition p-2 rounded"
        >
          Update Profile
        </button>

        {/* LOGOUT */}
        <button
          onClick={logout}
          className="w-full bg-red-500 hover:bg-red-600 transition p-2 rounded"
        >
          Logout
        </button>

      </div>
    </div>
  );
}

export default UserDashboard;