import { Link } from "react-router-dom";

export default function Footer() {
  const link = "hover:text-white hover:underline";

  return (
    <footer className="bg-board-900 text-white/70 print:hidden">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 p-6 text-sm">
        <p>© {new Date().getFullYear()} School Management System</p>
        <nav className="flex gap-5">
          <Link to="/" className={link}>Home</Link>
          <Link to="/login" className={link}>Student log in</Link>
          <Link to="/admin/login" className={link}>Admin log in</Link>
          <Link to="/register" className={link}>Register school</Link>
        </nav>
      </div>
    </footer>
  );
}
