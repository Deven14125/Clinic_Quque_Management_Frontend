import { useEffect, useState } from "react";
import { getQueue } from "../../services/receptionist";
import Navbar from "../../components/RoleNavbar";

export default function TVDisplay() {
  const [queue, setQueue] = useState([]);
  const date = new Date().toISOString().split("T")[0];

  const fetchQueue = async () => {
    const res = await getQueue(date);
    setQueue(res.data);
  };

  useEffect(() => {
    fetchQueue();

    const interval = setInterval(fetchQueue, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Navbar />

      <div className="p-6 bg-green-50 min-h-screen">
        <h1 className="text-2xl font-bold text-green-600 mb-4">
          TV Display - Queue
        </h1>

        <div className="bg-white p-6 rounded-xl shadow">
          {queue.length === 0 ? (
            <p className="text-gray-400 text-center">
              No patients
            </p>
          ) : (
            <div className="space-y-4">
              {queue.map((q) => (
                <div
                  key={q.id}
                  className="flex items-center gap-4 text-lg"
                >
                  <span className="bg-green-600 text-white px-3 py-1 rounded">
                    {q.tokenNumber}
                  </span>

                  <span>
                    {q.appointment?.patient?.name}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}