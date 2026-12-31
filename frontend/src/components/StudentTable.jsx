import { Link } from "react-router-dom";
import { Check, IdCard, Pencil, Trash2, X } from "lucide-react";
import StatusBadge from "./StatusBadge";

const initials = (name = "") =>
  name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

export default function StudentTable({ students, onApprove, onReject, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 text-slate-500">
          <tr className="[&>th]:px-4 [&>th]:py-3 [&>th]:font-medium">
            <th>Student</th>
            <th>Roll no</th>
            <th>Class</th>
            <th>Campus</th>
            <th>Status</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {students.map((s) => (
            <tr key={s.id} className="hover:bg-board-50/60 [&>td]:px-4 [&>td]:py-3">
              <td>
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-board-100 font-semibold text-board-700">
                    {initials(s.name)}
                  </span>
                  <div>
                    <p className="font-semibold whitespace-nowrap">{s.name}</p>
                    <p className="text-slate-500">{s.phone}</p>
                  </div>
                </div>
              </td>
              <td className="whitespace-nowrap tabular-nums">{s.roll_number || <span className="text-slate-400">Not assigned</span>}</td>
              <td className="whitespace-nowrap">{s.class_name} {s.section}</td>
              <td className="whitespace-nowrap">{s.campus}</td>
              <td><StatusBadge status={s.status} /></td>
              <td>
                <div className="flex items-center justify-end gap-1">
                  {s.status === "pending" && (
                    <>
                      <button className="btn-primary !px-3 !py-1.5" onClick={() => onApprove(s)}>
                        <Check size={16} /> Approve
                      </button>
                      <button className="icon-btn" title="Reject" aria-label={`Reject ${s.name}`} onClick={() => onReject(s)}>
                        <X size={17} />
                      </button>
                    </>
                  )}
                  {s.status === "approved" && (
                    <Link className="icon-btn" title="ID card" aria-label={`ID card of ${s.name}`} to={`/students/${s.id}/card`}>
                      <IdCard size={17} />
                    </Link>
                  )}
                  <Link className="icon-btn" title="Edit" aria-label={`Edit ${s.name}`} to={`/students/${s.id}/edit`}>
                    <Pencil size={16} />
                  </Link>
                  <button className="icon-btn hover:!bg-red-50 hover:!text-red-600" title="Delete" aria-label={`Delete ${s.name}`} onClick={() => onDelete(s)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
