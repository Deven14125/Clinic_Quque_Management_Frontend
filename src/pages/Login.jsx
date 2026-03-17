import { useState } from "react";
import API from "../services/api";
import { saveAuth } from "../utils/Auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
	const [form, setForm] = useState({});
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	const handleLogin = async (e) => {
		e.preventDefault();
		try {
			setLoading(true);

			const res = await API.post("/auth/login", form);
			const auth = saveAuth(res.data);

			if (!auth.token) {
				throw new Error("Login response did not include a token");
			}

			alert("Login successful!");

			const role = String(auth.user?.role || auth.user?.UserRole || "")
				.trim()
				.toLowerCase();

			if (role === "admin") navigate("/admin");
			else if (role === "doctor") navigate("/doctor");
			else if (role === "patient") navigate("/patient");
			else if (role === "receptionist") navigate("/receptionist");
			else navigate("/dashboard");

		} catch (err) {
			alert(
				err.response?.data?.error ||
				err.response?.data?.message ||
				err.message ||
				"Login failed"
			);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-500 via-green-600 to-teal-700">

			<form
				onSubmit={handleLogin}
				className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl w-[360px] border border-white/30"
			>

				<h2 className="text-3xl font-semibold text-gray-800 text-center">
					Clinic Queue
				</h2>
				<p className="text-gray-500 text-sm text-center mb-6">
					Sign in to continue
				</p>


				<div className="mb-4">
					<label className="text-sm text-gray-600">Email</label>
					<input
						type="email"
						placeholder="admin1"
						className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition"
						value={form.email || ""}
						onChange={(e) =>
							setForm({ ...form, email: e.target.value })
						}
					/>
				</div>


				<div className="mb-5">
					<label className="text-sm text-gray-600">Password</label>
					<input
						type="password"
						placeholder="••••••••"
						className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition"
						value={form.password || ""}
						onChange={(e) =>
							setForm({ ...form, password: e.target.value })
						}
					/>
				</div>

				<button
					type="submit"
					disabled={loading}
					className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-lg font-medium transition duration-200 shadow-md hover:shadow-lg"
				>
					{loading ? "Logging in..." : "Sign in"}
				</button>

				<p className="text-xs text-gray-400 text-center mt-4">
					© 2026 Clinic Queue System
				</p>
			</form>
		</div>
	);
}