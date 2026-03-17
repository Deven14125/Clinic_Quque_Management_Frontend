import { getUser, logout } from "../utils/Auth";
import { useNavigate } from "react-router-dom";

const NAV_CONFIG = {
  doctor: {
    rootClass: "bg-green-600 text-white px-6 py-3 flex justify-between items-center shadow",
    clinicBadgeClass: "text-sm bg-green-500 px-2 py-1 rounded",
    roleBadgeClass: "text-xs bg-green-700 px-2 py-1 rounded",
    logoutClass: "bg-white text-green-600 px-3 py-1 rounded hover:bg-gray-100",
    links: [
      { label: "Today's Queue", path: "/doctor" },
      { label: "Add Prescription", path: "/addPrescription" },
      { label: "Add Report", path: "/addReport" },
    ],
  },
  admin: {
    rootClass: "bg-green-800 text-white px-6 py-3 flex justify-between items-center shadow",
    clinicBadgeClass: "text-sm bg-green-700 px-2 py-1 rounded",
    roleBadgeClass: "text-xs bg-green-600 px-2 py-1 rounded",
    logoutClass: "bg-white text-green-800 px-3 py-1 rounded hover:bg-gray-100",
    links: [
      { label: "My Clinic", path: "/admin" },
      { label: "Users", path: "/admin/users" },
    ],
  },
  patient: {
    rootClass: "bg-teal-700 text-white px-6 py-3 flex justify-between items-center shadow",
    clinicBadgeClass: "text-sm bg-teal-600 px-2 py-1 rounded",
    roleBadgeClass: "text-xs bg-teal-500 px-2 py-1 rounded",
    logoutClass: "bg-white text-teal-700 px-3 py-1 rounded hover:bg-gray-100",
    links: [
      { label: "Dashboard", path: "/patient" },
      { label: "Book Appointment", path: "/patient/book" },
      { label: "My Appointments", path: "/patient/appointments" },
      { label: "My Prescriptions", path: "/patient/prescriptions" },
      { label: "My Reports", path: "/patient/reports" },
    ],
  },
  receptionist: {
    rootClass: "bg-emerald-700 text-white px-6 py-3 flex justify-between items-center shadow",
    clinicBadgeClass: "text-sm bg-emerald-600 px-2 py-1 rounded",
    roleBadgeClass: "text-xs bg-emerald-500 px-2 py-1 rounded",
    logoutClass: "bg-white text-emerald-700 px-3 py-1 rounded hover:bg-gray-100",
    links: [
      { label: "Queue (manage)", path: "/receptionist" },
      { label: "TV display", path: "/receptionist/display" },
    ],
  },
};

export default function RoleNavbar({ role }) {
  const user = getUser();
  const navigate = useNavigate();
  const normalizedRole = String(role || user?.role || "").trim().toLowerCase();
  const config = NAV_CONFIG[normalizedRole] || NAV_CONFIG.patient;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className={config.rootClass}>
      <div className="flex items-center gap-3">
        <h1 className="font-semibold text-lg">Clinic Queue</h1>
        <span className={config.clinicBadgeClass}>{user?.clinicName}</span>
        <span className={config.roleBadgeClass}>{user?.role}</span>
      </div>

      <div className="flex gap-4 text-sm items-center">
        {config.links.map((link) => (
          <button key={link.path} onClick={() => navigate(link.path)} className="hover:underline">
            {link.label}
          </button>
        ))}

        <button onClick={handleLogout} className={config.logoutClass}>
          Logout
        </button>
      </div>
    </div>
  );
}
