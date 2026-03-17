import { useState } from "react";
import { bookAppointment } from "../../services/patient";

export default function BookAppointment() {
	const [form, setForm] = useState({
		appointmentDate: "",
		timeSlot: "",
	});

	const handleSubmit = async (e) => {
		e.preventDefault();

		try {
			await bookAppointment(form);
			alert("Appointment booked!");
		} catch (err) {
			alert(err.response?.data?.error || "Error");
		}
	};

	return (
		<div className="p-6 max-w-xl mx-auto">
			<h2 className="text-xl font-bold text-green-600 mb-4">
				Book Appointment
			</h2>

			<form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow">

				<input
					type="date"
					className="w-full border p-2 rounded mb-4"
					onChange={(e) =>
						setForm({ ...form, appointmentDate: e.target.value })
					}
				/>

				<select
					className="w-full border p-2 rounded mb-4"
					onChange={(e) =>
						setForm({ ...form, timeSlot: e.target.value })
					}
				>
					<option>Select slot</option>
					<option>10:00-10:15</option>
					<option>10:15-10:30</option>
					<option>10:30-10:45</option>
					<option>10:45-11:00</option>
					<option>11:00-11:15</option>
					<option>11:15-11:30</option>
					<option>11:30-11:45</option>
					<option>11:45-12:00</option>
					<option>12:00-12:15</option>
					<option>12:15-12:30</option>
					<option>12:30-12:45</option>
					<option>12:45-01:00</option>
				</select>

				<button className="bg-green-500 text-white px-4 py-2 rounded">
					Book
				</button>
			</form>
		</div>
	);
}