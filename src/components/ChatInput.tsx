import React, { useState } from "react";
import { Send, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  disabled: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading, disabled }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading && !disabled) {
      onSend(input);
      setInput("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative flex items-center w-full gap-2 p-2 bg-zinc-900 border border-zinc-800 rounded-2xl focus-within:border-zinc-700 transition-colors"
    >
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your answer..."
        disabled={isLoading || disabled}
        className="flex-1 bg-transparent px-4 py-2 text-zinc-100 outline-none disabled:opacity-50 placeholder:text-zinc-600"
      />
      <button
        type="submit"
        disabled={!input.trim() || isLoading || disabled}
        className={cn(
          "p-2 rounded-xl transition-all duration-200",
          input.trim() && !isLoading && !disabled
            ? "bg-white text-black hover:bg-zinc-200"
            : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
        )}
      >
        {isLoading ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <Send className="w-5 h-5" />
        )}
      </button>
    </form>
  );
};
