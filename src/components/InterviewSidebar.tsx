"use client";

import React from "react";
import { User, ShieldCheck, Trophy, Target, Video } from "lucide-react";
import { cn } from "@/lib/utils";

interface InterviewSidebarProps {
  role: string;
  questionCount: number;
  averageScore?: number;
}

export const InterviewSidebar: React.FC<InterviewSidebarProps> = ({ role, questionCount, averageScore }) => {
  return (
    <aside className="hidden lg:flex flex-col w-80 bg-zinc-950/50 border-r border-zinc-800/50 p-6 space-y-8 overflow-y-auto backdrop-blur-3xl sticky top-0 h-screen">
      <div className="space-y-4">

        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-400">Position</span>
            <span className="text-xs font-bold text-white capitalize">{role}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-400">Security</span>
            <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold">
               <ShieldCheck className="w-3 h-3" /> Encrypted
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Metrics</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-1">
             <Trophy className="w-4 h-4 text-yellow-500 mb-1" />
             <div className="text-lg font-bold text-white">{averageScore || 0}</div>
             <div className="text-[10px] text-zinc-500 font-medium">Avg Score</div>
          </div>
          <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-1">
             <Target className="w-4 h-4 text-blue-500 mb-1" />
             <div className="text-lg font-bold text-white">{Math.min(questionCount, 10)}/10</div>
             <div className="text-[10px] text-zinc-500 font-medium">Question</div>
          </div>
        </div>
      </div>

      <div className="mt-auto space-y-4">
        <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 text-center space-y-2">
           <h4 className="text-sm font-bold text-white">Focus Mode</h4>
           <p className="text-xs text-zinc-400">AI interviewer is monitoring your responses for technical depth.</p>
        </div>
      </div>
    </aside>
  );
};
