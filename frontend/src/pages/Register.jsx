import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { registerAdmin } from "../api/auth";

const schema = z
  .object({
    school_name: z.string().trim().min(2, "Enter the school name"),
    campus: z.string().trim().min(2, "Enter the campus name"),
    name: z.string().trim().min(2, "Enter your name"),
    phone: z.string().trim().regex(/^03\d{9}$/, "Phone must look like 03XXXXXXXXX"),
    password: z.string().min(8, "Use at least 8 characters"),
    confirm: z.string(),
    admin_code: z.string().trim().min(1, "Enter the admin code"),
  })
  .refine((v) => v.password === v.confirm, { path: ["confirm"], message: "Passwords do not match" });

const fields = [
  ["school_name", "School name"],
  ["campus", "Campus name"],
  ["name", "Your name"],
  ["phone", "Phone", "tel"],
  ["password", "Password", "password"],
  ["confirm", "Confirm password", "password"],
  ["admin_code", "Admin code", "password"],
];

export default function Register() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { school_name: "", campus: "Main Campus", name: "", phone: "", password: "", confirm: "", admin_code: "" },
  });

  async function onSubmit(values) {
    try {
      await registerAdmin(values);
      toast.success("School registered. Please log in.");
      navigate("/admin/login");
    } catch (err) {
      // Show every field error from the server, so wrong field names are visible
      const details = Object.entries(err.errors).map(([k, v]) => `${k}: ${v}`);
      toast.error([err.message, ...details].join("\n"), { duration: 8000 });
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-board-900 p-4">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-xl rounded-2xl bg-white p-6 sm:p-8">
        <h1 className="font-display text-3xl font-bold">Register your school</h1>
        <p className="mt-1 text-sm text-slate-500">This creates the school and its admin account.</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {fields.map(([name, label, type = "text"]) => (
            <label key={name} className="block text-sm font-medium">
              {label}
              <input type={type} className={`field mt-1.5 ${errors[name] ? "!border-red-500" : ""}`}
                aria-invalid={!!errors[name]} {...register(name)} />
              {errors[name] && <span className="mt-1 block text-red-700">{errors[name].message}</span>}
            </label>
          ))}
        </div>

        <button disabled={isSubmitting} className="btn-primary mt-6 w-full">
          {isSubmitting ? "Registering..." : "Register school"}
        </button>
        <p className="mt-4 text-center text-sm text-slate-600">
          Already registered? <Link to="/admin/login" className="font-semibold text-board-600 hover:underline">Log in</Link>
          {" "}or <Link to="/" className="font-semibold text-board-600 hover:underline">go home</Link>
        </p>
      </form>
    </div>
  );
}
