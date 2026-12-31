import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { addStudent, getStudent, updateStudent } from "../api/students";
import Layout from "../components/Layout";

const schema = z.object({
  name: z.string().trim().min(2, "Enter the name"),
  phone: z.string().trim().regex(/^03\d{9}$/, "Phone must look like 03XXXXXXXXX"),
  campus: z.string().trim().min(1, "Enter the campus"),
  class_name: z.string().trim().min(1, "Enter the class"),
  section: z.string().trim(),
  email: z.union([z.literal(""), z.string().email("Invalid email")]),
  gender: z.string().trim(),
  address: z.string().trim(),
  password: z.string(),
});

const empty = {
  name: "", phone: "", campus: "Main Campus", class_name: "", section: "",
  email: "", gender: "", address: "", password: "",
};

const groups = [
  ["Personal details", [["name", "Full name"], ["phone", "Phone"], ["email", "Email (optional)"], ["gender", "Gender"], ["address", "Address"]]],
  ["Class details", [["campus", "Campus"], ["class_name", "Class"], ["section", "Section"]]],
];

export default function StudentForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ["student", id],
    queryFn: () => getStudent(id),
    enabled: isEdit,
  });

  const saved = data?.data;
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: empty,
    // When editing, fill the form with the saved data
    values: isEdit && saved
      ? Object.fromEntries(Object.keys(empty).map((k) => [k, saved[k] ?? ""]))
      : undefined,
  });

  async function onSubmit(values) {
    const { password, ...payload } = values;
    if (!isEdit && password) payload.password = password;
    try {
      const res = isEdit ? await updateStudent(id, payload) : await addStudent(payload);
      toast.success(res.message || "Saved");
      queryClient.invalidateQueries({ queryKey: ["students"] });
      queryClient.invalidateQueries({ queryKey: ["student", id] });
      navigate("/students");
    } catch (err) {
      Object.entries(err.errors).forEach(([field, message]) =>
        setError(field, { message: String(message) })
      );
      toast.error(err.message);
    }
  }

  const title = isEdit ? "Edit student" : "Add student";

  if (isLoading) return <Layout title={title}><p>Loading...</p></Layout>;
  if (error) return <Layout title={title}><p className="text-red-700">{error.message}</p></Layout>;

  const renderField = (name, label, props = {}) => (
    <label key={name} className={`block text-sm font-medium ${name === "address" ? "sm:col-span-2" : ""}`}>
      {label}
      <input className={`field mt-1.5 ${errors[name] ? "!border-red-500" : ""}`}
        aria-invalid={!!errors[name]} {...props} {...register(name)} />
      {errors[name] && <span className="mt-1 block text-red-700">{errors[name].message}</span>}
    </label>
  );

  return (
    <Layout title={title} subtitle={isEdit ? saved?.name : "Register a new admission"}>
      <form onSubmit={handleSubmit(onSubmit)} className="panel max-w-3xl divide-y divide-slate-200">
        {groups.map(([heading, items]) => (
          <fieldset key={heading} className="p-6">
            <legend className="float-left mb-4 w-full font-display text-lg font-bold">{heading}</legend>
            <div className="clear-left grid gap-4 sm:grid-cols-2">
              {items.map(([name, label]) => renderField(name, label))}
              {!isEdit && heading === "Class details" &&
                renderField("password", "Password (optional)", { type: "password", autoComplete: "new-password" })}
            </div>
          </fieldset>
        ))}
        <div className="flex justify-end gap-3 p-4">
          <Link to="/students" className="btn-ghost">Cancel</Link>
          <button disabled={isSubmitting} className="btn-primary">
            {isSubmitting ? "Saving..." : isEdit ? "Save changes" : "Add student"}
          </button>
        </div>
      </form>
    </Layout>
  );
}
