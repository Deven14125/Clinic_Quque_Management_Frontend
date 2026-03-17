import { useEffect, useState } from "react";
import { getDoctorQueue, addPrescription, addReport } from "../../services/doctor";

const normalizeQueue = (payload) => {
	if (Array.isArray(payload)) {
		return payload;
	}

	if (Array.isArray(payload?.data)) {
		return payload.data;
	}

	if (Array.isArray(payload?.queue)) {
		return payload.queue;
	}

	if (Array.isArray(payload?.items)) {
		return payload.items;
	}

	return [];
};

export default function DoctorDashboard() {
	const [queue, setQueue] = useState([]);
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);
	
	const [selectedAppointmentId, setSelectedAppointmentId] = useState(null);
	
	const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);
	const [prescriptionData, setPrescriptionData] = useState({ name: "", dosage: "", duration: "", notes: "" });
	
	const [showReportModal, setShowReportModal] = useState(false);
	const [reportData, setReportData] = useState({ diagnosis: "", testRecommended: "", remarks: "" });

	const openPrescriptionModal = (appointmentId) => {
		setSelectedAppointmentId(appointmentId);
		setPrescriptionData({ name: "", dosage: "", duration: "3 days", notes: "" });
		setShowPrescriptionModal(true);
	};

	const openReportModal = (appointmentId) => {
		setSelectedAppointmentId(appointmentId);
		setReportData({ diagnosis: "", testRecommended: "", remarks: "" });
		setShowReportModal(true);
	};

	const closeModals = () => {
		setShowPrescriptionModal(false);
		setShowReportModal(false);
		setSelectedAppointmentId(null);
	};

	const handleSubmitPrescription = async (e) => {
		e.preventDefault();
		if (!selectedAppointmentId) return;

		try {
			await addPrescription(selectedAppointmentId, {
				medicines: [{
					name: prescriptionData.name,
					dosage: prescriptionData.dosage,
					duration: prescriptionData.duration,
				}],
				notes: prescriptionData.notes
			});
			alert("Prescription added successfully!");
			closeModals();
		} catch (err) {
			console.error(err);
			alert(`Failed: ${err.response?.data?.error || err.message}`);
		}
	};

	const handleSubmitReport = async (e) => {
		e.preventDefault();
		if (!selectedAppointmentId) return;

		try {
			await addReport(selectedAppointmentId, reportData);
			alert("Report added successfully!");
			closeModals();
		} catch (err) {
			console.error(err);
			alert(`Failed: ${err.response?.data?.error || err.message}`);
		}
	};


	const fetchQueue = async () => {
		try {
			setLoading(true);
			setError("");
			
			const today = new Date().toISOString().split("T")[0];
			const res = await getDoctorQueue(today);

			setQueue(normalizeQueue(res.data));
		} catch (err) {
			console.error(err);

			if (err.response?.status === 401) {
				setError("Session expired. Please login again.");
			} else if (err.response?.status === 403) {
				setError("Access denied.");
			} else {
				setError("Unable to load queue. Try again.");
			}
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchQueue();
		const intervalId = setInterval(fetchQueue, 15000);

		return () => clearInterval(intervalId);
	}, []);

	return (
		<div className="p-6">
			<div className="flex items-center justify-between mb-4">
				<h1 className="text-2xl font-bold text-green-600">
					Today's Queue
				</h1>
				<button
					onClick={fetchQueue}
					className="text-sm bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
				>
					Refresh
				</button>
			</div>
			{error && (
				<div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded mb-4 flex justify-between items-center">
					<span>{error}</span>

					<button
						onClick={fetchQueue}
						className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
					>
						Retry
					</button>
				</div>
			)}
			<div className="bg-white rounded-xl shadow p-4">
				{loading && (
					<p className="text-sm text-gray-500 mb-3">Loading queue...</p>
				)}
				<table className="w-full text-left">
					<thead>
						<tr className="text-gray-500">
							<th>Token</th>
							<th>Patient</th>
							<th>Status</th>
							<th>Appointment ID</th>
							<th>Actions</th>
						</tr>
					</thead>

					<tbody>
						{queue.map((q) => (
							<tr key={q.id || q.appointmentId || q.tokenNumber || q.tokenNo} className="border-t">
								<td>{q.tokenNumber || q.tokenNo || q.queueToken || q.token || q.queueEntry?.tokenNumber || "-"}</td>
								<td>{q.patientName || q.patient?.fullName || q.patient?.name || q.user?.name || "-"}</td>

								<td>
									<span
										className={`px-2 py-1 rounded text-sm ${(q.status || q.queueEntry?.status || q.appointmentStatus || "waiting") === "waiting"
											? "bg-yellow-100 text-yellow-700"
											: ((q.status || q.queueEntry?.status || q.appointmentStatus) === "in_progress" || (q.status || q.queueEntry?.status || q.appointmentStatus) === "in-progress")
												? "bg-blue-100 text-blue-700"
												: "bg-green-100 text-green-700"
											}`}
									>
										{(q.status || q.queueEntry?.status || q.appointmentStatus || "waiting").replace("_", "-")}
									</span>
								</td>

								<td>{q.appointmentId || q.appointment?.id || q.id || "-"}</td>

								<td className="space-x-2">
									<button 
										onClick={() => openPrescriptionModal(q.appointmentId || q.appointment?.id || q.id)}
										className="bg-green-500 text-white px-3 py-1 rounded"
									>
										Add Medicine
									</button>

									<button 
										onClick={() => openReportModal(q.appointmentId || q.appointment?.id || q.id)}
										className="bg-blue-500 text-white px-3 py-1 rounded"
									>
										Add Report
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>

				{queue.length === 0 && (
					<div className="flex flex-col items-center justify-center py-10 text-gray-500">
						<div className="text-5xl mb-3">🩺</div>
						<p className="text-lg font-medium">No patients in queue</p>
						<p className="text-sm text-gray-400">
							New appointments will appear here. Click Refresh if one was just added.
						</p>
					</div>
				)}
			</div>

			{showPrescriptionModal && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
					<div className="bg-white rounded-lg p-6 w-full max-w-md">
						<h2 className="text-xl font-bold mb-4">Add Prescription</h2>
						<form onSubmit={handleSubmitPrescription}>
							<div className="mb-4">
								<label className="block text-gray-700 text-sm font-bold mb-2">
									Medicine Name
								</label>
								<input
									type="text"
									className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
									value={prescriptionData.name}
									onChange={(e) => setPrescriptionData({ ...prescriptionData, name: e.target.value })}
									required
								/>
							</div>
							<div className="mb-4">
								<label className="block text-gray-700 text-sm font-bold mb-2">
									Dosage
								</label>
								<input
									type="text"
									className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
									value={prescriptionData.dosage}
									onChange={(e) => setPrescriptionData({ ...prescriptionData, dosage: e.target.value })}
									placeholder="e.g. 500mg"
									required
								/>
							</div>
							<div className="mb-4">
								<label className="block text-gray-700 text-sm font-bold mb-2">
									Duration
								</label>
								<input
									type="text"
									className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
									value={prescriptionData.duration}
									onChange={(e) => setPrescriptionData({ ...prescriptionData, duration: e.target.value })}
									placeholder="e.g. 5 days"
									required
								/>
							</div>
							<div className="mb-4">
								<label className="block text-gray-700 text-sm font-bold mb-2">
									Notes / Instructions
								</label>
								<textarea
									className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
									value={prescriptionData.notes}
									onChange={(e) => setPrescriptionData({ ...prescriptionData, notes: e.target.value })}
									placeholder="e.g. Take after food"
								/>
							</div>
							<div className="flex items-center justify-end">
								<button
									type="button"
									className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
									onClick={() => setShowPrescriptionModal(false)}
								>
									Cancel
								</button>
								<button
									type="submit"
									className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
								>
									Save
								</button>
							</div>
						</form>
					</div>
				</div>
			)}

			{showReportModal && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
					<div className="bg-white rounded-lg p-6 w-full max-w-md">
						<h2 className="text-xl font-bold mb-4">Add Report</h2>
						<form onSubmit={handleSubmitReport}>
							<div className="mb-4">
								<label className="block text-gray-700 text-sm font-bold mb-2">
									Diagnosis
								</label>
								<input
									type="text"
									className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
									value={reportData.diagnosis}
									onChange={(e) => setReportData({ ...reportData, diagnosis: e.target.value })}
									placeholder="e.g. Viral Fever"
									required
								/>
							</div>
							<div className="mb-4">
								<label className="block text-gray-700 text-sm font-bold mb-2">
									Test Recommended / Report Name
								</label>
								<input
									type="text"
									className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
									value={reportData.testRecommended}
									onChange={(e) => setReportData({ ...reportData, testRecommended: e.target.value })}
									placeholder="e.g. CBC, X-Ray"
									required
								/>
							</div>
							<div className="mb-4">
								<label className="block text-gray-700 text-sm font-bold mb-2">
									Details / Remarks
								</label>
								<textarea
									className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
									value={reportData.remarks}
									onChange={(e) => setReportData({ ...reportData, remarks: e.target.value })}
									placeholder="Additional details..."
									required
								/>
							</div>
							<div className="flex items-center justify-end">
								<button
									type="button"
									className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded mr-2"
									onClick={() => setShowReportModal(false)}
								>
									Cancel
								</button>
								<button
									type="submit"
									className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
								>
									Save
								</button>
							</div>
						</form>
					</div>
				</div>
			)}
		</div>
	);
}