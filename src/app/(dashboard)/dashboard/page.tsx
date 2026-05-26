import {
  Users,
  CheckSquare,
  ClipboardCheck,
  DollarSign,
  TrendingUp,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const stats = [
  {
    label: "Total Employees",
    value: "248",
    change: "+12",
    trend: "up",
    icon: Users,
    color: "indigo",
  },
  {
    label: "Open Tasks",
    value: "64",
    change: "-8",
    trend: "down",
    icon: CheckSquare,
    color: "violet",
  },
  {
    label: "Pending Approvals",
    value: "17",
    change: "+3",
    trend: "up",
    icon: ClipboardCheck,
    color: "amber",
  },
  {
    label: "Monthly Revenue",
    value: "$184K",
    change: "+22%",
    trend: "up",
    icon: DollarSign,
    color: "emerald",
  },
];

const colorMap: Record<string, string> = {
  indigo: "bg-indigo-500/10 text-indigo-400 border-indigo-500/15",
  violet: "bg-violet-500/10 text-violet-400 border-violet-500/15",
  amber: "bg-amber-500/10 text-amber-400 border-amber-500/15",
  emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/15",
};

const recentActivity = [
  { action: "New employee onboarded", user: "Sarah Chen", time: "2m ago", type: "people" },
  { action: "Leave request approved", user: "Mark Davis", time: "18m ago", type: "approval" },
  { action: "Invoice #INV-2041 paid", user: "Finance Team", time: "1h ago", type: "finance" },
  { action: "Q2 Report uploaded", user: "Operations", time: "3h ago", type: "document" },
  { action: "Deal closed — Acme Corp", user: "Sales Team", time: "5h ago", type: "deal" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h2 className="text-xl font-semibold text-white">Good morning, Admin 👋</h2>
        <p className="text-sm text-white/40 mt-0.5">Here&apos;s what&apos;s happening across your company today.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-white/5 bg-white/[0.02] p-5 hover:bg-white/[0.04] transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-9 h-9 rounded-lg border flex items-center justify-center ${colorMap[stat.color]}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span
                  className={`flex items-center gap-0.5 text-xs font-medium ${
                    stat.trend === "up" ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  )}
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-white/40 mt-0.5">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Two-column section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Activity */}
        <div className="lg:col-span-2 rounded-xl border border-white/5 bg-white/[0.02] p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">Recent Activity</h3>
            <button className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
              View all
            </button>
          </div>
          <div className="space-y-3">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-white/4 last:border-0">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                  <Clock className="w-3.5 h-3.5 text-white/30" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white/80 truncate">{item.action}</p>
                  <p className="text-xs text-white/35">{item.user}</p>
                </div>
                <span className="text-xs text-white/25 shrink-0">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick stats panel */}
        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-indigo-400" />
            <h3 className="text-sm font-semibold text-white">Modules Overview</h3>
          </div>
          <div className="space-y-3">
            {[
              { label: "People", value: "248 active", pct: 85 },
              { label: "Tasks", value: "64 open", pct: 42 },
              { label: "Approvals", value: "17 pending", pct: 25 },
              { label: "Finance", value: "$184K MRR", pct: 72 },
              { label: "Deals", value: "12 active", pct: 60 },
            ].map((m) => (
              <div key={m.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/50">{m.label}</span>
                  <span className="text-white/30">{m.value}</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-600"
                    style={{ width: `${m.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
