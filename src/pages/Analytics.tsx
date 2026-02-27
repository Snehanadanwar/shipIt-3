const weeklyData = [
  { day: "Mon", tasks: 5 },
  { day: "Tue", tasks: 8 },
  { day: "Wed", tasks: 3 },
  { day: "Thu", tasks: 12 },
  { day: "Fri", tasks: 7 },
  { day: "Sat", tasks: 2 },
  { day: "Sun", tasks: 0 },
];

const projectHealth = [
  { name: "Marketing Website v2", status: "On Track", color: "bg-accent" },
  { name: "Mobile App Launch", status: "At Risk", color: "bg-[hsl(var(--warning))]" },
  { name: "Q2 Campaign", status: "On Track", color: "bg-accent" },
  { name: "Internal Tools", status: "Delayed", color: "bg-destructive" },
];

const heatmapData = Array.from({ length: 52 }, () =>
  Array.from({ length: 7 }, () => Math.floor(Math.random() * 5))
);

const Analytics = () => {
  const maxTasks = Math.max(...weeklyData.map(d => d.tasks));

  return (
    <div className="max-w-5xl mx-auto animate-fade-up space-y-6">
      <h1 className="font-heading font-bold text-2xl text-foreground">Analytics</h1>

      {/* Weekly bar chart */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="font-heading font-semibold text-foreground text-sm mb-4">Tasks Completed This Week</h2>
        <div className="flex items-end gap-3 h-40">
          {weeklyData.map(d => (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-xs font-mono text-muted-foreground">{d.tasks}</span>
              <div className="w-full bg-primary/20 rounded-t" style={{ height: `${maxTasks ? (d.tasks / maxTasks) * 100 : 0}%`, minHeight: d.tasks > 0 ? "4px" : "0" }}>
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
        <div className="space-y-3">
          {projectHealth.map(p => (
            <div key={p.name} className="flex items-center justify-between">
              <span className="text-sm text-foreground">{p.name}</span>
              <span className={`inline-flex items-center gap-1.5 text-xs font-medium`}>
                <span className={`w-2 h-2 rounded-full ${p.color}`} />
                {p.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Contribution heatmap */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="font-heading font-semibold text-foreground text-sm mb-4">Contribution Heatmap</h2>
        <div className="flex gap-[2px] overflow-x-auto">
          {heatmapData.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[2px]">
              {week.map((val, di) => (
                <div key={di} className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: val === 0 ? "hsl(var(--secondary))" : `hsl(var(--primary) / ${0.2 + val * 0.2})` }} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
