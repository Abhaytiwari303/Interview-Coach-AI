"use client";

import React, { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  RotateCcw, 
  MessageSquare, 
  AlertCircle, 
  Maximize2, 
  Trophy as TrophyIcon,
  Target, 
  Clock, 
  CheckCircle2, 
  Sparkles 
} from "lucide-react";
import { ChatMessage } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { InterviewSidebar } from "@/components/InterviewSidebar";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "bot";
  content: string;
  timestamp: string;
}

export default function ChatPage() {
  const params = useParams();
  const router = useRouter();
  const role = params.role as string;
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const hasInitialized = useRef(false);

  const questionCount = Math.floor(messages.length / 2) + 1;
  const scores = messages
    .filter(m => m.role === "bot")
    .map(m => {
      const match = m.content.match(/Score:\s*(\d+)\/10/);
      return match ? parseInt(match[1]) : null;
    })
    .filter((s): s is number => s !== null);
  
  const averageScore = scores.length > 0 
    ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10 
    : 0;

  // Persistence: Load on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(`chat_${role}`);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setMessages(parsed);
            hasInitialized.current = true;
          }
        } catch (e) {
          console.error("Failed to load chat history", e);
        }
      }
    }
  }, [role]);

  // Persistence: Save on change
  useEffect(() => {
    if (typeof window !== "undefined" && messages.length > 0) {
      localStorage.setItem(`chat_${role}`, JSON.stringify(messages));
    }
  }, [messages, role]);

  useEffect(() => {
    if (messages.length === 0 && !hasInitialized.current) {
      hasInitialized.current = true;
      handleChat(`Hi! I'm your interviewer for the ${role} role. Let's start the interview. Ready?`, true);
    }
  }, [role]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [messages, isTyping]);

  const handleChat = async (input: string, isInitial = false) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    if (!isInitial) {
      setMessages((prev) => [...prev, { role: "user", content: input, timestamp }]);
    }

    setIsLoading(true);
    setError(null);

    setTimeout(async () => {
      setIsTyping(true);
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: isInitial ? `Start the interview for ${role}. Ask the first question.` : input,
            history: messages.map(m => ({ role: m.role, content: m.content })),
            role: role,
          }),
        });

        if (res.status === 429) {
          throw new Error("The interviewer is taking a breather. please wait 60 seconds.");
        }

        if (!res.ok) throw new Error("Failed to get response");
        const data = await res.json();
        
        setTimeout(() => {
          setMessages((prev) => [...prev, { 
            role: "bot", 
            content: data.text, 
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
          }]);
          setIsTyping(false);
          setIsLoading(false);
        }, 800);
      } catch (err) {
        setError("Network error. Please try again.");
        setIsTyping(false);
        setIsLoading(false);
      }
    }, 500);
  };

  const handleRestart = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(`chat_${role}`);
    }
    setMessages([]);
    router.refresh();
  };

  const isFinished = questionCount > 10;

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      {/* Immersive Sidebar */}
      <InterviewSidebar role={role} questionCount={questionCount} averageScore={averageScore} />

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-gradient-to-b from-zinc-950 to-black">
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-900 bg-black/40 backdrop-blur-md z-20">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push("/")}
              className="p-2 hover:bg-zinc-800 rounded-xl transition-all hover:scale-110 active:scale-95"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex flex-col">
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Interviewing for</span>
              <h2 className="font-extrabold text-white capitalize flex items-center gap-2">
                {role} <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </h2>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="md:hidden flex items-center gap-2 bg-zinc-900 px-3 py-1 rounded-full text-[10px] font-bold">
               Q{Math.min(questionCount, 10)} / 10
            </div>
            <button
              onClick={handleRestart}
              className="p-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-xl transition-all hover:rotate-12"
              title="Restart Interview"
            >
              <RotateCcw className="w-4 h-4 text-zinc-400" />
            </button>
          </div>
        </header>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto px-4 py-8 md:px-8 custom-scrollbar scroll-smooth" ref={scrollRef}>
          <div className="max-w-3xl mx-auto flex flex-col pt-4">
            <AnimatePresence mode="popLayout">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <ChatMessage 
                    role={msg.role} 
                    content={msg.content} 
                    timestamp={msg.timestamp} 
                    isNewest={i === messages.length - 1} 
                  />
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
                <div className="flex justify-start mb-6">
                  <div className="bg-zinc-900/50 border border-zinc-800/50 p-4 rounded-2xl rounded-tl-none flex gap-1.5 items-center">
                    <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" />
                  </div>
                </div>
            )}

            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-3 p-4 mb-6 text-sm text-red-400 bg-red-400/5 border border-red-400/20 rounded-2xl mx-auto max-w-sm"
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                {error}
              </motion.div>
            )}
            
            {isFinished && (
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-800 border border-white/5 p-12 rounded-[2.5rem] mt-12 text-center shadow-2xl space-y-6"
              >
                 <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrophyIcon className="w-10 h-10 text-emerald-500" />
                 </div>
                 <div className="space-y-2">
                   <h3 className="text-3xl font-black text-white">Interview Complete!</h3>
                   <p className="text-zinc-400 max-w-sm mx-auto">Awesome job. You've completed the full session. Your average technical score was <span className="text-white font-bold">{averageScore}/10</span>.</p>
                 </div>
                 <button
                   onClick={handleRestart}
                   className="px-10 py-4 bg-white text-black font-black rounded-full hover:bg-zinc-200 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-white/5"
                 >
                   Start New Session
                 </button>
              </motion.div>
            )}
          </div>
        </div>

        {/* Input Footer */}
        <footer className="p-6 md:p-10 border-t border-zinc-900/50 bg-black/40 backdrop-blur-md">
          <div className="max-w-3xl mx-auto">
            {!isFinished && (
              <ChatInput onSend={handleChat} isLoading={isLoading} disabled={isFinished} />
            )}
            <div className="flex items-center justify-center gap-4 mt-6">
               <p className="text-[10px] text-zinc-600 uppercase tracking-[0.3em] font-bold">
                 Strict Interviewer Mode
               </p>
               <div className="w-1 h-1 rounded-full bg-zinc-800" />
               <p className="text-[10px] text-zinc-600 uppercase tracking-[0.3em] font-bold">
                 Advanced Llama 3.3 Engine
               </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
