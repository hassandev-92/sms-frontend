import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Printer, RefreshCw } from "lucide-react";
import { getUser } from "../api/auth";
import {
  generateMyCard, getMyAttendance, getMyCard, getMyNotifications, regenerateMyCard,
} from "../api/me";
import Header from "../components/Header";
import Footer from "../components/Footer";
import IdCard from "../components/IdCard";

export default function StudentPortal() {
  const user = getUser();
  const queryClient = useQueryClient();

  const card = useQuery({
    queryKey: ["myCard"],
    queryFn: getMyCard,
    retry: false, // 404 means the card has not been generated yet
  });
  const attendance = useQuery({ queryKey: ["myAttendance"], queryFn: getMyAttendance });
  const notices = useQuery({ queryKey: ["myNotifications"], queryFn: getMyNotifications });

  const change = useMutation({
    mutationFn: (run) => run(),
    onSuccess: (res) => {
      toast.success(res.message || "Done");
      queryClient.invalidateQueries({ queryKey: ["myCard"] });
      queryClient.invalidateQueries({ queryKey: ["myNotifications"] });
    },
    onError: (err) => toast.error(err.message),
  });

  function handleRegenerate() {
    if (window.confirm("Your old card will stop working. Create a new QR code?")) {
      change.mutate(regenerateMyCard);
    }
  }

  const stats = attendance.data?.stats;
  const records = attendance.data?.data || [];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-8">
        <h1 className="font-display text-3xl font-bold print:hidden">Welcome, {user?.name}</h1>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[320px_1fr]">
          <section>
            {card.isPending && <p>Loading card...</p>}
            {card.data && (
              <>
                <IdCard card={card.data.data} />
                <div className="mt-4 flex justify-center gap-3 print:hidden">
                  <button className="btn-primary" onClick={() => window.print()}>
                    <Printer size={16} /> Print
                  </button>
                  <button className="btn-ghost" disabled={change.isPending} onClick={handleRegenerate}>
                    <RefreshCw size={16} /> New QR code
                  </button>
                </div>
              </>
            )}
            {card.error?.status === 404 && (
              <div className="panel p-6 text-center">
                <p className="font-semibold">You don't have an ID card yet</p>
                <button className="btn-primary mt-4" disabled={change.isPending}
                  onClick={() => change.mutate(generateMyCard)}>
                  Generate ID card
                </button>
              </div>
            )}
            {card.error && card.error.status !== 404 && <p className="text-red-700">{card.error.message}</p>}
          </section>

          <div className="space-y-6 print:hidden">
            <section className="panel p-6">
              <h2 className="font-display text-xl font-bold">Attendance</h2>
              {attendance.isPending && <p className="mt-3">Loading...</p>}
              {attendance.error && <p className="mt-3 text-red-700">{attendance.error.message}</p>}
              {stats && (
                <dl className="mt-4 grid grid-cols-3 gap-4">
                  {[["Present", stats.present], ["Absent", stats.absent], ["Attendance", `${stats.percentage}%`]].map(
                    ([label, value]) => (
                      <div key={label}>
                        <dt className="text-sm text-slate-500">{label}</dt>
                        <dd className="font-display text-3xl font-bold">{value}</dd>
                      </div>
                    )
                  )}
                </dl>
              )}
              {attendance.data && records.length === 0 && (
                <p className="mt-4 text-sm text-slate-500">No attendance has been marked yet.</p>
              )}
              <ul className="mt-4 divide-y divide-slate-100 text-sm">
                {records.map((r) => (
                  <li key={r.date} className="flex justify-between py-2.5">
                    <span>{r.date}</span>
                    <span className="font-semibold capitalize">{r.status}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="panel p-6">
              <h2 className="font-display text-xl font-bold">Notifications</h2>
              {notices.error && <p className="mt-3 text-red-700">{notices.error.message}</p>}
              {notices.data?.data.length === 0 && <p className="mt-3 text-sm text-slate-500">Nothing new.</p>}
              <ul className="mt-3 divide-y divide-slate-100 text-sm">
                {notices.data?.data.map((n, i) => (
                  <li key={n.id || i} className="py-2.5">
                    <p className="font-semibold">{n.title}</p>
                    <p className="text-slate-600">{n.message}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
