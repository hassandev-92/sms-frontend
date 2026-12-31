import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";

const total = (status) =>
  api.get("/api/students", { params: { status, limit: 1 } }).then((res) => res.total);

const ACTIONS = [
  ["/students", "Students and approvals"],
  ["/students/new", "Add a student"],
  ["/students/import", "Import from CSV"],
  ["/weekly-off", "Set weekly off"],
];

const dayText = (days) =>
  !days ? "Not set" : days.length === 2 ? "Saturday and Sunday" : "Sunday";

export default function AdminDashboard() {
  const [counts, setCounts] = useState(null);
  const [campuses, setCampuses] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([total("approved"), total("pending")])
      .then(([approved, pending]) => setCounts({ approved, pending }))
      .catch((err) => setError(err.message));
    api.get("/api/attendance/weekly-off")
      .then((res) => setCampuses(res.data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-5">
      <h1 className="font-display text-3xl font-bold">Admin dashboard</h1>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-2">
        {[["Approved students", counts?.approved], ["Waiting for approval", counts?.pending]].map(([label, value]) => (
          <Link key={label} to="/students" className="panel p-6">
            <p className="font-display text-4xl font-bold text-board-600">{value ?? "…"}</p>
            <p className="mt-1">{label}</p>
          </Link>
        ))}
      </div>

      {campuses.length > 0 && (
        <section className="panel p-6">
          <h2 className="font-display text-xl font-bold">Weekly off</h2>
          {campuses.map(({ campus, weekly_off }) => (
            <p key={campus} className="mt-3 flex justify-between gap-4 border-t border-slate-200 pt-3">
              <span>{campus}</span>
              <span className={weekly_off ? "" : "font-semibold text-red-600"}>{dayText(weekly_off)}</span>
            </p>
          ))}
        </section>
      )}

      <div className="flex flex-wrap gap-3">
        {ACTIONS.map(([to, label]) => (
          <Link key={to} to={to} className="btn-ghost">{label}</Link>
        ))}
      </div>
    </main>
  );
}
