import { useState } from "react";
import { addPrescription } from "../../services/doctor";
import { useNavigate } from "react-router-dom";

export default function Prescription() {
  const [appointmentId, setAppointmentId] = useState("");
  const [medicines, setMedicines] = useState([
    { name: "", dosage: "", duration: "" },
  ]);
  const [notes, setNotes] = useState("");

  const navigate = useNavigate();

  const handleMedicineChange = (index, field, value) => {
    const updated = [...medicines];
    updated[index][field] = value;
    setMedicines(updated);
  };

  const addMoreMedicine = () => {
    setMedicines([...medicines, { name: "", dosage: "", duration: "" }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addPrescription(appointmentId, {
        medicines,
        notes,
      });

      alert("Prescription added successfully!");
      navigate("/doctor");
    } catch (err) {
      alert(err.response?.data?.error || "Error");
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-xl font-bold text-green-600 mb-4">
        Add Prescription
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

        {medicines.map((med, index) => (
          <div key={index} className="grid grid-cols-3 gap-2 mb-3">
            <input
              placeholder="Medicine Name"
              className="border p-2 rounded"
              value={med.name}
              onChange={(e) =>
                handleMedicineChange(index, "name", e.target.value)
              }
            />
            <input
              placeholder="Dosage"
              className="border p-2 rounded"
              value={med.dosage}
              onChange={(e) =>
                handleMedicineChange(index, "dosage", e.target.value)
              }
            />
            <input
              placeholder="Duration"
              className="border p-2 rounded"
              value={med.duration}
              onChange={(e) =>
                handleMedicineChange(index, "duration", e.target.value)
              }
            />
          </div>
        ))}

        <button
          type="button"
          onClick={addMoreMedicine}
          className="text-sm text-green-600 mb-4"
        >
          + Add another medicine
        </button>

        <textarea
          placeholder="Notes"
          className="w-full border p-2 rounded mb-4"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <button className="bg-green-500 text-white px-4 py-2 rounded w-full">
          Submit Prescription
        </button>
      </form>
    </div>
  );
}