import api from "./client";

// Routes for the logged-in student
export const generateMyCard = () => api.post("/api/students/me/card");

export const getMyCard = () => api.get("/api/students/me/card");

export const regenerateMyCard = () => api.post("/api/students/me/card/regenerate");

export const getMyNotifications = () => api.get("/api/students/me/notifications");

// res.data = records, res.stats = { total, present, absent, percentage }
export const getMyAttendance = () => api.get("/api/students/me/attendance");
