import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  

  // ---------------- LOAD USERS ----------------
  const loadUsers = async () => {
    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/admin/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (Array.isArray(data)) {
        setUsers(data);
      } else {
        setUsers([]);
      }

      setLoading(false);
    } catch (error) {
      console.log(error);
      setUsers([]);
      setLoading(false);
    }
  };
  
  useEffect(() => {
    loadUsers();
  }, []);

  // ---------------- CREATE USER ----------------
  const createUser = async () => {
  setError(""); // reset error first

  // ✅ VALIDATION (IMPORTANT)
  if (!username.trim()) {
    setError("⚠️ Username is required");
    return;
  }

  if (!email.trim()) {
    setError("⚠️ Email is required");
    return;
  }

  if (!password.trim()) {
    setError("⚠️ Password is required");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/admin/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ username, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.message || "❌ Failed to create user");
      return;
    }

    // success
    setUsername("");
    setEmail("");
    setPassword("");
    setError("");

    loadUsers();
  } catch (err) {
    setError("❌ Server error while creating user");
  }
};

  // ---------------- DELETE USER ----------------
  const deleteUser = async (id: string) => {
    await fetch(`http://localhost:5000/api/admin/users/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    alert("User deleted ❌");
    loadUsers();
  };

  // ---------------- LOGOUT ----------------
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-zinc-900 text-white p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>

        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* CREATE USER CARD */}
      <div className="bg-zinc-800 p-4 rounded-xl mb-6 space-y-3">
        {error && (
  <div className="bg-red-500/20 border border-red-500 text-red-300 p-2 rounded text-sm mb-2">
    {error}
  </div>
)}
        <h2 className="text-lg font-semibold">Create New User</h2>

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="p-2 w-full text-white rounded"
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-2 w-full text-white rounded"
        />

        <input
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-2 w-full text-white rounded"
        />

        <button
          onClick={createUser}
          className="bg-green-500 hover:bg-green-600 w-full p-2 rounded"
        >
          Add User
        </button>
      </div>

      {/* USERS LIST */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold mb-2">All Users</h2>

        {loading ? (
          <p className="text-zinc-400">Loading users...</p>
        ) : users.length === 0 ? (
          <p className="text-zinc-400">No users found</p>
        ) : (
          users.map((u) => (
            <div
              key={u._id}
              className="bg-zinc-800 p-4 rounded flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">{u.username}</p>
                <p className="text-sm text-zinc-400">{u.email}</p>
              </div>

              <button
                onClick={() => deleteUser(u._id)}
                className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;