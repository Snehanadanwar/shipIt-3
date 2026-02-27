import { useState } from "react";
import { Bold, Italic, Heading1, Heading2, List, CheckSquare, Minus, Code, ArrowRight, Save } from "lucide-react";

const ThinkingSpace = () => {
  const [title, setTitle] = useState("Untitled Note");
  const [content, setContent] = useState("");
  const [showPanel, setShowPanel] = useState(true);

  return (
    <div className="max-w-7xl mx-auto animate-fade-up">
      <div className="flex gap-6">
        {/* Editor */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary font-mono">Draft</span>
              <span className="text-xs text-muted-foreground flex items-center gap-1"><Save className="h-3 w-3" /> Auto-saved</span>
            </div>
            <button onClick={() => setShowPanel(!showPanel)} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              {showPanel ? "Hide" : "Show"} panel
            </button>
          </div>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-transparent font-heading font-bold text-3xl text-foreground placeholder:text-muted-foreground focus:outline-none mb-2"
            placeholder="Title your idea..."
          />

          <div className="flex items-center gap-2 mb-4">
            <input placeholder="Add tags..." className="text-sm bg-secondary border border-border rounded px-2 py-1 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary w-40" />
          </div>

          {/* Toolbar */}
          <div className="flex items-center gap-1 p-2 border border-border rounded-lg bg-card mb-4">
            {[Bold, Italic, Heading1, Heading2, List, CheckSquare, Minus, Code].map((Icon, i) => (
              <button key={i} className="p-2 rounded hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors">
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full min-h-[60vh] bg-transparent text-foreground text-sm leading-relaxed placeholder:text-muted-foreground/50 focus:outline-none resize-none"
            placeholder="Dump your idea here. Don't filter. Just think."
          />

          <div className="mt-4 text-xs text-muted-foreground flex gap-4">
            <span><kbd className="font-mono bg-secondary px-1 rounded">⌘B</kbd> Bold</span>
            <span><kbd className="font-mono bg-secondary px-1 rounded">⌘I</kbd> Italic</span>
            <span><kbd className="font-mono bg-secondary px-1 rounded">⌘⇧1</kbd> H1</span>
            <span><kbd className="font-mono bg-secondary px-1 rounded">⌘⇧L</kbd> List</span>
          </div>
        </div>

        {/* Side Panel */}
        {showPanel && (
          <div className="w-72 shrink-0 animate-fade-up">
            <div className="bg-card border border-border rounded-lg p-4 sticky top-6">
              <h3 className="font-heading font-semibold text-foreground text-sm mb-3">Actions</h3>
              <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-accent text-accent-foreground text-sm font-semibold hover:bg-accent/90 transition-colors">
                Convert to Project <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <p className="text-xs text-muted-foreground mt-3">
                This will scaffold your note into a structured project with tasks, deadlines, and assignments.
              </p>

              <div className="mt-6 pt-4 border-t border-border">
                <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Stats</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex justify-between"><span>Words</span><span className="text-foreground font-mono">{content.split(/\s+/).filter(Boolean).length}</span></div>
                  <div className="flex justify-between"><span>Characters</span><span className="text-foreground font-mono">{content.length}</span></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ThinkingSpace;
