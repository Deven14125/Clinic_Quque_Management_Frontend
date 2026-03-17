import { useNavigate } from "react-router-dom";

export default function PatientDashboard() {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-green-600 mb-4">
        Patient Dashboard
      </h1>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-semibold mb-2">Welcome</h2>
        <p className="text-gray-500 mb-4">
          Book appointments, view prescriptions & reports.
        </p>

        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => navigate("/patient/book")}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Book Appointment
          </button>

          <button
            onClick={() => navigate("/patient/appointments")}
            className="bg-gray-200 px-4 py-2 rounded"
          >
            My Appointments
          </button>

          <button
            onClick={() => navigate("/patient/prescriptions")}
            className="bg-gray-200 px-4 py-2 rounded"
          >
            My Prescriptions
          </button>

          <button
            onClick={() => navigate("/patient/reports")}
            className="bg-gray-200 px-4 py-2 rounded"
          >
            My Reports
          </button>
        </div>
      </div>
    </div>
  );
}