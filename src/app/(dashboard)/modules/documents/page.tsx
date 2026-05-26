import { FileText, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DocumentsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Documents</h2>
          <p className="text-sm text-white/40 mt-0.5">Company files, policies, and shared resources.</p>
        </div>
        <Button size="sm" className="gap-2">
          <Upload className="w-4 h-4" />
          Upload
        </Button>
      </div>

      <div className="rounded-xl border border-white/5 bg-white/[0.02] p-8 flex flex-col items-center justify-center text-center min-h-[300px]">
        <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/15 flex items-center justify-center mb-4">
          <FileText className="w-7 h-7 text-blue-400" />
        </div>
        <h3 className="text-base font-semibold text-white mb-1">Documents module</h3>
        <p className="text-sm text-white/35 max-w-xs">
          File storage, version control, access permissions, and document search will live here.
        </p>
      </div>
    </div>
  );
}
