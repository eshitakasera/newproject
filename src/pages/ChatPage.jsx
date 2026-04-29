import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import MessageContent from '../components/MessageContent';
import { useChatHistory } from '../hooks/useChatHistory';
import { Bot, Plus, User, Send, Mic, ChevronDown, RefreshCw, Paperclip, Menu, Settings2, Printer, Scissors, Wrench, Gauge } from 'lucide-react';

// Machine meta map
const MACHINE_META = {
  'All Machines':               { icon: Settings2, color: 'text-tecdia-cyan',  dot: 'bg-tecdia-cyan',  suggestions: ['Diagnose a critical system fault', 'Which machine has the highest error rate?', 'Fleet-wide preventive maintenance report', 'Detect cross-machine anomalies'] },
  'Injection Molding Machine':  { icon: Gauge,     color: 'text-purple-400',   dot: 'bg-purple-400',   suggestions: ['Barrel pressure is fluctuating abnormally', 'Cycle time increased by 15% — why?', 'Short shots on every 3rd cycle', 'Material burn marks in the mold cavity'] },
  'Industrial 3D Printer':      { icon: Printer,   color: 'text-pink-400',     dot: 'bg-pink-400',     suggestions: ['Layer delamination on large prints', 'Filament keeps snapping mid-print', 'Bed adhesion failing after 3 hours', 'Extruder temperature inconsistency'] },
  'Laser Cutting Machine':      { icon: Scissors,  color: 'text-amber-400',    dot: 'bg-amber-400',    suggestions: ['Cut edges are burning and discolored', 'Beam focus is off — how to recalibrate?', 'Lens showing signs of wear', 'Power output dropping over time'] },
  '6-Axis Industrial Robot Arm':{ icon: Bot,       color: 'text-emerald-400',  dot: 'bg-emerald-400',  suggestions: ['Joint 3 showing torque drift', 'Collision detection triggered unexpectedly', 'End-effector position is off by 2mm', 'Robot arm vibrating at high speed'] },
  'Hydraulic Press':            { icon: Wrench,    color: 'text-orange-400',   dot: 'bg-orange-400',   suggestions: ['Hydraulic pressure drops during press cycle', 'Seal leak detected on cylinder 2', 'Press force inconsistent between strokes', 'Oil temperature running too high'] },
};

const DEFAULT_META = MACHINE_META['All Machines'];

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
    className="h-screen"
  >
    {children}
  </motion.div>
);

const ChatPage = () => {
  const [searchParams] = useSearchParams();
  const machineName = searchParams.get('machine') || 'All Machines';
  const meta = MACHINE_META[machineName] || DEFAULT_META;
  const MachineIcon = meta.icon;

  const { chats, currentChatId, currentChat, setCurrentChatId, createNewChat, addMessage, deleteChat } = useChatHistory();

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });

  useEffect(() => { scrollToBottom(); }, [currentChat?.messages, isTyping]);

  useEffect(() => {
    if (!currentChatId && chats.length > 0) setCurrentChatId(chats[0].id);
  }, [chats, currentChatId, setCurrentChatId]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    let chatId = currentChatId;
    if (!chatId) chatId = createNewChat();
    const userMessageText = input;
    setInput('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
    addMessage(chatId, { text: userMessageText, sender: 'user' });
    setIsTyping(true);
    setTimeout(() => {
      addMessage(chatId, { text: getMockResponse(userMessageText), sender: 'ai' });
      setIsTyping(false);
    }, 1500);
  };

  const getMockResponse = (userInput) => {
    const responses = [
      `I've analyzed the fault for your **${machineName}**. Here are the findings:\n\n- **Root Cause:** Sensor drift on primary feedback loop\n- **Severity:** High — immediate attention required\n- **Recommended Fix:** Recalibrate the sensor array and inspect wiring harness\n\n\`\`\`bash\n# Run diagnostics\nsystem_check --module=sensors --verbose\n\`\`\``,
      `Based on the symptoms you've described for the **${machineName}**, here's my diagnostic report:\n\n> This pattern is consistent with thermal expansion causing intermittent contact failure.\n\n**Steps to resolve:**\n1. Allow machine to cool for 30 minutes\n2. Inspect all thermal joints\n3. Apply heat-resistant compound`,
      `Tecdia SmartFix has identified **3 potential fault sources** on the ${machineName}:\n\n- Point 1: Worn bearing in axis 2\n- Point 2: Pressure variance exceeding ±5%\n- Point 3: Control signal interference`,
      `I'm sorry, I need more information. Could you share:\n\n- When did this fault first appear?\n- Are there any error codes on the control panel?\n- Has any maintenance been done recently?`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleInput = (e) => {
    const target = e.target;
    setInput(target.value);
    target.style.height = 'auto';
    target.style.height = `${Math.min(target.scrollHeight, 200)}px`;
  };

  const applySuggestion = (text) => {
    setInput(text);
    textareaRef.current?.focus();
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
      }
    }, 0);
  };

  return (
    <PageWrapper>
      <div className="flex h-screen bg-tecdia-dark text-white overflow-hidden relative">
        <Sidebar
          currentChatId={currentChatId}
          chats={chats}
          onSelectChat={setCurrentChatId}
          onNewChat={createNewChat}
          onDeleteChat={deleteChat}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <main className="flex-1 flex flex-col relative h-full w-full overflow-hidden">
          {/* Header */}
          <header className="h-14 border-b border-white/5 flex items-center justify-between px-4 sticky top-0 bg-tecdia-dark/80 backdrop-blur-md z-10">
            <div className="flex items-center gap-3">
              <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-white/5 rounded-lg transition-all text-white/60 md:hidden">
                <Menu size={20} />
              </button>
              <div className="flex items-center gap-2.5 cursor-pointer hover:bg-white/5 px-3 py-1.5 rounded-lg transition-all group">
                <span className="font-semibold text-sm">Tecdia SmartFix</span>
                <ChevronDown size={14} className="text-white/40 group-hover:text-white transition-colors" />
              </div>
              {/* Machine badge */}
              <div className={`hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium ${meta.color}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${meta.dot} animate-pulse`} />
                {machineName}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-white/5 rounded-lg transition-all text-white/60 hover:text-white hidden sm:flex">
                <RefreshCw size={18} />
              </button>
              <button className="p-2 hover:bg-white/5 rounded-lg transition-all text-white/60 hover:text-white">
                <img src="/src/assets/logo.png" alt="Settings" className="w-5 h-5 object-contain opacity-60 hover:opacity-100" />
              </button>
            </div>
          </header>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto pt-4 flex flex-col items-center">
            {!currentChat || currentChat.messages.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center -mt-16 px-4 w-full">
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 overflow-hidden">
                  <img src="/src/assets/logo.png" alt="AI" className="w-10 h-10 object-contain" />
                </motion.div>

                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
                  className={`flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium ${meta.color}`}>
                  <MachineIcon size={16} />
                  {machineName}
                </motion.div>

                <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">What fault are you diagnosing?</h2>

                <motion.div
                  initial="hidden" animate="show"
                  variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl w-full"
                >
                  {meta.suggestions.map((s, i) => (
                    <motion.button key={i}
                      variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                      onClick={() => applySuggestion(s)}
                      className="p-4 bg-white/[0.03] rounded-xl text-left text-sm text-white/50 hover:bg-white/[0.07] hover:text-white border border-white/[0.07] hover:border-white/20 transition-all font-medium group/sugg"
                    >
                      <div className="flex justify-between items-center gap-2">
                        <span>{s}</span>
                        <Plus size={14} className="opacity-0 group-hover/sugg:opacity-100 transition-opacity flex-shrink-0" />
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              </div>
            ) : (
              <div className="w-full max-w-3xl px-4 space-y-8 pb-36">
                <AnimatePresence>
                  {currentChat.messages.map((message) => (
                    <motion.div key={message.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`flex gap-3 max-w-[90%] sm:max-w-[85%] ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 shadow-lg ${
                          message.sender === 'user' ? 'bg-tecdia-cyan text-tecdia-dark' : 'bg-white/5 border border-white/10'
                        }`}>
                          {message.sender === 'user' ? <User size={16} /> : <img src="/src/assets/logo.png" alt="AI" className="w-5 h-5 object-contain" />}
                        </div>
                        <div className={`rounded-2xl px-5 py-3 border transition-all ${
                          message.sender === 'user'
                            ? 'bg-gradient-to-br from-tecdia-cyan/15 to-tecdia-sky/10 border-tecdia-cyan/20 text-white'
                            : 'bg-white/[0.04] border-white/[0.06]'
                        }`}>
                          <MessageContent content={message.text} isAI={message.sender !== 'user'} />
                          <span className="text-[10px] opacity-20 mt-2 block text-right font-medium tracking-tight">
                            {message.timestamp}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {isTyping && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                        <img src="/src/assets/logo.png" alt="AI" className="w-5 h-5 object-contain" />
                      </div>
                      <div className="bg-white/[0.04] rounded-2xl px-5 py-4 flex gap-1.5 items-center border border-white/[0.06]">
                        <span className="w-1.5 h-1.5 bg-tecdia-cyan/60 rounded-full animate-bounce" />
                        <span className="w-1.5 h-1.5 bg-tecdia-cyan/60 rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-1.5 h-1.5 bg-tecdia-cyan/60 rounded-full animate-bounce [animation-delay:-0.3s]" />
                      </div>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Input Bar */}
          <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 bg-gradient-to-t from-tecdia-dark via-tecdia-dark/95 to-transparent z-10">
            <div className="max-w-3xl mx-auto">
              <form onSubmit={handleSend}
                className="input-glow glass p-2 pl-4 pr-2 rounded-2xl border border-white/10 flex items-end gap-2 bg-white/[0.03] transition-all duration-300">
                <button type="button" className="p-2.5 mb-1 hover:bg-white/5 rounded-xl transition-all text-white/40 hover:text-white">
                  <Paperclip size={20} />
                </button>
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={handleInput}
                  onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(e); } }}
                  placeholder={`Ask about your ${machineName}...`}
                  rows={1}
                  className="flex-1 bg-transparent border-none py-3 px-2 text-white placeholder:text-white/20 focus:outline-none focus:ring-0 resize-none max-h-[200px] text-[15px]"
                />
                <div className="flex items-center gap-1 mb-1">
                  <button type="button" className="p-2.5 hover:bg-white/5 rounded-xl transition-all text-white/40 hover:text-white hidden sm:flex">
                    <Mic size={20} />
                  </button>
                  <button type="submit" disabled={!input.trim()}
                    className={`p-2.5 rounded-xl transition-all ${
                      input.trim()
                        ? 'bg-tecdia-cyan text-tecdia-dark shadow-[0_0_20px_rgba(78,215,241,0.35)] hover:shadow-[0_0_28px_rgba(78,215,241,0.5)]'
                        : 'bg-white/5 text-white/20 cursor-not-allowed'
                    }`}>
                    <Send size={20} />
                  </button>
                </div>
              </form>
              <p className="text-[11px] text-center mt-2.5 text-white/20 font-medium">
                Tecdia SmartFix can make mistakes. Always verify critical decisions with a qualified engineer.
              </p>
            </div>
          </div>
        </main>
      </div>
    </PageWrapper>
  );
};

export default ChatPage;
