import { Link, useNavigate } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { getUser, logout } from "../api/auth";

export default function Header() {
  const navigate = useNavigate();
  const user = localStorage.getItem("token") ? getUser() : null;
  const dashboard = { admin: "/students", student: "/student" }[user?.role];

  function handleLogout() {
    logout();
    navigate("/", { replace: true });
  }

  const link = "rounded-lg px-3 py-2 text-sm font-semibold hover:bg-white/10";

  return (
    <header className="bg-board-900 text-white print:hidden">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 p-4">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-marigold text-board-900">
            <GraduationCap size={22} />
          </span>
          <span className="font-display text-lg font-bold">School Management</span>
        </Link>
        <nav className="flex flex-wrap items-center gap-1">
          <Link to="/" className={link}>Home</Link>
          {dashboard ? (
            <>
              <Link to={dashboard} className={link}>My dashboard</Link>
              <button onClick={handleLogout} className={link}>Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" className={link}>Student log in</Link>
              <Link to="/admin/login" className={link}>Admin log in</Link>
              <Link to="/register" className={link}>Register school</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
