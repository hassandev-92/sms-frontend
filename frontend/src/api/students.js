import api from "./client";

// Admin student routes
// NOTE: confirm the search/status parameter names in student_controller.py
export const getStudents = (params) => api.get("/api/students", { params });

export const getStudent = (id) => api.get(`/api/students/${id}`);

export const addStudent = (data) => api.post("/api/students", data);

export const updateStudent = (id, data) => api.put(`/api/students/${id}`, data);

export const deleteStudent = (id) => api.delete(`/api/students/${id}`);

export const approveStudent = (id, section) =>
  api.put(`/api/students/${id}/approve`, { section });

export const rejectStudent = (id) => api.put(`/api/students/${id}/reject`);

export const getStudentCard = (id) => api.get(`/api/students/${id}/card`);

export function importStudents(file) {
  const form = new FormData();
  form.append("file", file); // NOTE: the field name "file" is not confirmed yet
  return api.post("/api/students/import", form);
}
