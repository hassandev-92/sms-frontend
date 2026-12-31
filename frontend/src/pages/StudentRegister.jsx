import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";

// Check this against routes/student_routes.py
const REGISTER_PATH = "/api/students/register";

const EMPTY = { school_name: "", campus: "", class_name: "", name: "", phone: "", password: "" };

export default function StudentRegister() {
  const [schools, setSchools] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get("/api/schools")
      .then((res) => setSchools(res.data))
      .catch((err) => setError(err.message));
  }, []);

  const campuses = schools.find((s) => s.name === form.school_name)?.campuses || [];

  const set = (key) => (e) =>
    setForm({
      ...form,
      [key]: e.target.value,
      ...(key === "school_name" && { campus: "" }),
    });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api.post(REGISTER_PATH, form);
      setDone(true);
    } catch (err) {
      const details = Object.values(err.errors || {}).join(". ");
      setError(details || err.message);
    } finally {
      setBusy(false);
    }
  }

  const input = (key, label, type = "text", extra = {}) => (
    <label className="block text-sm">
      {label}
      <input className="field mt-1" type={type} value={form[key]} onChange={set(key)} required {...extra} />
    </label>
  );

  const select = (key, label, options) => (
    <label className="block text-sm">
      {label}
      <select className="field mt-1" value={form[key]} onChange={set(key)} required>
        <option value="">Choose…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-4 p-4">
      <h1 className="font-display text-2xl font-bold">Student registration</h1>

      {done ? (
        <div className="panel space-y-3 p-5" role="status">
          <p>Your request has been sent. You can log in after the admin approves it.</p>
          <Link className="btn-primary w-full" to="/login">Go to login</Link>
        </div>
      ) : (
        <form onSubmit={submit} className="panel space-y-3 p-5">
          {select("school_name", "School", schools.map((s) => s.name))}
          {select("campus", "Campus", campuses)}
          {input("class_name", "Class")}
          {input("name", "Full name")}
          {input("phone", "Phone", "tel")}
          {input("password", "Password", "password", { minLength: 6 })}
          {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
          <button className="btn-primary w-full" disabled={busy}>
            {busy ? "Sending…" : "Register"}
          </button>
          <Link className="block text-center text-sm underline" to="/login">
            Already registered? Log in
          </Link>
        </form>
      )}
    </main>
  );
}
