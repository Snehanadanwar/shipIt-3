const teamMembers = [
  { name: "Arjun Patel", role: "Product Lead", tasks: 8, projects: 3, avatar: "A", status: "online" },
  { name: "Sneha Gupta", role: "Designer", tasks: 5, projects: 2, avatar: "S", status: "online" },
  { name: "Riya Sharma", role: "Frontend Dev", tasks: 12, projects: 4, avatar: "R", status: "online" },
  { name: "Karan Singh", role: "Backend Dev", tasks: 6, projects: 2, avatar: "K", status: "away" },
  { name: "Priya Nair", role: "QA Engineer", tasks: 4, projects: 2, avatar: "P", status: "offline" },
  { name: "Deepak Kumar", role: "DevOps", tasks: 3, projects: 1, avatar: "D", status: "online" },
];

const statusColor: Record<string, string> = {
  online: "bg-accent",
  away: "bg-[hsl(var(--warning))]",
  offline: "bg-muted-foreground/30",
};

const Team = () => {
  return (
    <div className="max-w-5xl mx-auto animate-fade-up">
      <h1 className="font-heading font-bold text-2xl text-foreground mb-6">Team</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {teamMembers.map(m => (
          <div key={m.name} className="bg-card border border-border rounded-lg p-4 hover:border-muted-foreground/30 transition-colors cursor-pointer">
            <div className="flex items-center gap-3 mb-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-semibold text-primary">{m.avatar}</div>
                <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-card ${statusColor[m.status]}`} />
              </div>
              <div>
                <div className="text-sm font-medium text-foreground">{m.name}</div>
                <div className="text-xs text-muted-foreground">{m.role}</div>
              </div>
            </div>
            <div className="flex gap-4 text-xs text-muted-foreground">
              <span><strong className="text-foreground">{m.tasks}</strong> active tasks</span>
              <span><strong className="text-foreground">{m.projects}</strong> projects</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
