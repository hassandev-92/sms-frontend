const styles = {
  pending: ["Pending", "bg-amber-50 text-amber-800", "bg-amber-500"],
  approved: ["Approved", "bg-emerald-50 text-emerald-800", "bg-emerald-500"],
  rejected: ["Rejected", "bg-red-50 text-red-800", "bg-red-500"],
};

export default function StatusBadge({ status }) {
  const [label, box, dot] = styles[status] || [status, "bg-slate-100 text-slate-700", "bg-slate-400"];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${box}`}>
      <span className={`size-1.5 rounded-full ${dot}`} /> {label}
    </span>
  );
}
