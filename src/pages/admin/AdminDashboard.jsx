import { useEffect, useState } from "react";
import { getClinicInfo } from "../../services/admin";

export default function AdminDashboard() {
  const [clinic, setClinic] = useState(null);

  useEffect(() => {
    getClinicInfo().then((res) => setClinic(res.data));
  }, []);

  if (!clinic) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 bg-green-50 min-h-screen">
        <h1 className="text-2xl font-bold text-green-600 mb-4">
          My Clinic
        </h1>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold">
            {clinic.name}
          </h2>

          <p className="mt-2">
            Clinic Code:{" "}
            <span className="bg-gray-200 px-2 py-1 rounded">
              {clinic.code}
            </span>
          </p>

          <p className="text-gray-500 mt-2">
            Share this code with users to join clinic
          </p>

          <div className="mt-4 flex gap-6 text-sm">
            <p>Users: {clinic.userCount}</p>
            <p>Appointments: {clinic.appointmentCount}</p>
            <p>Queue: {clinic.queueCount}</p>
          </div>
        </div>
    </div>
  );
}