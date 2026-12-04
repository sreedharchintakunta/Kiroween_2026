import NavBar from "@/components/NavBar";
import ProfileCard from "@/components/ProfileCard";
import { store } from "@/lib/store";
import { QUESTIONS } from "@/lib/questions";

export const dynamic = "force-dynamic";

export default function ProfilePage() {
  const entries = store.getAll();
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <NavBar />
      <div className="profile-wrap">
        <ProfileCard entries={entries} questions={QUESTIONS} />
      </div>
    </div>
  );
}
