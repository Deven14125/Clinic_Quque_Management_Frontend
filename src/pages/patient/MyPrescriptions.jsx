import { useEffect, useState } from "react";
import { getMyPrescriptions } from "../../services/patient";

export default function MyPrescriptions() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPrescriptions = async () => {
      try {
        const res = await getMyPrescriptions();
        setData(Array.isArray(res.data) ? res.data : res.data?.data || []);
      } catch (err) {
        setError(err.response?.data?.error || err.response?.data?.message || "Unable to load prescriptions");
      } finally {
        setLoading(false);
      }
    };

    fetchPrescriptions();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold text-green-600 mb-4">My Prescriptions</h2>

      <div className="bg-white p-4 rounded shadow">
        {loading && <p className="text-gray-500">Loading prescriptions...</p>}

        {!loading && error && <p className="text-red-600">{error}</p>}

        {!loading && !error && data.length === 0 && (
          <p className="text-gray-500">No prescriptions found.</p>
        )}

        {!loading && !error && data.length > 0 && (
          <div className="space-y-3">
            {data.map((item) => (
              <div key={item.id || item.appointmentId} className="border rounded p-3">
                <p className="font-medium text-gray-700">
                  Appointment: {item.appointmentId || item.appointment?.id || "-"}
                </p>
                <p className="text-sm text-gray-600">
                  Medicine: {item.medicine || item.medication || item.notes || "-"}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
