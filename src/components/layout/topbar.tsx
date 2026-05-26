"use client";

import { Bell, Search, ChevronDown } from "lucide-react";

interface TopbarProps {
  title?: string;
}

export function Topbar({ title = "Dashboard" }: TopbarProps) {
  return (
    <header className="h-16 border-b border-white/5 bg-[#0a0b0f]/80 backdrop-blur-sm flex items-center justify-between px-6 shrink-0">
      <h1 className="text-base font-semibold text-white">{title}</h1>

      <div className="flex items-center gap-3">
        {/* Search */}
        <button className="flex items-center gap-2 h-9 px-3 rounded-lg bg-white/5 border border-white/8 text-white/40 hover:text-white/60 hover:bg-white/8 transition-all text-sm">
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Search…</span>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 text-[10px] bg-white/10 px-1.5 py-0.5 rounded">
            ⌘K
          </kbd>
        </button>

        {/* Notifications */}
        <button className="relative w-9 h-9 rounded-lg flex items-center justify-center text-white/40 hover:text-white/70 hover:bg-white/5 transition-all">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500 ring-2 ring-[#0a0b0f]" />
        </button>

        {/* User avatar */}
        <button className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-white/5 transition-all">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xs font-semibold text-white">
            A
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-xs font-medium text-white/80 leading-none">Admin User</p>
            <p className="text-[10px] text-white/35 leading-none mt-0.5">Super Admin</p>
          </div>
          <ChevronDown className="w-3 h-3 text-white/30 hidden sm:block" />
        </button>
      </div>
    </header>
  );
}
