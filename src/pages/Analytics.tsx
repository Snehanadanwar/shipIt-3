import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";

const Analytics = () => {
  const { user } = useAuth();

  const { data: weeklyData = [], isLoading: loadingWeekly } = useQuery({
    queryKey: ["analytics", "weekly", user?.uid],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/api/analytics/weekly/${user?.uid}`);
      if (!res.ok) throw new Error("Failed to fetch weekly analytics");
      return res.json();
    },
    enabled: !!user?.uid,
  });

  const { data: projectHealth = [], isLoading: loadingHealth } = useQuery({
    queryKey: ["analytics", "health", user?.uid],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/api/analytics/health/${user?.uid}`);
      if (!res.ok) throw new Error("Failed to fetch project health");
      return res.json();
    },
    enabled: !!user?.uid,
  });

  const { data: heatmapData = [], isLoading: loadingHeatmap } = useQuery({
    queryKey: ["analytics", "heatmap", user?.uid],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/api/analytics/heatmap/${user?.uid}`);
      if (!res.ok) throw new Error("Failed to fetch heatmap data");
      return res.json();
    },
    enabled: !!user?.uid,
  });

  const maxTasks = weeklyData.length > 0 ? Math.max(...weeklyData.map((d: any) => d.tasks)) : 0;

  const isLoading = loadingWeekly || loadingHealth || loadingHeatmap;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto animate-fade-up space-y-6">
      <h1 className="font-heading font-bold text-2xl text-foreground">Analytics</h1>

      {/* Weekly bar chart */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="font-heading font-semibold text-foreground text-sm mb-4">Tasks Completed This Week</h2>
        <div className="flex items-end gap-3 h-40">
          {weeklyData.map((d: any) => (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-xs font-mono text-muted-foreground">{d.tasks}</span>
              <div className="w-full bg-primary/20 rounded-t transition-all duration-500" style={{ height: `${maxTasks ? (d.tasks / maxTasks) * 100 : 0}%`, minHeight: d.tasks > 0 ? "4px" : "0" }}>
                <div className="w-full h-full bg-primary rounded-t" />
              </div>
              <span className="text-xs text-muted-foreground">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Project health */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="font-heading font-semibold text-foreground text-sm mb-4">Project Health</h2>
        {projectHealth.length === 0 ? (
          <p className="text-sm text-muted-foreground">No projects found.</p>
        ) : (
          <div className="space-y-3">
            {projectHealth.map((p: any) => (
              <div key={p.name} className="flex items-center justify-between">
                <span className="text-sm text-foreground">{p.name}</span>
                <span className={`inline-flex items-center gap-1.5 text-xs font-medium`}>
                  <span className={`w-2 h-2 rounded-full ${p.color}`} />
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Contribution heatmap */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="font-heading font-semibold text-foreground text-sm mb-4">Contribution Heatmap</h2>
        <div className="flex gap-[2px] overflow-x-auto pb-2 hidden-scrollbar">
          {heatmapData.map((week: number[], wi: number) => (
            <div key={wi} className="flex flex-col gap-[2px]">
              {week.map((val: number, di: number) => (
                <div key={di} className="w-2.5 h-2.5 rounded-sm transition-colors" style={{ backgroundColor: val === 0 ? "hsl(var(--secondary))" : `hsl(var(--primary) / ${0.2 + val * 0.2})` }} title={`${val} completions`} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
