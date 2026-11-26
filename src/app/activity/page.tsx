import { Metadata } from "next";
import { getAllActivities } from "@/lib/activity";
import { ActivityArchive } from "@/components/activity/ActivityArchive";

export const metadata: Metadata = {
  title: "Activity Ledger — Live Cybersecurity Lab Log — Amar P.",
  description:
    "A chronological feed of verified hands-on penetration testing lab completions, CTF challenge solutions, published walkthroughs, and evidence artifacts by Amar P.",
};

export default function ActivityPage() {
  const activities = getAllActivities();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
      <ActivityArchive initialActivities={activities} />
    </div>
  );
}
