import { useEffect, useState } from "react";
import { getAppointmentDetails } from "../../services/patient";
import { useParams } from "react-router-dom";

export default function AppointmentDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    getAppointmentDetails(id).then((res) => setData(res.data));
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">
        Appointment Details
      </h2>

      <div className="bg-white p-4 rounded shadow mb-4">
        <p>Date: {data.appointmentDate}</p>
        <p>Time: {data.timeSlot}</p>
        <p>Status: {data.queueEntry?.status}</p>
      </div>

      <div className="bg-white p-4 rounded shadow mb-4">
        <h3 className="font-semibold mb-2 text-lg text-green-700">Prescription</h3>
        {data.prescription ? (
          <div>
            {data.prescription.medicines && Array.isArray(data.prescription.medicines) ? (
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm text-left text-gray-700">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 border">Medicine</th>
                      <th className="px-4 py-2 border">Dosage</th>
                      <th className="px-4 py-2 border">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.prescription.medicines.map((med, index) => (
                      <tr key={index} className="bg-white border-b">
                        <td className="px-4 py-2 border font-medium">{med.name}</td>
                        <td className="px-4 py-2 border">{med.dosage}</td>
                        <td className="px-4 py-2 border">{med.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500 italic">No medicines listed</p>
            )}
            
            {data.prescription.notes && (
              <div className="mt-3 p-3 bg-yellow-50 border border-yellow-100 rounded">
                <span className="font-semibold text-yellow-800">Instructions:</span>
                <p className="text-gray-700 mt-1">{data.prescription.notes}</p>
              </div>
            )}
          </div>
        ) : (
          <p className="text-gray-500 italic">No prescription added yet.</p>
        )}
      </div>

      <div className="bg-white p-4 rounded shadow border-l-4 border-blue-500">
        <h3 className="font-semibold mb-3 text-lg text-blue-700">Report Details</h3>
        {data.report ? (
          <div className="grid gap-3">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-3 bg-gray-50 rounded">
                  <span className="block text-xs font-bold text-gray-500 uppercase">Diagnosis</span>
                  <span className="block text-gray-800 font-medium">{data.report.diagnosis || "-"}</span>
                </div>
                <div className="p-3 bg-gray-50 rounded">
                   <span className="block text-xs font-bold text-gray-500 uppercase">Tests Recommended</span>
                   <span className="block text-gray-800 font-medium">{data.report.testRecommended || "None"}</span>
                </div>
                <div className="p-3 bg-gray-50 rounded">
                   <span className="block text-xs font-bold text-gray-500 uppercase">Doctor</span>
                   <span className="block text-gray-800 font-medium">{data.report.doctor?.name || "-"}</span>
                </div>
             </div>
             
             <div className="mt-2">
                <span className="font-semibold text-gray-700">Remarks / Findings:</span>
                <p className="mt-1 text-gray-600 bg-gray-50 p-3 rounded border border-gray-100">
                  {data.report.remarks || "No remarks"}
                </p>
             </div>
             
             <p className="text-xs text-gray-400 mt-2 text-right">
               Report created on: {new Date(data.report.createdAt).toLocaleString()}
             </p>
          </div>
        ) : (
          <p className="text-gray-500 italic">No report uploaded yet.</p>
        )}
      </div>
    </div>
  );
}