"use client";

import { motion } from "framer-motion";
import { User, School } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { UIMessage } from "@ai-sdk/react";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface MessageBubbleProps {
  message: UIMessage;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";
  
  // Extract text from parts
  const content = message.parts
    .filter(part => part.type === "text")
    .map(part => (part as any).text)
    .join("");

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={cn(
        "flex w-full gap-3 md:gap-5 mb-2",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {/* Dynamic Avatars */}
      <div
        className={cn(
          "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border transition-all shadow-sm",
          isUser 
            ? "bg-[#F1AF09] border-[#F1AF09]/20 text-[#1D2951]" 
            : "bg-white border-slate-200 text-[#1D2951]"
        )}
      >
        {isUser ? (
          <User className="w-4 h-4" />
        ) : (
          <School className="w-4 h-4" />
        )}
      </div>

      <div
        className={cn(
          "max-w-[85%] md:max-w-[70%] rounded-2xl px-5 py-3 relative group transition-all",
          isUser
            ? "bg-slate-100 text-slate-800 rounded-tr-sm border border-slate-200"
            : "bg-white border border-slate-200 text-slate-900 shadow-sm rounded-tl-sm"
        )}
      >
         {!isUser && (
            <div className="absolute top-0 left-0 w-1 h-full bg-[#1D2951] rounded-l-2xl" />
         )}

        <div className={cn(
          "prose prose-sm max-w-none text-[13.5px]",
          "prose-p:leading-[1.6] prose-p:my-1.5 first:prose-p:mt-0 last:prose-p:mb-0",
          "prose-headings:font-serif prose-headings:text-[#1D2951] prose-headings:mb-2 prose-headings:mt-3 first:prose-headings:mt-0",
          "prose-strong:text-[#1D2951] prose-strong:font-bold",
          "prose-li:my-0.5",
          "prose-slate"
        )}>
          <ReactMarkdown>{content}</ReactMarkdown>
        </div>
        
        {!isUser && (
          <div className="mt-3 pt-2 flex items-center justify-between border-t border-slate-100 opacity-0 group-hover:opacity-100 transition-all text-[8px] uppercase tracking-[0.2em] font-black text-slate-400">
            <span>Verified Response • GITS AI RAG v1.2</span>
            <div className="flex gap-3">
               <button 
                 onClick={() => navigator.clipboard.writeText(content)}
                 className="hover:text-[#1D2951] transition-colors"
               >
                 COPY
               </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
