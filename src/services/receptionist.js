import API from "./api";

export const getQueue = (date) => API.get(`/queue?date=${date}`);

export const updateQueueStatus = (id, status) => API.patch(`/queue/${id}`, { status });