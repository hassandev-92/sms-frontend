import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Bell } from "lucide-react";
import api from "../api/client";

export default function WeeklyOffAlert() {
  const [missing, setMissing] = useState([]);
  const { pathname } = useLocation();

  useEffect(() => {
    const load = () =>
      api.get("/api/attendance/weekly-off")
        .then((res) => setMissing(res.data.filter((c) => !c.weekly_off).map((c) => c.campus)))
        .catch(() => setMissing([]));
    load();
    window.addEventListener("weekly-off-saved", load);
    return () => window.removeEventListener("weekly-off-saved", load);
  }, [pathname]);

  return (
    <>
      {pathname !== "/weekly-off" && (
        missing.length > 0 ? (
          <div role="alert" className="flex flex-wrap items-center gap-3 bg-marigold px-5 py-3 text-sm font-semibold text-board-900 print:hidden">
            <Bell size={18} />
            <span>Weekly off is not set for: {missing.join(", ")}. Attendance cannot be marked until you set it.</span>
            <Link className="underline" to="/weekly-off">Set weekly off</Link>
          </div>
        ) : (
          <div className="bg-board-50 px-5 py-2 text-right text-sm print:hidden">
            <Link className="underline" to="/weekly-off">Weekly off settings</Link>
          </div>
        )
      )}
      <Outlet />
    </>
  );
}
