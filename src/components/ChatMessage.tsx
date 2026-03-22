"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { TypingEffect } from "./TypingEffect";
import { Clock, CheckCircle2, AlertCircle, Sparkles, Copy, Check } from "lucide-react";
import { useState } from "react";

interface ChatMessageProps {
  role: "user" | "bot";
  content: string;
  timestamp: string;
  isNewest?: boolean;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ role, content, timestamp, isNewest }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const parseContent = (text: string) => {
    if (role === "user") return <p>{text}</p>;

    const sections = {
      score: text.match(/Score:\s*(\d+\/10)/)?.[1],
      feedback: text.match(/Feedback:\s*([\s\S]*?)(?=Ideal Answer:|Next Question:|$)/)?.[1],
      ideal: text.match(/Ideal Answer:\s*([\s\S]*?)(?=Next Question:|$)/)?.[1],
      next: text.match(/Next Question:\s*([\s\S]*)/)?.[1],
    };

    if (!sections.score && !sections.feedback && !sections.ideal) {
      return isNewest ? <TypingEffect text={text} /> : <p className="whitespace-pre-wrap">{text}</p>;
    }

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          {sections.score && (
            <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 px-3 py-1.5 rounded-full font-bold text-sm">
               <CheckCircle2 className="w-4 h-4" />
               Score: {sections.score}
            </div>
          )}
          {(sections.feedback || sections.ideal) && (
            <button 
              onClick={() => handleCopy(`${sections.feedback || ""}\n\nIdeal Answer: ${sections.ideal || ""}`)}
              className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-zinc-500 hover:text-white"
              title="Copy Feedback"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>
          )}
        </div>
        
        {sections.feedback && (
          <div className="space-y-1">
             <div className="flex items-center gap-2 text-zinc-400 text-xs uppercase tracking-wider font-bold">
               <AlertCircle className="w-3 h-3" /> Feedback & Improvements
             </div>
             <p className="text-zinc-200 text-sm md:text-base">{sections.feedback.trim()}</p>
          </div>
        )}

        {sections.ideal && (
          <div className="bg-white/5 border border-white/10 p-4 rounded-xl space-y-2">
             <div className="flex items-center gap-2 text-zinc-400 text-xs uppercase tracking-wider font-bold">
               <Sparkles className="w-3 h-3 text-purple-400" /> Ideal Answer
             </div>
             <p className="text-zinc-300 text-sm italic">{sections.ideal.trim()}</p>
          </div>
        )}

        {sections.next && (
          <div className="pt-4 border-t border-zinc-800">
             <p className="text-white font-medium leading-relaxed">
               {isNewest ? <TypingEffect text={sections.next.trim()} /> : sections.next.trim()}
             </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className={cn(
        "flex w-full mb-6 animate-in fade-in slide-in-from-bottom-4 duration-500",
        role === "user" ? "justify-end" : "justify-start"
      )}
    >
      <div className={cn("flex flex-col max-w-[85%] md:max-w-[70%] space-y-1", role === "user" ? "items-end" : "items-start")}>
        <div
          className={cn(
            "p-5 shadow-2xl backdrop-blur-sm transition-all duration-300",
            role === "user"
              ? "bg-gradient-to-br from-white to-zinc-200 text-black rounded-3xl rounded-tr-none"
              : "bg-zinc-900/80 border border-zinc-800 text-zinc-100 rounded-3xl rounded-tl-none"
          )}
        >
          {parseContent(content)}
        </div>
        <div className="flex items-center gap-1.5 px-2 text-[10px] text-zinc-500 font-medium">
          <Clock className="w-3 h-3" />
          {timestamp}
        </div>
      </div>
    </div>
  );
};
