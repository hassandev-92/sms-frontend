import api from "./client";

// Admin and receptionist. date: "2027-01-01", empty means today
export const getDayAttendance = (date) =>
  api.get("/api/attendance", { params: date ? { date } : {} });

// Admin only. data: { name, phone, campus, password }
export const addReceptionist = (data) => api.post("/api/receptionists", data);
