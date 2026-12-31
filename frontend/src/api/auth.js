import api from "./client";

// adminCode is needed for admins only. The backend checks it.
export async function login(phone, password, adminCode) {
  const res = await api.post("/api/auth/login", { phone, password, admin_code: adminCode });
  localStorage.setItem("token", res.token);
  localStorage.setItem("user", JSON.stringify(res.data));
  return res.data; // role: admin | receptionist | student ...
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

export function getUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

// Creates a new school together with its admin.
// The path and field names are not yet confirmed against auth_controller.py
export const registerAdmin = ({ school_name, campus, name, phone, password, admin_code }) =>
  api.post("/api/auth/register-admin", {
    school_name,
    campuses: [campus],
    name,
    phone,
    password,
    admin_code,
  });
