import { useState } from "react";
import { User, Bell as BellIcon, Users, Plug, Palette, Shield } from "lucide-react";

const navItems = [
  { label: "Profile", icon: User },
  { label: "Notifications", icon: BellIcon },
  { label: "Team", icon: Users },
  { label: "Integrations", icon: Plug },
  { label: "Appearance", icon: Palette },
];

const accentColors = [
  { name: "Blue", value: "217 90% 64%" },
  { name: "Green", value: "160 100% 45%" },
  { name: "Orange", value: "38 92% 50%" },
  { name: "Pink", value: "320 80% 55%" },
  { name: "Cyan", value: "190 90% 50%" },
];

const integrations = [
  { name: "GitHub", desc: "Sync repos and PRs", connected: true },
  { name: "Slack", desc: "Get notifications in channels", connected: false },
  { name: "Google Calendar", desc: "Sync deadlines and events", connected: false },
];

const teamMembers = [
  { name: "Arjun Patel", email: "arjun@shipit.io", role: "Admin", status: "Active" },
  { name: "Sneha Gupta", email: "sneha@shipit.io", role: "Member", status: "Active" },
  { name: "Riya Sharma", email: "riya@shipit.io", role: "Member", status: "Active" },
  { name: "Karan Singh", email: "karan@shipit.io", role: "Member", status: "Invited" },
];

const Settings = () => {
  const [activeTab, setActiveTab] = useState("Profile");

  return (
    <div className="max-w-5xl mx-auto animate-fade-up">
      <h1 className="font-heading font-bold text-2xl text-foreground mb-6">Settings</h1>

      <div className="flex gap-8">
        {/* Sub-nav */}
        <div className="w-48 shrink-0 space-y-1">
          {navItems.map(item => (
            <button key={item.label} onClick={() => setActiveTab(item.label)} className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded transition-colors ${activeTab === item.label ? "bg-secondary text-foreground font-medium" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"}`}>
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {activeTab === "Profile" && (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-xl font-bold text-primary">A</div>
                <button className="text-xs text-primary hover:underline">Change avatar</button>
              </div>
              <div className="grid gap-4 max-w-md">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
                  <input defaultValue="Arjun Patel" className="w-full px-3 py-2 rounded bg-secondary border border-border text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Role</label>
                  <input defaultValue="Product Lead" className="w-full px-3 py-2 rounded bg-secondary border border-border text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Timezone</label>
                  <select className="w-full px-3 py-2 rounded bg-secondary border border-border text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary">
                    <option>IST (UTC+5:30)</option>
                    <option>PST (UTC-8)</option>
                    <option>EST (UTC-5)</option>
                    <option>UTC</option>
                  </select>
                </div>
                <button className="w-fit px-4 py-2 rounded bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">Save Changes</button>
              </div>
            </div>
          )}

          {activeTab === "Notifications" && (
            <div className="space-y-4 max-w-md">
              {["Task assigned to you", "Mentioned in a comment", "Deadline reminder", "Weekly digest email"].map(item => (
                <div key={item} className="flex items-center justify-between py-2">
                  <span className="text-sm text-foreground">{item}</span>
                  <button className="w-10 h-5 rounded-full bg-primary relative transition-colors">
                    <span className="absolute right-0.5 top-0.5 w-4 h-4 rounded-full bg-primary-foreground transition-transform" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === "Team" && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="pb-3 font-medium text-muted-foreground">Name</th>
                    <th className="pb-3 font-medium text-muted-foreground">Email</th>
                    <th className="pb-3 font-medium text-muted-foreground">Role</th>
                    <th className="pb-3 font-medium text-muted-foreground">Status</th>
                    <th className="pb-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {teamMembers.map(m => (
                    <tr key={m.email} className="border-b border-border/50 hover:bg-card">
                      <td className="py-3 text-foreground">{m.name}</td>
                      <td className="py-3 text-muted-foreground font-mono text-xs">{m.email}</td>
                      <td className="py-3"><span className={`text-xs px-2 py-0.5 rounded ${m.role === "Admin" ? "bg-primary/15 text-primary" : "bg-secondary text-muted-foreground"}`}>{m.role}</span></td>
                      <td className="py-3"><span className={`text-xs ${m.status === "Active" ? "text-accent" : "text-muted-foreground"}`}>{m.status}</span></td>
                      <td className="py-3 text-right"><button className="text-xs text-destructive hover:underline">Remove</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "Integrations" && (
            <div className="grid gap-4 max-w-lg">
              {integrations.map(i => (
                <div key={i.name} className="flex items-center justify-between p-4 bg-card border border-border rounded-lg">
                  <div>
                    <div className="text-sm font-medium text-foreground">{i.name}</div>
                    <div className="text-xs text-muted-foreground">{i.desc}</div>
                  </div>
                  <button className={`text-xs px-3 py-1.5 rounded font-medium transition-colors ${i.connected ? "bg-destructive/15 text-destructive hover:bg-destructive/25" : "bg-primary text-primary-foreground hover:bg-primary/90"}`}>
                    {i.connected ? "Disconnect" : "Connect"}
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === "Appearance" && (
            <div className="space-y-6 max-w-md">
              <div>
                <h3 className="text-sm font-medium text-foreground mb-3">Theme</h3>
                <div className="flex gap-3">
                  <button className="px-4 py-2 rounded bg-primary text-primary-foreground text-sm font-medium">Dark</button>
                  <button className="px-4 py-2 rounded bg-secondary text-muted-foreground text-sm font-medium hover:text-foreground">Light</button>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground mb-3">Accent Color</h3>
                <div className="flex gap-3">
                  {accentColors.map(c => (
                    <button key={c.name} className="w-8 h-8 rounded-full border-2 border-border hover:border-foreground transition-colors" style={{ backgroundColor: `hsl(${c.value})` }} title={c.name} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
