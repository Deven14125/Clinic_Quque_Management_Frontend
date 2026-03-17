import API from "./api";

export const getDoctorQueue = (date) => API.get("/doctor/queue", { params: { date } });

export const addPrescription = (appointmentId, data) => API.post(`/prescriptions/${appointmentId}`, data);

export const addReport = (appointmentId, data) => API.post(`/reports/${appointmentId}`, data);