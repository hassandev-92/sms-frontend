import { Link, NavLink, useNavigate } from "react-router-dom";
import { GraduationCap, LogOut, Upload, UserPlus, Users } from "lucide-react";
import { getUser, logout } from "../api/auth";

const links = [
  { to: "/students", label: "Students", icon: Users },
  { to: "/students/new", label: "Add student", icon: UserPlus },
  { to: "/students/import", label: "Import CSV", icon: Upload },
];

export default function Layout({ title, subtitle, actions, children }) {
  const navigate = useNavigate();
  const user = getUser();

  function handleLogout() {
    logout();
    navigate("/admin/login", { replace: true });
  }

  return (
    <div className="min-h-screen md:flex">
      <aside className="flex flex-col bg-board-900 text-white md:sticky md:top-0 md:h-screen md:w-64 print:hidden">
        <Link to="/students" className="flex items-center gap-3 px-5 py-5">
          <span className="flex size-10 items-center justify-center rounded-lg bg-marigold text-board-900">
            <GraduationCap size={22} />
          </span>
          <span className="font-display text-lg font-bold">{user?.school_name || "School"}</span>
        </Link>

        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium whitespace-nowrap ${
                  isActive ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
                }`
              }>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-3 md:mt-auto md:py-4">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{user?.name || "Admin"}</p>
            <p className="text-xs text-white/60">Administrator</p>
          </div>
          <button onClick={handleLogout} aria-label="Logout" title="Logout"
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 hover:text-white">
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-8">
        <div className="mx-auto max-w-6xl">
          <header className="mb-6 flex flex-wrap items-end justify-between gap-4 print:hidden">
            <div>
              <h1 className="font-display text-3xl font-bold">{title}</h1>
              {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
            </div>
            {actions}
          </header>
          {children}
        </div>
      </main>
    </div>
  );
}
