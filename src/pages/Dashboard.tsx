import { FolderOpen, CheckSquare, AlertCircle, Users, ArrowRight } from "lucide-react";

const stats = [
  { label: "Total Projects", value: "12", icon: FolderOpen, change: "+2 this week" },
  { label: "Tasks Completed", value: "34", icon: CheckSquare, change: "This week" },
  { label: "Active Blockers", value: "3", icon: AlertCircle, change: "Needs attention" },
  { label: "Team Online", value: "7", icon: Users, change: "Right now" },
];

const projects = [
  { name: "Marketing Website v2", progress: 72, due: "Mar 15", members: ["S", "A", "R"], status: "Active" },
  { name: "Mobile App Launch", progress: 45, due: "Apr 1", members: ["K", "P"], status: "Active" },
  { name: "Q2 Campaign", progress: 20, due: "Mar 30", members: ["S", "A"], status: "Active" },
  { name: "Internal Tools", progress: 90, due: "Mar 5", members: ["R"], status: "Active" },
];

const tasks = [
  { title: "Design hero section", project: "Marketing Website", status: "In Progress", priority: "High", id: "SHP-142" },
  { title: "Write API documentation", project: "Mobile App", status: "To Do", priority: "Medium", id: "SHP-143" },
  { title: "Review pull request #89", project: "Internal Tools", status: "Blocked", priority: "High", id: "SHP-144" },
  { title: "Update CI/CD pipeline", project: "Internal Tools", status: "Done", priority: "Low", id: "SHP-145" },
  { title: "User research interviews", project: "Mobile App", status: "To Do", priority: "Medium", id: "SHP-146" },
];

const activity = [
  { text: "Sneha moved 'Design poster' to Done ✅", time: "2m ago" },
  { text: "Arjun commented on SHP-142", time: "15m ago" },
  { text: "Riya created project 'Q2 Campaign'", time: "1h ago" },
  { text: "Karan flagged SHP-144 as blocked 🔴", time: "2h ago" },
  { text: "Priya completed 3 tasks in Sprint 12", time: "3h ago" },
];

const statusClass: Record<string, string> = {
  "To Do": "status-todo",
  "In Progress": "status-progress",
  "Blocked": "status-blocked",
  "Done": "status-done",
};

const priorityClass: Record<string, string> = {
  "High": "priority-high",
  "Medium": "priority-medium",
  "Low": "priority-low",
};

const Dashboard = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-up">
      {/* Greeting */}
      <div>
        <h1 className="font-heading font-bold text-2xl text-foreground">Good morning, Arjun 👋</h1>
        <p className="text-muted-foreground text-sm mt-1">You have 4 tasks due today</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className="bg-card border border-border rounded-lg p-4 hover:border-muted-foreground/30 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <s.icon className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{s.change}</span>
            </div>
            <div className="font-heading font-bold text-2xl text-foreground">{s.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Projects */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-heading font-semibold text-foreground">Active Projects</h2>
          <button className="text-xs text-primary hover:underline flex items-center gap-1">View all <ArrowRight className="h-3 w-3" /></button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {projects.map(p => (
            <div key={p.name} className="min-w-[260px] bg-card border border-border rounded-lg p-4 hover:border-muted-foreground/30 transition-colors cursor-pointer">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary font-medium">{p.status}</span>
                <span className="text-xs text-muted-foreground">Due {p.due}</span>
              </div>
              <h3 className="font-medium text-foreground text-sm mb-3">{p.name}</h3>
              <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden mb-3">
                <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${p.progress}%` }} />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex -space-x-1.5">
                  {p.members.map(m => (
                    <div key={m} className="w-6 h-6 rounded-full bg-secondary border-2 border-card flex items-center justify-center text-xs font-medium text-muted-foreground">{m}</div>
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">{p.progress}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tasks + Activity */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h2 className="font-heading font-semibold text-foreground mb-3">Today's Tasks</h2>
          <div className="space-y-1">
            {tasks.map(t => (
              <div key={t.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-card transition-colors cursor-pointer group">
                <div className={`w-4 h-4 rounded border-2 shrink-0 ${t.status === "Done" ? "bg-accent border-accent" : "border-muted-foreground/30"}`} />
                <div className="flex-1 min-w-0">
                  <div className={`text-sm font-medium ${t.status === "Done" ? "line-through text-muted-foreground" : "text-foreground"}`}>{t.title}</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-2 mt-0.5">
                    <span className="font-mono">{t.id}</span>
                    <span>·</span>
                    <span>{t.project}</span>
                  </div>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded font-medium ${statusClass[t.status]}`}>{t.status}</span>
                <span className={`text-xs px-2 py-0.5 rounded font-medium ${priorityClass[t.priority]}`}>{t.priority}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-heading font-semibold text-foreground mb-3">Recent Activity</h2>
          <div className="space-y-1">
            {activity.map((a, i) => (
              <div key={i} className="p-3 rounded-lg hover:bg-card transition-colors">
                <p className="text-sm text-foreground">{a.text}</p>
                <p className="text-xs text-muted-foreground mt-1">{a.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
