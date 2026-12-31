import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";

const PATH = "/api/attendance/weekly-off";
const CHOICES = [
  ["Sunday", [6]],
  ["Saturday and Sunday", [5, 6]],
];

export default function WeeklyOff() {
  const [campuses, setCampuses] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get(PATH)
      .then((res) => setCampuses(res.data))
      .catch((err) => setMessage(err.message));
  }, []);

  async function save(campus, days) {
    setBusy(true);
    setMessage("");
    try {
      await api.put(PATH, { campus, weekly_off: days });
      setCampuses((list) => list.map((c) => (c.campus === campus ? { ...c, weekly_off: days } : c)));
      setMessage(`Weekly off saved for ${campus}`);
      window.dispatchEvent(new Event("weekly-off-saved"));
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-xl space-y-4 p-5">
      <Link className="text-sm underline" to="/students">Back to students</Link>
      <h1 className="font-display text-3xl font-bold">Weekly off</h1>
      {message && <p role="status" className="rounded-lg bg-board-50 p-3 text-sm">{message}</p>}
      {!campuses && !message && <p>Loading…</p>}
      {campuses?.map(({ campus, weekly_off }) => (
        <section key={campus} className="panel space-y-3 p-5">
          <h2 className="font-display text-xl font-bold">{campus}</h2>
          <div className="flex flex-wrap gap-3">
            {CHOICES.map(([label, days]) => {
              const active = String(weekly_off) === String(days);
              return (
                <button key={label} disabled={busy} aria-pressed={active}
                  className={active ? "btn-primary" : "btn-ghost"} onClick={() => save(campus, days)}>
                  {label}
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}
