import { useState } from "react";
import { Calendar, List as ListIcon } from "lucide-react";

const allTasks = [
  { id: "SHP-142", title: "Design hero section", project: "Marketing Website", status: "In Progress", priority: "High", due: "Today" },
  { id: "SHP-143", title: "Write API docs", project: "Mobile App", status: "To Do", priority: "Medium", due: "Today" },
  { id: "SHP-144", title: "Review PR #89", project: "Internal Tools", status: "Blocked", priority: "High", due: "Today" },
  { id: "SHP-145", title: "Update CI/CD", project: "Internal Tools", status: "Done", priority: "Low", due: "Today" },
  { id: "SHP-146", title: "User research", project: "Mobile App", status: "To Do", priority: "Medium", due: "Tomorrow" },
  { id: "SHP-147", title: "Setup analytics", project: "Marketing Website", status: "To Do", priority: "Low", due: "This Week" },
  { id: "SHP-148", title: "Fix login bug", project: "Mobile App", status: "In Progress", priority: "High", due: "Overdue" },
  { id: "SHP-149", title: "Write test cases", project: "Internal Tools", status: "To Do", priority: "Medium", due: "This Week" },
];

const statusClass: Record<string, string> = { "To Do": "status-todo", "In Progress": "status-progress", "Blocked": "status-blocked", "Done": "status-done" };
const priorityClass: Record<string, string> = { High: "priority-high", Medium: "priority-medium", Low: "priority-low" };

const MyTasks = () => {
  const [filter, setFilter] = useState("All");
  const [view, setView] = useState<"list" | "calendar">("list");
  const filters = ["All", "Due Today", "This Week", "Overdue"];

  const filtered = filter === "All" ? allTasks : allTasks.filter(t => {
    if (filter === "Due Today") return t.due === "Today";
    if (filter === "This Week") return t.due === "This Week" || t.due === "Today" || t.due === "Tomorrow";
    if (filter === "Overdue") return t.due === "Overdue";
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto animate-fade-up">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading font-bold text-2xl text-foreground">My Tasks</h1>
        <div className="flex items-center gap-2">
          <button onClick={() => setView("list")} className={`p-2 rounded ${view === "list" ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`}><ListIcon className="h-4 w-4" /></button>
          <button onClick={() => setView("calendar")} className={`p-2 rounded ${view === "calendar" ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`}><Calendar className="h-4 w-4" /></button>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 text-xs font-medium rounded transition-colors ${filter === f ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}>
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-1">
        {filtered.map(t => (
          <div key={t.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-card transition-colors cursor-pointer">
            <div className={`w-4 h-4 rounded border-2 shrink-0 ${t.status === "Done" ? "bg-accent border-accent" : "border-muted-foreground/30"}`} />
            <span className="font-mono text-xs text-muted-foreground w-16">{t.id}</span>
            <span className={`text-sm flex-1 ${t.status === "Done" ? "line-through text-muted-foreground" : "text-foreground"}`}>{t.title}</span>
            <span className="text-xs text-muted-foreground">{t.project}</span>
            <span className={`text-xs px-2 py-0.5 rounded font-medium ${statusClass[t.status]}`}>{t.status}</span>
            <span className={`text-xs px-2 py-0.5 rounded font-medium ${priorityClass[t.priority]}`}>{t.priority}</span>
            <span className={`text-xs ${t.due === "Overdue" ? "text-destructive" : "text-muted-foreground"}`}>{t.due}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyTasks;
