import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { FileUp } from "lucide-react";
import { importStudents } from "../api/students";
import Layout from "../components/Layout";

export default function ImportStudents() {
  const queryClient = useQueryClient();
  const [file, setFile] = useState(null);

  const upload = useMutation({
    mutationFn: importStudents,
    onSuccess: (res) => {
      toast.success(res.message || "Import complete");
      queryClient.invalidateQueries({ queryKey: ["students"] });
    },
    onError: (err) => toast.error(err.message),
  });

  const result = upload.data || upload.error;

  function pick(chosen) {
    if (!chosen) return;
    if (!chosen.name.toLowerCase().endsWith(".csv")) return toast.error("Choose a .csv file");
    upload.reset();
    setFile(chosen);
  }

  return (
    <Layout title="Import CSV" subtitle="Add a whole class from one file">
      <div className="panel max-w-2xl p-6">
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            pick(e.dataTransfer.files[0]);
          }}
          className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-slate-300 px-6 py-12 text-center hover:border-board-600 hover:bg-board-50 focus-within:border-board-600">
          <FileUp size={36} className="text-board-600" />
          <span className="mt-3 font-semibold">{file ? file.name : "Drop your CSV file here"}</span>
          <span className="mt-1 text-sm text-slate-500">
            {file ? "Click to choose another file" : "or click to browse"}
          </span>
          <input type="file" accept=".csv" className="sr-only" onChange={(e) => pick(e.target.files[0])} />
        </label>

        <div className="mt-4 flex justify-end">
          <button className="btn-primary" disabled={!file || upload.isPending} onClick={() => upload.mutate(file)}>
            {upload.isPending ? "Importing..." : "Import students"}
          </button>
        </div>

        {result && (
          <div role="status" className={`mt-4 rounded-lg p-4 text-sm ${upload.isError ? "bg-red-50 text-red-800" : "bg-emerald-50 text-emerald-800"}`}>
            <p className="font-semibold">{result.message}</p>
            <details className="mt-2">
              <summary className="cursor-pointer">View details</summary>
              <pre className="mt-2 overflow-x-auto">{JSON.stringify(result, null, 2)}</pre>
            </details>
          </div>
        )}
      </div>
    </Layout>
  );
}
