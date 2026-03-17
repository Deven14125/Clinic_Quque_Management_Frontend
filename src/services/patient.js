import API from "./api";

export const bookAppointment = (data) => API.post("/appointments", data);

export const getMyAppointments = () => API.get("/appointments/my");

export const getAppointmentDetails = (id) => API.get(`/appointments/${id}`);

export const getMyPrescriptions = () => API.get("/prescriptions/my");

export const getMyReports = () => API.get("/reports/my");