import { User, FolderCheck, FolderOpen, Flame, CalendarDays } from "lucide-react";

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

const activeProjects = [
  { name: "ShipIt Redesign", progress: 72, status: "Active" },
  { name: "Mobile App MVP", progress: 45, status: "Active" },
  { name: "API Integration", progress: 30, status: "Active" },
];

const completedProjects = [
  { name: "Brand Identity", completedDate: "Feb 10, 2026" },
  { name: "Landing Page v2", completedDate: "Jan 28, 2026" },
  { name: "Onboarding Flow", completedDate: "Jan 15, 2026" },
  { name: "Dashboard Analytics", completedDate: "Dec 20, 2025" },
  { name: "Email Templates", completedDate: "Dec 05, 2025" },
];

const Profile = () => {
  return (
    <div className="max-w-4xl mx-auto animate-fade-up">
      {/* Header */}
      <div className="flex items-center gap-6 mb-10">
        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-3xl font-bold text-primary font-heading">
          A
        </div>
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">Arjun Patel</h1>
          <p className="text-sm text-muted-foreground font-mono">@arjunpatel</p>
          <p className="text-sm text-muted-foreground mt-1">Product Lead · IST (UTC+5:30)</p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4 mb-10">
        {[
          { label: "Projects Completed", value: "5", icon: FolderCheck },
          { label: "Working On", value: "3", icon: FolderOpen },
          { label: "Current Streak", value: "12 days", icon: Flame },
          { label: "Member Since", value: "Oct 2025", icon: CalendarDays },
        ].map(stat => (
          <div key={stat.label} className="p-4 rounded-lg bg-card border border-border">
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className="h-4 w-4 text-primary" />
              <span className="text-[10px] font-mono tracking-[0.15em] text-muted-foreground uppercase">{stat.label}</span>
            </div>
            <p className="text-xl font-heading font-bold text-foreground">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Consistency Heatmap */}
      <div className="mb-10">
        <h2 className="text-lg font-heading font-bold text-foreground mb-4">Consistency</h2>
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
            {[0, 1, 2, 3, 4].map(v => (
              <div key={v} className={`w-3 h-3 rounded-sm ${getHeatColor(v)}`} />
            ))}
            <span className="text-[10px] text-muted-foreground">More</span>
          </div>
        </div>
      </div>

      {/* Projects Working On */}
      <div className="mb-10">
        <h2 className="text-lg font-heading font-bold text-foreground mb-4">Projects Working On</h2>
        <div className="space-y-3">
          {activeProjects.map(p => (
            <div key={p.name} className="p-4 rounded-lg bg-card border border-border flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{p.name}</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden max-w-[200px]">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${p.progress}%` }} />
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">{p.progress}%</span>
                </div>
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-accent/15 text-accent">{p.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Projects Completed */}
      <div>
        <h2 className="text-lg font-heading font-bold text-foreground mb-4">Projects Completed</h2>
        <div className="space-y-2">
          {completedProjects.map(p => (
            <div key={p.name} className="flex items-center justify-between p-3 rounded-lg bg-card border border-border">
              <div className="flex items-center gap-2">
                <FolderCheck className="h-4 w-4 text-accent" />
                <p className="text-sm text-foreground">{p.name}</p>
              </div>
              <span className="text-xs text-muted-foreground font-mono">{p.completedDate}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
