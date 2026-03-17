import API from "./api";

export const getClinicInfo = () => API.get("/admin/clinic");

export const getUsers = () => API.get("/admin/users");

export const createUser = (data) => API.post("/admin/users", data);