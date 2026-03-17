import { useCallback, useEffect, useState } from "react";
import { getQueue, updateQueueStatus } from "../../services/receptionist";
import Navbar from "../../components/RoleNavbar";

export default function Queue() {
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchQueue = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getQueue(date);
      setQueue(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [date]);

  useEffect(() => {
    fetchQueue();
  }, [fetchQueue]);

  const handleUpdate = async (id, status) => {
    try {
      await updateQueueStatus(id, status);
      fetchQueue();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || err.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <>
      <Navbar />

      <div className="p-6 bg-green-50 min-h-screen">
        <h1 className="text-2xl font-bold text-green-600 mb-4">
          Queue (manage)
        </h1>

        {/* Date Picker */}
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 rounded mb-4"
        />

        <div className="bg-white p-4 rounded-xl shadow">
          {loading ? (
            <p>Loading...</p>
          ) : queue.length === 0 ? (
            <p className="text-gray-400 text-center">
              No queue for selected date
            </p>
          ) : (
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-500">
                  <th>Token</th>
                  <th>Patient</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {queue.map((q) => (
                  <tr key={q.id} className="border-t">
                    <td>{q.tokenNumber}</td>
                    <td>{q.appointment?.patient?.name}</td>
                    <td>{q.appointment?.patient?.phone || "-"}</td>

                    <td>
                      <span
                        className={`px-2 py-1 rounded text-sm ${
                          q.status === "waiting"
                            ? "bg-yellow-100 text-yellow-700"
                            : (q.status === "in-progress" || q.status === "in_progress")
                            ? "bg-blue-100 text-blue-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {q.status}
                      </span>
                    </td>

                    <td className="space-x-2">
                      {q.status === "waiting" && (
                        <>
                          <button
                            onClick={() =>
                              handleUpdate(q.id, "in-progress")
                            }
                            className="bg-green-500 text-white px-2 py-1 rounded"
                          >
                            In Progress
                          </button>

                          <button
                            onClick={() =>
                              handleUpdate(q.id, "skipped")
                            }
                            className="bg-gray-300 px-2 py-1 rounded"
                          >
                            Skip
                          </button>
                        </>
                      )}

                      {(q.status === "in-progress" || q.status === "in_progress") && (
                        <button
                          onClick={() =>
                            handleUpdate(q.id, "done")
                          }
                          className="bg-blue-500 text-white px-2 py-1 rounded"
                        >
                          Mark Done
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
}