import { useState } from "react";
import { addReport } from "../../services/doctor";
import { useNavigate } from "react-router-dom";

export default function Report() {
  const [appointmentId, setAppointmentId] = useState("");
  const [form, setForm] = useState({
    diagnosis: "",
    testRecommended: "",
    remarks: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addReport(appointmentId, form);

      alert("Report added successfully!");
      navigate("/doctor");
    } catch (err) {
      alert(err.response?.data?.error || "Error");
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-xl font-bold text-green-600 mb-4">
        Add Report
      </h2>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow">

        <input
          type="number"
          placeholder="Appointment ID"
          className="w-full border p-2 rounded mb-4"
          value={appointmentId}
          onChange={(e) => setAppointmentId(e.target.value)}
          required
        />

        <input
          placeholder="Diagnosis"
          className="w-full border p-2 rounded mb-3"
          value={form.diagnosis}
          onChange={(e) =>
            setForm({ ...form, diagnosis: e.target.value })
          }
        />

        <input
          placeholder="Test Recommended"
          className="w-full border p-2 rounded mb-3"
          value={form.testRecommended}
          onChange={(e) =>
            setForm({ ...form, testRecommended: e.target.value })
          }
        />

        <textarea
          placeholder="Remarks"
          className="w-full border p-2 rounded mb-4"
          value={form.remarks}
          onChange={(e) =>
            setForm({ ...form, remarks: e.target.value })
          }
        />

        <button className="bg-green-500 text-white px-4 py-2 rounded w-full">
          Submit Report
        </button>
      </form>
    </div>
  );
}