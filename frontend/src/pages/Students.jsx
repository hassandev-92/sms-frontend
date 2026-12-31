import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { Search, UserPlus, Users } from "lucide-react";
import { approveStudent, deleteStudent, getStudents, rejectStudent } from "../api/students";
import Layout from "../components/Layout";
import StudentTable from "../components/StudentTable";
import ConfirmDialog from "../components/ConfirmDialog";

export default function Students() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [confirm, setConfirm] = useState(null); // { title, message, label, run }

  const { data, isPending, error } = useQuery({
    queryKey: ["students"],
    queryFn: () => getStudents(),
  });

  const action = useMutation({
    mutationFn: (run) => run(),
    onSuccess: (res) => {
      toast.success(res.message || "Done");
      queryClient.invalidateQueries({ queryKey: ["students"] });
    },
    onError: (err) => toast.error(err.message),
  });

  function handleApprove(s) {
    const section = s.section || window.prompt("Enter the section", "A");
    if (section) action.mutate(() => approveStudent(s.id, section));
  }

  const handleReject = (s) =>
    setConfirm({
      title: "Reject student?",
      message: `${s.name}'s application will be rejected.`,
      label: "Reject",
      run: () => rejectStudent(s.id),
    });

  const handleDelete = (s) =>
    setConfirm({
      title: "Delete student?",
      message: `${s.name}'s record will be deleted.`,
      label: "Delete",
      run: () => deleteStudent(s.id),
    });

  // Search and filtering happen in the browser
  const list = Array.isArray(data?.data) ? data.data : [];
  const text = search.trim().toLowerCase();
  const students = list.filter(
    (s) =>
      (!status || s.status === status) &&
      (!text || [s.name, s.phone, s.roll_number].some((v) => v?.toLowerCase().includes(text)))
  );

  const tabs = [
    ["", "All"], ["pending", "Pending"], ["approved", "Approved"], ["rejected", "Rejected"],
  ];
  const count = (key) => (key ? list.filter((s) => s.status === key).length : list.length);

  return (
    <Layout
      title="Students"
      subtitle="Admissions, approvals and ID cards"
      actions={
        <Link to="/students/new" className="btn-primary">
          <UserPlus size={18} /> Add student
        </Link>
      }
    >
      <div className="panel overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 pt-2">
          <div className="flex overflow-x-auto">
            {tabs.map(([key, label]) => (
              <button key={label} onClick={() => setStatus(key)} aria-pressed={status === key}
                className={`flex items-center gap-2 border-b-2 px-3 py-3 text-sm font-semibold ${
                  status === key ? "border-board-600 text-board-700" : "border-transparent text-slate-500 hover:text-ink"
                }`}>
                {label}
                <span className="rounded-full bg-slate-100 px-2 text-xs text-slate-600">{count(key)}</span>
              </button>
            ))}
          </div>
          <label className="relative mb-2 w-full sm:w-72">
            <Search size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400" />
            <input className="field !pl-9" aria-label="Search students" placeholder="Name, phone or roll no"
              value={search} onChange={(e) => setSearch(e.target.value)} />
          </label>
        </div>

        {isPending ? (
          <div className="space-y-3 p-4" aria-label="Loading">
            {[1, 2, 3, 4].map((i) => <div key={i} className="h-12 animate-pulse rounded-lg bg-slate-100" />)}
          </div>
        ) : error ? (
          <p className="p-8 text-center text-red-700">{error.message}</p>
        ) : !Array.isArray(data.data) ? (
          <p className="p-8 text-center text-red-700">The list has an unexpected format. Check the /api/students response.</p>
        ) : students.length === 0 ? (
          <div className="p-12 text-center">
            <Users size={32} className="mx-auto text-slate-300" />
            <p className="mt-3 font-semibold">{list.length ? "No matching students" : "No students yet"}</p>
            <p className="mt-1 text-sm text-slate-500">
              {list.length ? "Try a different search or filter." : "Start with Add student or Import CSV."}
            </p>
          </div>
        ) : (
          <StudentTable students={students} onApprove={handleApprove}
            onReject={handleReject} onDelete={handleDelete} />
        )}
      </div>

      <ConfirmDialog
        open={!!confirm}
        title={confirm?.title}
        message={confirm?.message}
        confirmLabel={confirm?.label}
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          action.mutate(confirm.run);
          setConfirm(null);
        }}
      />
    </Layout>
  );
}
