import React from 'react';
import { Plus, Search, MessageSquare, MoreHorizontal, X, Trash2 } from 'lucide-react';

const Sidebar = ({ 
  currentChatId, 
  chats = [], 
  onSelectChat, 
  onNewChat, 
  onDeleteChat,
  isOpen, 
  onClose 
}) => {

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed md:relative z-40 w-[280px] bg-tecdia-sidebar h-screen flex flex-col border-r border-white/5 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Mobile Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-[-44px] p-2 bg-tecdia-sidebar border border-white/5 rounded-r-lg md:hidden text-white/60"
        >
          <X size={20} />
        </button>

        {/* Top Banner / New Chat */}
        <div className="p-4 pt-10 md:pt-4">
          <button 
            onClick={() => { onNewChat(); if(window.innerWidth < 768) onClose(); }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg border border-white/10 text-white text-sm font-medium hover:bg-white/5 transition-all group/btn active:scale-95"
          >
            <div className="w-5 h-5 rounded bg-white flex items-center justify-center group-hover/btn:bg-tecdia-cyan transition-colors">
              <Plus size={14} className="text-tecdia-dark" />
            </div>
            New chat
          </button>
        </div>

        {/* Search */}
        <div className="px-4 mb-4">
          <div className="relative group/search">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 group-focus-within/search:text-tecdia-cyan transition-colors" />
            <input 
              type="text" 
              placeholder="Search chats"
              className="w-full bg-transparent border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-tecdia-cyan/50 focus:ring-1 focus:ring-tecdia-cyan/20 transition-all"
            />
          </div>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto px-4 space-y-1 custom-scrollbar">
          <div className="text-[11px] font-bold text-white/40 uppercase tracking-wider mb-2 px-2">Recents</div>
          {chats.length === 0 ? (
            <p className="text-xs text-white/20 px-2 py-4 text-center italic">No chats yet</p>
          ) : (
            chats.map((chat) => (
              <div 
                key={chat.id} 
                className={`group flex items-center gap-2 rounded-lg transition-all ${
                  currentChatId === chat.id 
                    ? 'bg-white/10 text-white' 
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <button
                  onClick={() => { onSelectChat(chat.id); if(window.innerWidth < 768) onClose(); }}
                  className="flex-1 flex items-center gap-3 px-3 py-2 text-sm text-left truncate"
                >
                  <MessageSquare size={14} className={currentChatId === chat.id ? 'text-tecdia-cyan' : 'text-white/40'} />
                  <span className="truncate">{chat.title}</span>
                </button>
                
                <button 
                  onClick={() => onDeleteChat(chat.id)}
                  className="px-2 py-2 text-white/0 group-hover:text-white/20 hover:text-red-400/60 transition-all"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))
          )}
        </div>

      </aside>
    </>
  );
};

export default Sidebar;
