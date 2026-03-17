import './index.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/login';
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import RoleNavbar from './components/RoleNavbar';
import Prescription from './pages/doctor/Prescription';
import Report from './pages/doctor/Report'
import PatientDashboard from './pages/patient/PatientDashboard';
import BookAppointment from './pages/patient/BookAppointment';
import AppointmentDetails from './pages/patient/AppointmentDetails';
import MyPrescriptions from './pages/patient/MyPrescriptions';
import MyReports from './pages/patient/MyReports';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import Queue from './pages/receptionist/Quque';
import TVDisplay from './pages/receptionist/TVDisplay';
import MyAppointments from './pages/patient/MyAppointments';

const ProtectedRoute = ({ children }) => {
	const token = localStorage.getItem("token");
	if (!token) {
		return <Navigate to="/" replace />;
	}
	return children;
};

const DoctorLayout = ({ children }) => {
	return (
		<ProtectedRoute>
			<RoleNavbar role="doctor" />
			{children}
		</ProtectedRoute>
	);
};

const PatientLayout = ({ children }) => {
	return (
		<ProtectedRoute>
			<RoleNavbar role="patient" />
			{children}
		</ProtectedRoute>
	);
};

const AdminLayout = ({ children }) => {
	return (
		<ProtectedRoute>
			<RoleNavbar role="admin" />
			{children}
		</ProtectedRoute>
	);
};

function App() {
	return (
		<Router>
			<Routes>
				<Route path="/" element={<Login />} />

				<Route
					path="/doctor"
					element={
						<DoctorLayout>
							<DoctorDashboard />
						</DoctorLayout>
					}
				/>
				<Route
					path="/addPrescription"
					element={
						<DoctorLayout>
							<Prescription />
						</DoctorLayout>
					}
				/>

				<Route
					path="/addReport"
					element={
						<DoctorLayout>
							<Report />
						</DoctorLayout>
					}
				/>

				<Route path='/patient' element={<PatientLayout>
					<PatientDashboard /></PatientLayout>} />

				<Route path="/patient/book" element={<PatientLayout><BookAppointment /></PatientLayout>} />
				<Route path="/patient/appointments" element={<PatientLayout><MyAppointments /></PatientLayout>} />
				<Route path="/patient/appointments/:id" element={<PatientLayout><AppointmentDetails /></PatientLayout>} />
				<Route path="/patient/prescriptions" element={<PatientLayout><MyPrescriptions /></PatientLayout>} />
				<Route path="/patient/reports" element={<PatientLayout><MyReports /></PatientLayout>} />

				<Route path='/dashboard' element={<Navigate to='/patient' replace />} />
				<Route path='*' element={<Navigate to='/' replace />} />

				<Route path='/admin' element={<AdminLayout><AdminDashboard /></AdminLayout>} />
				<Route path='/admin/users' element={<AdminLayout><AdminUsers /></AdminLayout>} />
				
				<Route path='/receptionist' element={<ProtectedRoute><Queue/></ProtectedRoute>} />
				<Route path="/receptionist/display" element={<ProtectedRoute><TVDisplay /></ProtectedRoute>} />
			</Routes>
		</Router>
	);
}

export default App;	