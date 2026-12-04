import FillForm from "@/components/FillForm";
import NavBar from "@/components/NavBar";
import { store } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function FillPage() {
  const takenNumbers = store.takenNumbers();
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <NavBar />
      <div className="fill-wrap">
        <FillForm takenNumbers={takenNumbers} />
      </div>
    </div>
  );
}
