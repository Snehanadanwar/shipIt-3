import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Filter, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";

const categories = ["All", "Tech", "Marketing", "Design", "Finance"];

const Discover = () => {
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const { data: projects = [], isLoading } = useQuery({
        queryKey: ["investor_projects"],
        queryFn: async () => {
            const res = await fetch(`${API_BASE}/api/investor/projects`);
            if (!res.ok) throw new Error("Failed to fetch available projects");
            return res.json();
        }
    });

    const filteredProjects = projects.filter((p: any) => {
        const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesSearch;
    });

    return (
        <div className="max-w-7xl mx-auto animate-fade-up">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-heading font-bold text-foreground">Discover Projects</h1>
                    <p className="text-muted-foreground mt-1">Find and invest in exciting new ideas.</p>
                </div>
                <div className="relative max-w-md w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search projects..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                </div>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 hidden-scrollbar">
                <Filter className="h-4 w-4 text-muted-foreground mr-2 shrink-0" />
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors border ${activeCategory === cat
                            ? "bg-primary border-primary text-primary-foreground"
                            : "bg-card border-border text-muted-foreground hover:border-muted-foreground/30 hover:text-foreground"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {isLoading ? (
                    <div className="col-span-full py-16 flex flex-col items-center justify-center text-muted-foreground">
                        <Loader2 className="h-8 w-8 animate-spin mb-4 text-primary" />
                        <p>Loading open projects...</p>
                    </div>
                ) : (
                    <>
                        {filteredProjects.map((project: any) => (
                            <div key={project.id} className="bg-card border border-border rounded-xl p-5 hover:border-primary/50 transition-all hover:shadow-[0_0_15px_rgba(var(--primary),0.1)] flex flex-col h-full group">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                                            🚀
                                        </div>
                                        <div>
                                            <h3 className="font-heading font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">{project.title}</h3>
                                            <p className="text-xs text-muted-foreground">Due: {project.dueDate || "TBD"}</p>
                                        </div>
                                    </div>
                                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground uppercase font-semibold">
                                        Active
                                    </span>
                                </div>

                                <div className="space-y-4 flex-1">
                                    <div>
                                        <div className="flex justify-between text-xs mb-1.5">
                                            <span className="text-muted-foreground flex items-center gap-1.5 hover:text-foreground transition-colors"><div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></div>{project.status}</span>
                                            <span className="font-medium text-foreground">{project.progress || 0}% done</span>
                                        </div>
                                        <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                                            <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${project.progress || 0}%` }}></div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3 pt-2">
                                        <div className="bg-secondary/50 rounded-lg p-2.5">
                                            <span className="block text-[10px] text-muted-foreground uppercase font-semibold mb-0.5">Seeking</span>
                                            <span className="text-sm font-medium text-foreground">Investment</span>
                                        </div>
                                        <div className="bg-secondary/50 rounded-lg p-2.5">
                                            <span className="block text-[10px] text-muted-foreground uppercase font-semibold mb-0.5">Team Size</span>
                                            <span className="text-sm font-medium text-foreground">{project.teamMembers?.length || 1} members</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6 pt-4 border-t border-border flex gap-3">
                                    <Link to={`/investor/project/${project.id}`} className="flex-1 py-2 text-center rounded bg-secondary hover:bg-secondary/80 text-foreground text-sm font-medium transition-colors">
                                        View Project
                                    </Link>
                                    <button disabled className="px-4 py-2 rounded bg-primary text-primary-foreground text-sm font-medium transition-colors hover:bg-primary/90">
                                        ⭐
                                    </button>
                                </div>
                            </div>
                        ))}

                        {filteredProjects.length === 0 && (
                            <div className="col-span-full py-16 text-center border border-dashed border-border rounded-xl bg-card">
                                <span className="text-4xl block mb-4">🔍</span>
                                <h3 className="text-lg font-bold text-foreground mb-1">No open projects found</h3>
                                <p className="text-muted-foreground">Wait for builders to open their projects to investment, or adjust your search.</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Discover;
