import { useEffect, useState } from "react";
import { getMyAppointments } from "../../services/patient";
import { useNavigate } from "react-router-dom";

export default function PatientAppointmentsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const normalizeAppointments = (payload) => {
    if (Array.isArray(payload)) {
      return payload;
    }

    if (Array.isArray(payload?.data)) {
      return payload.data;
    }

    if (Array.isArray(payload?.appointments)) {
      return payload.appointments;
    }

    return [];
  };

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await getMyAppointments();
        setData(normalizeAppointments(res.data));
      } catch (err) {
        setError(err.response?.data?.error || err.response?.data?.message || "Unable to load appointments");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  return (
    <div className="min-h-screen bg-green-50 px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-teal-700 mb-8">
          My Appointments
        </h2>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 px-8 py-7">
          {loading && <p className="text-gray-500">Loading appointments...</p>}

          {!loading && error && <p className="text-red-600">{error}</p>}

          {!loading && !error && data.length === 0 && (
            <p className="text-gray-500">No appointments found.</p>
          )}

          {!loading && !error && data.length > 0 && (
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-600 border-b border-gray-100">
                  <th className="pb-4 font-semibold">Date</th>
                  <th className="pb-4 font-semibold">Time</th>
                  <th className="pb-4 font-semibold">Token</th>
                  <th className="pb-4 font-semibold">Status</th>
                  <th className="pb-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.map((appointment) => {
                  const status = appointment.queueEntry?.status || appointment.status || "waiting";
                  const token = appointment.queueEntry?.tokenNumber || appointment.tokenNumber || appointment.token || appointment.queueToken || "-";

                  return (
                    <tr key={appointment.id} className="border-b border-gray-100 last:border-b-0">
                      <td className="py-5 text-gray-700">{appointment.appointmentDate || "-"}</td>
                      <td className="py-5 text-gray-700">{appointment.timeSlot || "-"}</td>
                      <td className="py-5 text-gray-700">{token}</td>
                      <td className="py-5">
                        <span className="inline-flex rounded-md bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-800 capitalize">
                          {String(status).replaceAll("_", " ")}
                        </span>
                      </td>
                      <td className="py-5">
                        <button
                          onClick={() => navigate(`/patient/appointments/${appointment.id}`)}
                          className="rounded-xl bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800"
                        >
                          Medicines & report
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}