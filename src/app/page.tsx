"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Code2, Layout, Brain, ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const roles = [
  {
    id: "backend",
    title: "Backend Developer",
    icon: Code2,
    description: "Focus on APIs, Databases, and System Design.",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/20",
  },
  {
    id: "frontend",
    title: "Frontend Developer",
    icon: Layout,
    description: "Focus on UI/UX, React, and Performance.",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/20",
  },
  {
    id: "aiml",
    title: "AI/ML Engineer",
    icon: Brain,
    description: "Focus on Neural Networks, Data Science, and LLMs.",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
  },
];

export default function LandingPage() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const router = useRouter();

  const handleStart = () => {
    if (selectedRole) {
      router.push(`/chat/${selectedRole}`);
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-4 py-8 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />

      <div className="max-w-5xl w-full text-center space-y-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-xs font-bold uppercase tracking-widest mb-4">
             <Sparkles className="w-3 h-3 text-yellow-500" />
             AI-Powered Interview Simulation
          </div>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white leading-tight">
            Interview <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 to-zinc-500 italic">Coach AI</span>
          </h1>
          <p className="text-xl text-zinc-500 max-w-2xl mx-auto leading-relaxed">
            Personalized, high-stakes technical interview practice designed by AI to help you land your dream job.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {roles.map((role, index) => (
            <motion.button
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedRole(role.id)}
              className={cn(
                "group relative p-8 text-left transition-all duration-500 rounded-[2rem] border shadow-2xl overflow-hidden",
                selectedRole === role.id
                  ? "bg-zinc-900 border-white/20 scale-[1.05] z-20"
                  : "bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/[0.07]"
              )}
            >
              <div className={cn("p-4 rounded-2xl w-fit mb-6 transition-transform group-hover:scale-110 duration-500", role.bg, role.color)}>
                <role.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-white mb-3 tracking-tight">{role.title}</h3>
               <p className="text-[10px] text-zinc-600 uppercase tracking-[0.3em] font-bold">
                 Advanced Llama 3.3 Engine
               </p>
              <p className="text-sm text-zinc-500 leading-relaxed">{role.description}</p>
              
              <div className={cn(
                "absolute bottom-6 right-8 transition-all duration-500",
                selectedRole === role.id ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
              )}>
                 <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-black" />
                 </div>
              </div>
            </motion.button>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="pt-12"
        >
          <button
            onClick={handleStart}
            disabled={!selectedRole}
            className={cn(
              "group relative px-12 py-5 text-lg font-black rounded-full transition-all duration-500 flex items-center justify-center mx-auto gap-3 overflow-hidden",
              selectedRole
                ? "bg-white text-black hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.15)]"
                : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
            )}
          >
            Start Your Interview
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <p className="mt-8 text-zinc-700 text-[10px] uppercase font-bold tracking-[0.4em]">
            Professional Certification Mode Available
          </p>
        </motion.div>
      </div>

      <footer className="mt-auto py-12 text-zinc-700 text-xs font-medium tracking-widest uppercase text-center">
        Engineered with Advanced AI & Next.js
      </footer>
    </main>
  );
}