import { useState, useEffect } from "react";
import { User, FolderCheck, FolderOpen, Flame, CalendarDays } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";

const consistencyData = [
  [1, 3, 0, 2, 4, 1, 0],
  [2, 0, 3, 1, 0, 4, 2],
  [0, 1, 2, 3, 1, 0, 3],
  [4, 2, 0, 1, 3, 2, 1],
  [1, 0, 3, 2, 4, 0, 2],
  [3, 1, 2, 0, 1, 3, 4],
  [0, 2, 1, 3, 0, 2, 1],
];

const getHeatColor = (val: number) => {
  if (val === 0) return "bg-secondary";
  if (val === 1) return "bg-primary/20";
  if (val === 2) return "bg-primary/40";
  if (val === 3) return "bg-primary/60";
  return "bg-primary/80";
};


const Profile = () => {
  const { profile } = useAuth();
  const [completedCount, setCompletedCount] = useState<number>(0);
  const [activeCount, setActiveCount] = useState<number>(0);
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    if (profile) {
      fetchProjectStats();
    }
  }, [profile]);

  const fetchProjectStats = async () => {
    if (!profile) return;
    setLoadingStats(true);
    try {
      const [{ count: comp }, { count: act }] = await Promise.all([
        supabase
          .from("projects")
          .select("id", { count: "exact", head: true })
          .eq("builder_id", (profile as any).id || (profile as any).uid)
          .eq("status", "Completed"),
        supabase
          .from("projects")
          .select("id", { count: "exact", head: true })
          .eq("builder_id", (profile as any).id || (profile as any).uid)
          .eq("status", "Active"),
      ]);
      setCompletedCount(comp ?? 0);
      setActiveCount(act ?? 0);
    } catch (e) {
      console.error("Failed to load project stats", e);
    } finally {
      setLoadingStats(false);
    }
  };

  const memberSince = profile
    ? new Date((profile as any).created_at || (profile as any).createdAt).toLocaleString("default", { month: "short", year: "numeric" })
    : "";

  if (!profile) {
    return <p>Loading…</p>;
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-up">
      {/* Header */}
      <div className="flex items-center gap-6 mb-10">
        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-3xl font-bold text-primary font-heading">
          {((profile as any).full_name || (profile as any).name || "?").charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">
            {(profile as any).full_name || (profile as any).name}
          </h1>
          <p className="text-sm text-muted-foreground font-mono">
            @{(profile as any).email.split("@")[0]}
          </p>
          <p className="text-sm text-muted-foreground mt-1 capitalize">
            {(profile as any).role}
          </p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        {[
          {
            label: "Projects Completed",
            value: loadingStats ? "…" : completedCount.toString(),
            icon: FolderCheck,
          },
          {
            label: "Working On",
            value: loadingStats ? "…" : activeCount.toString(),
            icon: FolderOpen,
          },
          { label: "Member Since", value: memberSince, icon: CalendarDays },
        ].map((stat) => (
          <div key={stat.label} className="p-4 rounded-lg bg-card border border-border">
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className="h-4 w-4 text-primary" />
              <span className="text-[10px] font-mono tracking-[0.15em] text-muted-foreground uppercase">
                {stat.label}
              </span>
            </div>
            <p className="text-xl font-heading font-bold text-foreground">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Consistency Heatmap (static for now) */}
      <div className="mb-10">
        <h2 className="text-lg font-heading font-bold text-foreground mb-4">
          Consistency
        </h2>
        <div className="p-5 rounded-lg bg-card border border-border">
          <div className="flex gap-1">
            {consistencyData.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-1 flex-1">
                {week.map((val, di) => (
                  <div
                    key={di}
                    className={`aspect-square rounded-sm ${getHeatColor(val)} transition-colors`}
                    title={`${val} tasks`}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-3 justify-end">
            <span className="text-[10px] text-muted-foreground">Less</span>
            {[0, 1, 2, 3, 4].map((v) => (
              <div key={v} className={`w-3 h-3 rounded-sm ${getHeatColor(v)}`} />
            ))}
            <span className="text-[10px] text-muted-foreground">More</span>
          </div>
        </div>
      </div>

      {/* Other sections keep the same UI but we could wire them up later */}
      {/* Projects Working On & Completed are replaced by stats above, can remove or keep for now */}
    </div>
  );
};

export default Profile;
