"use client";

import { useChat } from "@ai-sdk/react";
import { 
  Send, 
  Loader2, 
  Languages, 
  Building2, 
  GraduationCap, 
  FileText, 
  Users, 
  Menu,
  X,
  MessageSquare,
  School,
  Sparkles,
  Info
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import MessageBubble from "./MessageBubble";
import { motion, AnimatePresence } from "framer-motion";

export default function ChatWindow() {
  const { messages, sendMessage, status } = useChat();
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isLoading = status === "streaming" || status === "submitted";

  const quickQueries = [
    { label: "B.Tech Admissions", query: "What is the admission process for B.Tech 2026?", icon: <GraduationCap className="w-4 h-4" /> },
    { label: "Fee Structure", query: "Show me the fee structure for current session.", icon: <FileText className="w-4 h-4" /> },
    { label: "Placement Records", query: "Tell me about the recent placement records.", icon: <Users className="w-4 h-4" /> },
    { label: "Campus Facilities", query: "Provide details about hostel and campus facilities.", icon: <Building2 className="w-4 h-4" /> },
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex h-screen w-full bg-[#f0f2f5] text-slate-900 overflow-hidden font-sans relative">
      {/* Sidebar - Mobile drawer style or desktop overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
            />
            <motion.aside 
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed md:relative left-0 top-0 h-full w-[300px] bg-white border-r border-slate-200 shadow-2xl z-50 flex flex-col"
            >
              <div className="p-6 bg-[#1D2951] text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <School className="w-6 h-6 text-[#F1AF09]" />
                    <h2 className="font-serif font-bold text-base leading-tight uppercase tracking-tight">GITS Udaipur</h2>
                  </div>
                  <button onClick={() => setSidebarOpen(false)} className="p-1 hover:bg-white/10 rounded">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-[10px] text-slate-300 uppercase tracking-widest font-medium">Student Support Assistant</p>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
                <div>
                  <h3 className="text-[11px] uppercase tracking-[0.2em] text-slate-400 font-bold mb-4 flex items-center gap-2">
                    <Info className="w-3 h-3" /> Popular Topics
                  </h3>
                  <div className="space-y-2">
                    {quickQueries.map((q) => (
                      <button
                        key={q.label}
                        onClick={() => {
                          setInput(q.query);
                          setSidebarOpen(false);
                        }}
                        className="w-full text-left p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-slate-100 transition-all text-xs text-slate-600 flex items-center gap-3 group"
                      >
                        <span className="text-[#1D2951]/60">{q.icon}</span>
                        <span className="font-medium">{q.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#F1AF09]/10 border border-[#F1AF09]/20">
                  <h4 className="text-[10px] uppercase font-black text-[#1D2951] mb-2 flex items-center gap-2">
                    <Sparkles className="w-3 h-3" /> Research Project
                  </h4>
                  <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
                    This chatbot utilizes RAG (Retrieval-Augmented Generation) to provide accurate institutional guidance.
                  </p>
                </div>
              </div>

              <div className="p-6 border-t border-slate-100 bg-slate-50/30">
                <div className="text-[10px] text-slate-400 font-medium">
                  © 2026 Geetanjali Institute<br/>
                  Major Project • CSE
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Chat View */}
      <main className="flex-1 flex flex-col relative h-full">
        {/* Compact Chat Header */}
        <header className="bg-white border-b border-slate-200 px-4 md:px-8 py-3 flex items-center justify-between shadow-sm z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <Menu className="w-6 h-6 text-[#1D2951]" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#1D2951] rounded-full flex items-center justify-center shadow-md">
                <School className="w-6 h-6 text-[#F1AF09]" />
              </div>
              <div className="flex flex-col">
                <h1 className="text-sm font-bold text-[#1D2951] flex items-center gap-2">
                  GITS Support Bot
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                </h1>
                <span className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">Always active for students</span>
              </div>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <div className="flex flex-col items-end mr-4 border-r border-slate-200 pr-4">
              <span className="text-[9px] text-slate-400 uppercase tracking-tighter">Campus Helpline</span>
              <span className="text-xs font-bold text-[#1D2951]">+91-120-1234567</span>
            </div>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-[#F1AF09] text-[#1D2951] rounded-lg text-[10px] font-black uppercase tracking-widest shadow-sm hover:shadow-md transition-all">
              <Languages className="w-3 h-3" /> EN/HI/RJ
            </button>
          </div>
        </header>

        {/* Chat Message Area */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-4 md:px-[15%] py-8 custom-scrollbar space-y-6 bg-white"
          style={{ backgroundImage: "radial-gradient(#e5e7eb 0.5px, transparent 0.5px)", backgroundSize: "20px 20px" }}
        >
          <AnimatePresence initial={false}>
            {messages.length === 0 ? (
              <motion.div 
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="h-full flex flex-col items-center justify-center text-center space-y-8"
              >
                <div className="w-20 h-20 bg-slate-50 rounded-[2rem] flex items-center justify-center shadow-inner border border-slate-200">
                  <MessageSquare className="w-10 h-10 text-[#1D2951]/20" />
                </div>
                <div className="space-y-4 max-w-sm">
                  <h2 className="text-2xl font-serif font-bold text-[#1D2951]">How can I help you today?</h2>
                  <p className="text-slate-500 text-sm leading-relaxed font-medium">
                    Ask me about GITS admissions, fee structures, hostels, or recent placement statistics.
                  </p>
                  <div className="grid grid-cols-2 gap-2 mt-6">
                    {quickQueries.slice(0, 4).map(q => (
                       <button 
                        key={q.label}
                        onClick={() => setInput(q.query)}
                        className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[10px] font-bold text-slate-600 hover:border-[#1D2951] hover:text-[#1D2951] transition-all text-center uppercase tracking-widest"
                       >
                         {q.label}
                       </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              messages.map((m) => (
                 <MessageBubble key={m.id} message={m} />
              ))
            )}
          </AnimatePresence>
          
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3 text-[#1D2951]/40 ml-2 py-2"
            >
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-[#1D2951]/30 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 bg-[#1D2951]/30 rounded-full animate-bounce" style={{ animationDelay: "200ms" }} />
                <span className="w-1.5 h-1.5 bg-[#1D2951]/30 rounded-full animate-bounce" style={{ animationDelay: "400ms" }} />
              </div>
              <span className="text-[9px] uppercase tracking-[0.2em] font-black italic">Assistant is typing...</span>
            </motion.div>
          )}
        </div>

        {/* Floating Input Area (Chat-like) */}
        <div className="px-4 md:px-[15%] py-6 bg-white border-t border-slate-100">
           <form 
             onSubmit={async (e) => {
               e.preventDefault();
               if (!input.trim() || isLoading) return;
               const userMessage = input;
               setInput("");
               await sendMessage({ text: userMessage });
             }}
             className="relative flex items-center bg-slate-50 border border-slate-200 rounded-2xl focus-within:ring-2 focus-within:ring-[#1D2951]/10 focus-within:border-[#1D2951] transition-all overflow-hidden p-1 shadow-sm"
           >
             <input
               autoFocus
               className="flex-1 bg-transparent border-none focus:ring-0 px-6 py-4 text-slate-800 text-sm font-medium"
               value={input}
               placeholder="Type a message..."
               onChange={(e) => setInput(e.target.value)}
             />
             <button
               type="submit"
               disabled={isLoading || !input.trim()}
               className="bg-[#1D2951] text-white w-12 h-12 flex items-center justify-center rounded-xl hover:bg-[#1A2542] disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-md active:scale-95 shrink-0"
             >
               <Send className="w-5 h-5" />
             </button>
           </form>
           <p className="mt-3 text-center text-[8px] uppercase tracking-widest text-slate-400 font-bold">
             AI Response based on GITS Knowledge Base 2026
           </p>
        </div>
      </main>
    </div>
  );
}
