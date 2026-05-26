import { CheckSquare, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TasksPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Tasks</h2>
          <p className="text-sm text-white/40 mt-0.5">Track and manage work across your teams.</p>
        </div>
        <Button size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          New Task
        </Button>
      </div>

      <div className="rounded-xl border border-white/5 bg-white/[0.02] p-8 flex flex-col items-center justify-center text-center min-h-[300px]">
        <div className="w-14 h-14 rounded-2xl bg-violet-500/10 border border-violet-500/15 flex items-center justify-center mb-4">
          <CheckSquare className="w-7 h-7 text-violet-400" />
        </div>
        <h3 className="text-base font-semibold text-white mb-1">Tasks module</h3>
        <p className="text-sm text-white/35 max-w-xs">
          Kanban boards, task assignments, due dates, priorities, and team progress will live here.
        </p>
      </div>
    </div>
  );
}
