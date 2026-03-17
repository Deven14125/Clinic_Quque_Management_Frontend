import { useCallback, useEffect, useState } from "react";
import { createUser, getUsers } from "../../services/admin";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
    phone: "",
  });

  const normalizeUsers = (payload) => {
    if (Array.isArray(payload)) {
      return payload;
    }

    if (Array.isArray(payload?.data)) {
      return payload.data;
    }

    if (Array.isArray(payload?.users)) {
      return payload.users;
    }

    return [];
  };

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const res = await getUsers();
      setUsers(normalizeUsers(res.data));
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || "Unable to load users");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setSuccessMessage("");

    if (form.name.trim().length < 3) {
      setFormError("Name must be at least 3 characters");
      return;
    }

    if (form.password.length < 6) {
      setFormError("Password must be at least 6 characters");
      return;
    }

    try {
      setSubmitting(true);
      await createUser({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        role: form.role,
        phone: form.phone.trim() || undefined,
      });

      setSuccessMessage("User created successfully");
      setForm({
        name: "",
        email: "",
        password: "",
        role: "patient",
        phone: "",
      });
      fetchUsers();
    } catch (err) {
      setFormError(err.response?.data?.error || err.response?.data?.message || "Unable to create user");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6 bg-green-50 min-h-screen">
      <h1 className="text-4xl font-bold text-green-700 mb-6">Clinic Users</h1>

      <div className="bg-white rounded-2xl shadow p-5 mb-6 border border-green-100">
        <h2 className="text-2xl font-semibold text-gray-800 mb-1">Add receptionist, doctor, or patient</h2>
        <p className="text-gray-500 mb-5">
          Create a user in your clinic. They will sign in with the email and password you set.
        </p>

        {formError && <p className="text-red-600 text-sm mb-3">{formError}</p>}
        {successMessage && <p className="text-green-700 text-sm mb-3">{successMessage}</p>}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm text-gray-600">Name</label>
            <input
              type="text"
              className="w-full mt-1 border rounded-lg px-3 py-2"
              placeholder="At least 3 characters"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              type="email"
              className="w-full mt-1 border rounded-lg px-3 py-2"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Password</label>
            <input
              type="password"
              className="w-full mt-1 border rounded-lg px-3 py-2"
              placeholder="Min 6 characters"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Role</label>
            <select
              className="w-full mt-1 border rounded-lg px-3 py-2"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option value="patient">Patient</option>
              <option value="receptionist">Receptionist</option>
              <option value="doctor">Doctor</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-600">Phone (optional)</label>
            <input
              type="text"
              className="w-full mt-1 border rounded-lg px-3 py-2"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={submitting}
              className="bg-emerald-600 text-white px-5 py-2 rounded-lg hover:bg-emerald-700 disabled:opacity-60"
            >
              {submitting ? "Adding..." : "Add user"}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow p-5 border border-green-100">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Users in this clinic</h2>
        {loading && <p className="text-gray-500">Loading users...</p>}
        {!loading && error && <p className="text-red-600">{error}</p>}
        {!loading && !error && users.length === 0 && (
          <p className="text-gray-500">No users found.</p>
        )}
        {!loading && !error && users.length > 0 && (
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 border-b">
                <th className="pb-2">Name</th>
                <th className="pb-2">Email</th>
                <th className="pb-2">Role</th>
                <th className="pb-2">Phone</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-t">
                  <td className="py-2">{u.name || "-"}</td>
                  <td className="py-2">{u.email || "-"}</td>
                  <td className="py-2">
                    <span className="bg-cyan-100 text-cyan-700 px-2 py-1 rounded text-sm">
                      {u.role || "-"}
                    </span>
                  </td>
                  <td className="py-2">{u.phone || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
