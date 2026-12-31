import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Home from "../pages/Home";
import AdminLogin from "../pages/AdminLogin";
import Login from "../pages/Login";
import Register from "../pages/Register";
import StudentRegister from "../pages/StudentRegister";
import Students from "../pages/Students";
import StudentForm from "../pages/StudentForm";
import ImportStudents from "../pages/ImportStudents";
import StudentCard from "../pages/StudentCard";
import StudentPortal from "../pages/StudentPortal";
import WeeklyOff from "../pages/WeeklyOff";
import AdminDashboard from "../pages/AdminDashboard";
import WeeklyOffAlert from "../components/WeeklyOffAlert";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/register" element={<Register />} />
      <Route path="/student/register" element={<StudentRegister />} />

      <Route element={<ProtectedRoute role="student" />}>
        <Route path="/student" element={<StudentPortal />} />
      </Route>

      <Route element={<ProtectedRoute role="admin" />}>
        <Route element={<WeeklyOffAlert />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/students/new" element={<StudentForm />} />
          <Route path="/students/import" element={<ImportStudents />} />
          <Route path="/students/:id/edit" element={<StudentForm />} />
          <Route path="/students/:id/card" element={<StudentCard />} />
          <Route path="/weekly-off" element={<WeeklyOff />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
