import { Link } from "react-router-dom";
import { BookUser, ShieldCheck, FileUp, IdCard, QrCode, UserCheck } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const features = [
  [UserCheck, "Admissions", "Review each application, then approve or reject it. Approved students get a roll number."],
  [IdCard, "ID cards", "Open any approved student's card with its QR code and print it."],
  [FileUp, "CSV import", "Add a whole class from one file instead of typing names one by one."],
];

const portals = [
  [BookUser, "Students", "See your ID card, your attendance and notices from your school. New here? Send a registration request and log in after your school approves it.", "Student log in", "/login", "Register as a student", "/student/register"],
  [ShieldCheck, "School admins", "Manage admissions, approvals, ID cards and CSV imports.", "Admin log in", "/admin/login"],
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />
      <div className="bg-board-900 text-white">
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-10 pb-20 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h1 className="font-display text-4xl leading-tight font-bold sm:text-6xl">
              Run your school's student records from one desk.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-white/70">
              Handle admissions, roll numbers and ID cards for every campus.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="btn bg-marigold text-board-900 hover:brightness-105">
                Register your school
              </Link>
              <Link to="/student/register" className="btn border border-white/30 hover:bg-white/10">
                Register as a student
              </Link>
              <Link to="/login" className="btn border border-white/30 hover:bg-white/10">
                Student log in
              </Link>
            </div>
          </div>

          <div aria-hidden="true" className="mx-auto w-64 rotate-3 overflow-hidden rounded-2xl bg-white text-center text-ink shadow-2xl">
            <div className="border-b-4 border-marigold bg-board-600 py-4 font-display text-lg font-bold text-white">
              Your School
            </div>
            <QrCode size={130} strokeWidth={1.2} className="mx-auto mt-6" />
            <p className="mt-4 font-display text-xl font-bold">Student name</p>
            <p className="pb-5 text-sm text-slate-500">Class and section</p>
          </div>
        </section>
      </div>

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-5 pt-16 md:grid-cols-2">
        {portals.map(([Icon, title, text, action, to, extra, extraTo]) => (
          <div key={title} className="panel flex flex-col items-start p-7">
            <Icon size={32} className="text-board-600" />
            <h2 className="mt-4 font-display text-2xl font-bold">{title}</h2>
            <p className="mt-2 flex-1 text-slate-600">{text}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to={to} className="btn-primary">{action}</Link>
              {extra && <Link to={extraTo} className="btn-ghost">{extra}</Link>}
            </div>
          </div>
        ))}
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3">
        {features.map(([Icon, title, text]) => (
          <div key={title}>
            <Icon size={28} className="text-board-600" />
            <h2 className="mt-3 font-display text-xl font-bold">{title}</h2>
            <p className="mt-2 text-slate-600">{text}</p>
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
}