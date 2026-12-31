import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Eye, EyeOff, GraduationCap } from "lucide-react";
import { login, logout } from "../api/auth";

export default function LoginForm({ role, title, subtitle }) {
  const isAdmin = role === "admin";
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [adminCode, setAdminCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(phone.trim(), password, adminCode.trim());
      if (user.role !== role) {
        logout();
        toast.error(isAdmin ? "This login is for admins only" : "This login is for students only");
        return;
      }
      queryClient.clear(); // clear the previous user's cache
      navigate(isAdmin ? "/students" : "/student", { replace: true });
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  const link = "font-semibold text-board-600 hover:underline";

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-board-900 p-12 text-white lg:flex">
        <span className="flex size-12 items-center justify-center rounded-xl bg-marigold text-board-900">
          <GraduationCap size={26} />
        </span>
        <div>
          <h2 className="font-display text-5xl leading-tight font-bold">
            Every student record in one place.
          </h2>
          <p className="mt-4 max-w-md text-white/70">
            Approve admissions, create ID cards and import a whole class from a CSV file.
          </p>
        </div>
        <p className="text-sm text-white/50">School Management System</p>
      </div>

      <div className="flex items-center justify-center bg-white p-6">
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-5">
          <div>
            <h1 className="font-display text-3xl font-bold">{title}</h1>
            <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
          </div>
          <label className="block text-sm font-medium">
            Phone
            <input className="field mt-1.5" type="tel" autoComplete="username" placeholder="03XXXXXXXXX"
              value={phone} onChange={(e) => setPhone(e.target.value)} required />
          </label>
          <label className="block text-sm font-medium">
            Password
            <span className="relative mt-1.5 block">
              <input className="field !pr-11" type={show ? "text" : "password"} autoComplete="current-password"
                value={password} onChange={(e) => setPassword(e.target.value)} required />
              <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}
                className="icon-btn absolute top-1/2 right-1 -translate-y-1/2">
                {show ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </span>
          </label>
          {isAdmin && (
            <label className="block text-sm font-medium">
              Admin code
              <input className="field mt-1.5" type="password" autoComplete="off" required
                value={adminCode} onChange={(e) => setAdminCode(e.target.value)} />
            </label>
          )}
          <button disabled={loading} className="btn-primary w-full">
            {loading ? "Logging in..." : "Log in"}
          </button>
          <p className="text-center text-sm text-slate-600">
            {isAdmin ? (
              <>New school? <Link to="/register" className={link}>Register</Link></>
            ) : (
              <>School admin? <Link to="/admin/login" className={link}>Admin log in</Link></>
            )}
            {" "}or <Link to="/" className={link}>go home</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
