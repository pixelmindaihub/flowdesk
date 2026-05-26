import { ClipboardCheck, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ApprovalsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Approvals</h2>
          <p className="text-sm text-white/40 mt-0.5">Review and action pending requests.</p>
        </div>
        <Button size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          New Request
        </Button>
      </div>

      <div className="rounded-xl border border-white/5 bg-white/[0.02] p-8 flex flex-col items-center justify-center text-center min-h-[300px]">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/15 flex items-center justify-center mb-4">
          <ClipboardCheck className="w-7 h-7 text-amber-400" />
        </div>
        <h3 className="text-base font-semibold text-white mb-1">Approvals module</h3>
        <p className="text-sm text-white/35 max-w-xs">
          Leave requests, expense approvals, purchase orders, and multi-step workflows will live here.
        </p>
      </div>
    </div>
  );
}
