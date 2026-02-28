import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, Users, Shield, Lightbulb } from "lucide-react";

const InvestorProjectView = () => {
    const { id } = useParams();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [contributionType, setContributionType] = useState<"money" | "idea" | "both">("money");
    const [amount, setAmount] = useState("");
    const [ideaDesc, setIdeaDesc] = useState("");
    const [agreedToNoc, setAgreedToNoc] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    // Mock project data
    const project = {
        name: "Marketing Website v2",
        description: "A complete overhaul of the ShipIt marketing site aimed at capturing early-stage founders and angel investors.",
        builder: "Arjun Patel",
        progress: 72,
        teamMembers: ["Sneha", "Rahul", "Karan"],
        due: "Mar 15, 2026",
        seeking: "Money + Idea",
        whyInvest: "Our current marketing website converts at 2.4%. With this new interactive flow, we aim to hit a 5% conversion rate. We have a robust distribution channel ready but need funds for paid ads and fresh ideas for our copy.",
        timeline: [
            { status: "done", title: "Design mockup", date: "Feb 10" },
            { status: "done", title: "Frontend structure", date: "Feb 15" },
            { status: "active", title: "Landing page animations", date: "Present" },
            { status: "upcoming", title: "Launch and ads", date: "Mar 15" },
        ]
    };

    const handleSubmitInterest = (e: React.FormEvent) => {
        e.preventDefault();
        if (!agreedToNoc) return;
        setSubmitted(true);
        setTimeout(() => {
            setIsModalOpen(false);
            setSubmitted(false);
        }, 2000);
    };

    return (
        <div className="max-w-4xl mx-auto pb-12 animate-fade-up">
            <Link to="/investor" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
                <ArrowLeft className="h-4 w-4 mr-2" /> Back to Discover
            </Link>

            {/* Header Info */}
            <div className="bg-card border border-border rounded-xl p-6 mb-8 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                    <div>
                        <div className="flex items-center gap-3 mb-3">
                            <span className="px-2.5 py-1 rounded bg-secondary text-xs font-semibold uppercase text-muted-foreground tracking-wider">Marketing</span>
                            <span className="flex items-center gap-1.5 text-xs font-medium text-accent bg-accent/10 px-2.5 py-1 rounded">
                                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></div> Active
                            </span>
                        </div>
                        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">{project.name}</h1>
                        <p className="text-muted-foreground max-w-xl">{project.description}</p>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg shadow-lg hover:shadow-[0_0_20px_rgba(var(--primary),0.3)] transition-all whitespace-nowrap flex items-center gap-2"
                    >
                        💰 Express Interest to Invest
                    </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-border">
                    <div>
                        <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider block mb-1">Builder</span>
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-xs text-foreground font-medium">{project.builder.charAt(0)}</div>
                            <span className="text-sm font-medium text-foreground">{project.builder}</span>
                        </div>
                    </div>
                    <div>
                        <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider block mb-1">Due Date</span>
                        <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                            <Clock className="w-4 h-4 text-muted-foreground" /> {project.due}
                        </div>
                    </div>
                    <div>
                        <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider block mb-1">Team Size</span>
                        <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                            <Users className="w-4 h-4 text-muted-foreground" /> {project.teamMembers.length} Members
                        </div>
                    </div>
                    <div>
                        <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider block mb-1">Seeking</span>
                        <span className="text-sm font-medium text-foreground">{project.seeking}</span>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                    <section className="bg-card border border-border rounded-xl p-6">
                        <h2 className="text-xl font-heading font-bold text-foreground mb-4 flex items-center gap-2">
                            <Lightbulb className="w-5 h-5 text-warning" /> Why Invest?
                        </h2>
                        <p className="text-foreground/90 leading-relaxed text-sm">
                            {project.whyInvest}
                        </p>
                    </section>

                    <section className="bg-card border border-border rounded-xl p-6">
                        <h2 className="text-xl font-heading font-bold text-foreground mb-4 flex items-center gap-2">
                            Progress Timeline
                            <span className="ml-auto text-sm font-medium px-3 py-1 bg-secondary rounded-full">{project.progress}% Complete</span>
                        </h2>

                        <div className="w-full h-2 bg-secondary rounded-full overflow-hidden mb-6">
                            <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${project.progress}%` }}></div>
                        </div>

                        <div className="space-y-4">
                            {project.timeline.map((item, i) => (
                                <div key={i} className="flex items-center gap-4 text-sm">
                                    <div className={`w-3 h-3 rounded-full flex-shrink-0 border-2 ${item.status === 'done' ? 'bg-primary border-primary' : item.status === 'active' ? 'bg-background border-primary' : 'bg-secondary border-secondary'}`}></div>
                                    <div className={`flex-1 ${item.status === 'upcoming' ? 'text-muted-foreground' : 'text-foreground'} font-medium`}>{item.title}</div>
                                    <div className="text-xs text-muted-foreground tabular-nums">{item.date}</div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="md:col-span-1">
                    <div className="bg-card border border-border rounded-xl p-6 sticky top-6">
                        <h3 className="font-bold text-foreground mb-4">Team Members</h3>
                        <div className="space-y-3">
                            {project.teamMembers.map((member, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-secondary text-muted-foreground flex items-center justify-center font-medium text-sm">
                                        {member.charAt(0)}
                                    </div>
                                    <span className="text-sm font-medium text-foreground">{member}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Express Interest Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => !submitted && setIsModalOpen(false)} />
                    <div className="relative bg-card border border-border rounded-2xl p-6 md:p-8 max-w-md w-full mx-4 shadow-2xl animate-fade-up">

                        {submitted ? (
                            <div className="text-center py-8">
                                <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                </div>
                                <h3 className="text-2xl font-bold text-foreground mb-2">Request Sent!</h3>
                                <p className="text-muted-foreground text-sm">The builder will review your interest shortly. Check your Agreements tab for updates.</p>
                            </div>
                        ) : (
                            <>
                                <h2 className="text-2xl font-heading font-bold text-foreground mb-2">Express Interest</h2>
                                <p className="text-muted-foreground text-sm mb-6">Join {project.name} as an investor or strategic partner.</p>

                                <form onSubmit={handleSubmitInterest} className="space-y-5">
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-3">How would you like to contribute?</label>
                                        <div className="grid grid-cols-3 gap-3">
                                            <label className={`cursor-pointer border text-center p-3 rounded-xl transition-all ${contributionType === 'money' ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-secondary hover:bg-secondary/80 text-foreground'}`}>
                                                <input type="radio" className="sr-only" checked={contributionType === 'money'} onChange={() => setContributionType('money')} />
                                                <span className="text-lg block mb-1">💵</span>
                                                <span className="text-xs font-semibold">Money</span>
                                            </label>
                                            <label className={`cursor-pointer border text-center p-3 rounded-xl transition-all ${contributionType === 'idea' ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-secondary hover:bg-secondary/80 text-foreground'}`}>
                                                <input type="radio" className="sr-only" checked={contributionType === 'idea'} onChange={() => setContributionType('idea')} />
                                                <span className="text-lg block mb-1">💡</span>
                                                <span className="text-xs font-semibold">Idea</span>
                                            </label>
                                            <label className={`cursor-pointer border text-center p-3 rounded-xl transition-all ${contributionType === 'both' ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-secondary hover:bg-secondary/80 text-foreground'}`}>
                                                <input type="radio" className="sr-only" checked={contributionType === 'both'} onChange={() => setContributionType('both')} />
                                                <span className="text-lg block mb-1 flex justify-center">💵💡</span>
                                                <span className="text-xs font-semibold">Both</span>
                                            </label>
                                        </div>
                                    </div>

                                    {(contributionType === 'money' || contributionType === 'both') && (
                                        <div className="animate-fade-in">
                                            <label className="block text-sm font-medium text-foreground mb-1.5">Approximate investment amount (₹)</label>
                                            <input required type="number" placeholder="50000" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full px-3 py-2 bg-secondary border border-border rounded focus:outline-none focus:ring-1 focus:ring-primary text-foreground" />
                                        </div>
                                    )}

                                    {(contributionType === 'idea' || contributionType === 'both') && (
                                        <div className="animate-fade-in">
                                            <label className="block text-sm font-medium text-foreground mb-1.5">Describe your idea or strategic value</label>
                                            <textarea required placeholder="I have 5 years experience in marketing and can help with Google Ads..." value={ideaDesc} onChange={(e) => setIdeaDesc(e.target.value)} rows={3} className="w-full px-3 py-2 bg-secondary border border-border rounded focus:outline-none focus:ring-1 focus:ring-primary text-foreground resize-none" />
                                        </div>
                                    )}

                                    <div className="flex items-start gap-3 mt-4 p-3 bg-secondary/50 rounded-lg border border-border">
                                        <input
                                            type="checkbox"
                                            id="noc"
                                            checked={agreedToNoc}
                                            onChange={(e) => setAgreedToNoc(e.target.checked)}
                                            className="mt-1 shrink-0 accent-primary"
                                        />
                                        <label htmlFor="noc" className="text-xs text-muted-foreground leading-relaxed cursor-pointer select-none">
                                            <strong className="text-foreground">Confidentiality Agreement:</strong> I agree to sign a digital Non-Objection Certificate (NOC) binding me to confidentiality before fully joining this team.
                                        </label>
                                    </div>

                                    <div className="flex gap-3 pt-4 border-t border-border">
                                        <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 flex-1 rounded text-sm font-medium text-foreground bg-secondary hover:bg-secondary/80 transition-colors">
                                            Cancel
                                        </button>
                                        <button type="submit" disabled={!agreedToNoc} className="px-4 py-2 flex-1 rounded text-sm font-medium text-primary-foreground bg-primary hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                                            Send Request
                                        </button>
                                    </div>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default InvestorProjectView;
