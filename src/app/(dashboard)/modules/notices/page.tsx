import { Bell, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NoticesPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Notices</h2>
          <p className="text-sm text-white/40 mt-0.5">Company-wide announcements and communications.</p>
        </div>
        <Button size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          Post Notice
        </Button>
      </div>

      <div className="rounded-xl border border-white/5 bg-white/[0.02] p-8 flex flex-col items-center justify-center text-center min-h-[300px]">
        <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/15 flex items-center justify-center mb-4">
          <Bell className="w-7 h-7 text-rose-400" />
        </div>
        <h3 className="text-base font-semibold text-white mb-1">Notices module</h3>
        <p className="text-sm text-white/35 max-w-xs">
          Broadcast announcements, policy updates, and targeted departmental notices will live here.
        </p>
      </div>
    </div>
  );
}
