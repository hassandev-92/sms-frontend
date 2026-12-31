import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Printer } from "lucide-react";
import { getStudentCard } from "../api/students";
import Layout from "../components/Layout";
import IdCard from "../components/IdCard";

export default function StudentCard() {
  const { id } = useParams();
  const { data, isPending, error } = useQuery({
    queryKey: ["card", id],
    queryFn: () => getStudentCard(id),
  });
  const card = data?.data;

  return (
    <Layout
      title="ID card"
      subtitle={card?.name}
      actions={card && (
        <div className="flex gap-3">
          <Link to="/students" className="btn-ghost">Back</Link>
          <button onClick={() => window.print()} className="btn-primary">
            <Printer size={17} /> Print card
          </button>
        </div>
      )}
    >
      {isPending && <p>Loading...</p>}
      {error && <p className="text-red-700">{error.message}</p>}
      {card && (
        <IdCard card={card} />
      )}
    </Layout>
  );
}
