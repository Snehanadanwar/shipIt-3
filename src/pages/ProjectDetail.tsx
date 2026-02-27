import { useState } from "react";
import { Plus, MoreHorizontal, Calendar, User } from "lucide-react";

interface Task {
  id: string;
  title: string;
  assignee: string;
  priority: "High" | "Medium" | "Low";
  due: string;
  status: string;
}

const initialTasks: Record<string, Task[]> = {
  "To Do": [
    { id: "SHP-201", title: "Write onboarding copy", assignee: "S", priority: "Medium", due: "Mar 10", status: "To Do" },
    { id: "SHP-202", title: "Design email templates", assignee: "R", priority: "Low", due: "Mar 12", status: "To Do" },
  ],
  "In Progress": [
    { id: "SHP-203", title: "Build authentication flow", assignee: "A", priority: "High", due: "Mar 8", status: "In Progress" },
    { id: "SHP-204", title: "Implement search API", assignee: "K", priority: "High", due: "Mar 9", status: "In Progress" },
  ],
  "Blocked": [
    { id: "SHP-205", title: "Deploy staging environment", assignee: "P", priority: "High", due: "Mar 7", status: "Blocked" },
  ],
  "Done": [
    { id: "SHP-206", title: "Setup project repo", assignee: "A", priority: "Medium", due: "Mar 3", status: "Done" },
    { id: "SHP-207", title: "Create wireframes", assignee: "S", priority: "Medium", due: "Mar 4", status: "Done" },
  ],
};

const columnColors: Record<string, string> = {
  "To Do": "bg-primary",
  "In Progress": "bg-[hsl(var(--warning))]",
  "Blocked": "bg-destructive",
  "Done": "bg-accent",
};

const priorityClass: Record<string, string> = {
  High: "priority-high",
  Medium: "priority-medium",
  Low: "priority-low",
};

const ProjectDetail = () => {
  const [activeTab, setActiveTab] = useState("Board");
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const tabs = ["Board", "List", "Timeline", "Files", "Discussion"];

  return (
    <div className="max-w-7xl mx-auto animate-fade-up">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-4 mb-6">
        <h1 className="font-heading font-bold text-2xl text-foreground">Marketing Website v2</h1>
        <span className="text-xs px-2.5 py-1 rounded bg-accent/15 text-accent font-medium">Active</span>
        <span className="text-xs text-muted-foreground flex items-center gap-1"><Calendar className="h-3 w-3" /> Due Mar 15</span>
        <div className="flex -space-x-1.5 ml-auto">
          {["S", "A", "R"].map(m => (
            <div key={m} className="w-7 h-7 rounded-full bg-secondary border-2 border-background flex items-center justify-center text-xs font-medium text-muted-foreground">{m}</div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-border mb-6">
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 text-sm font-medium transition-colors relative ${activeTab === tab ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            {tab}
            {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
          </button>
        ))}
      </div>

      {/* Board */}
      {activeTab === "Board" && (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {Object.entries(initialTasks).map(([column, tasks]) => (
            <div key={column} className="min-w-[280px] flex-1">
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-2 h-2 rounded-full ${columnColors[column]}`} />
                <span className="text-sm font-medium text-foreground">{column}</span>
                <span className="text-xs text-muted-foreground ml-1">{tasks.length}</span>
                <button className="ml-auto p-1 text-muted-foreground hover:text-foreground"><Plus className="h-3.5 w-3.5" /></button>
              </div>
              <div className="space-y-2">
                {tasks.map(task => (
                  <div key={task.id} onClick={() => setSelectedTask(task)} className="bg-card border border-border rounded-lg p-3 hover:border-muted-foreground/30 transition-colors cursor-pointer group">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs text-muted-foreground">{task.id}</span>
                      <button className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-foreground transition-all"><MoreHorizontal className="h-3.5 w-3.5" /></button>
                    </div>
                    <p className="text-sm font-medium text-foreground mb-3">{task.title}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center text-xs text-muted-foreground">{task.assignee}</div>
                        <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${priorityClass[task.priority]}`}>{task.priority}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{task.due}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "List" && (
        <div className="space-y-1">
          {Object.values(initialTasks).flat().map(task => (
            <div key={task.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-card transition-colors cursor-pointer">
              <span className="font-mono text-xs text-muted-foreground w-16">{task.id}</span>
              <span className="text-sm text-foreground flex-1">{task.title}</span>
              <span className={`text-xs px-2 py-0.5 rounded font-medium ${priorityClass[task.priority]}`}>{task.priority}</span>
              <span className="text-xs text-muted-foreground">{task.due}</span>
              <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center text-xs text-muted-foreground">{task.assignee}</div>
            </div>
          ))}
        </div>
      )}

      {["Timeline", "Files", "Discussion"].includes(activeTab) && (
        <div className="text-center py-20 text-muted-foreground">
          <p className="text-sm">{activeTab} view coming soon</p>
        </div>
      )}

      {/* Task Drawer */}
      {selectedTask && (
        <>
          <div className="fixed inset-0 bg-background/60 z-40" onClick={() => setSelectedTask(null)} />
          <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-popover border-l border-border z-50 p-6 overflow-auto animate-slide-in-right" style={{ animation: "slideInRight 0.2s ease-out" }}>
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-sm text-muted-foreground">{selectedTask.id}</span>
              <button onClick={() => setSelectedTask(null)} className="text-muted-foreground hover:text-foreground text-sm">✕</button>
            </div>
            <h2 className="font-heading font-bold text-xl text-foreground mb-4">{selectedTask.title}</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Status</span>
                <span className={`px-2 py-0.5 rounded font-medium text-xs ${selectedTask.status === "To Do" ? "status-todo" : selectedTask.status === "In Progress" ? "status-progress" : selectedTask.status === "Blocked" ? "status-blocked" : "status-done"}`}>{selectedTask.status}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Priority</span>
                <span className={`px-2 py-0.5 rounded font-medium text-xs ${priorityClass[selectedTask.priority]}`}>{selectedTask.priority}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Due</span>
                <span className="text-foreground">{selectedTask.due}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Assignee</span>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center text-xs text-muted-foreground">{selectedTask.assignee}</div>
                </div>
              </div>
              <div className="border-t border-border pt-4">
                <h3 className="text-sm font-medium text-foreground mb-2">Description</h3>
                <p className="text-sm text-muted-foreground">No description yet. Click to add one.</p>
              </div>
              <div className="border-t border-border pt-4">
                <h3 className="text-sm font-medium text-foreground mb-2">Comments</h3>
                <p className="text-sm text-muted-foreground">No comments yet.</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ProjectDetail;
