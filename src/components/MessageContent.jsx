import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Copy, Check } from 'lucide-react';

const CopyButton = ({ text }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 text-[11px] uppercase font-bold tracking-widest transition-all duration-200 px-2 py-1 rounded-md hover:bg-white/10"
      style={{ color: copied ? '#4ED7F1' : 'rgba(255,255,255,0.3)' }}
      title="Copy code"
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
};

const MessageContent = ({ content, isAI }) => {
  return (
    <div className={`prose prose-invert max-w-none text-[15px] leading-relaxed ${isAI ? 'text-white/90' : 'text-white'}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ node, inline, className, children, ...props }) {
            const codeText = String(children).replace(/\n$/, '');
            return inline ? (
              <code className="bg-white/10 px-1.5 py-0.5 rounded text-sm font-mono text-tecdia-cyan" {...props}>
                {children}
              </code>
            ) : (
              <div className="relative group my-4">
                <div className="flex items-center justify-between px-4 py-2 bg-white/[0.04] border-b border-white/5 rounded-t-xl">
                  <span className="text-[11px] uppercase font-bold text-white/30 tracking-widest">
                    {className?.replace('language-', '') || 'Code'}
                  </span>
                  <CopyButton text={codeText} />
                </div>
                <pre className="bg-black/40 p-4 rounded-b-xl border border-t-0 border-white/[0.06] overflow-x-auto font-mono text-sm leading-relaxed m-0" {...props}>
                  <code>{children}</code>
                </pre>
              </div>
            );
          },
          p: ({ children }) => <p className="mb-4 last:mb-0">{children}</p>,
          ul: ({ children }) => <ul className="list-disc ml-4 mb-4 space-y-1">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal ml-4 mb-4 space-y-1">{children}</ol>,
          li: ({ children }) => <li className="pl-1">{children}</li>,
          h1: ({ children }) => <h1 className="text-xl font-bold mb-4 text-white">{children}</h1>,
          h2: ({ children }) => <h2 className="text-lg font-bold mb-3 text-white/90">{children}</h2>,
          h3: ({ children }) => <h3 className="text-md font-bold mb-2 text-white/80">{children}</h3>,
          strong: ({ children }) => <strong className="text-white font-semibold">{children}</strong>,
          blockquote: ({ children }) => (
            <blockquote className="border-l-2 border-tecdia-cyan/40 pl-4 py-1 italic text-white/60 mb-4 bg-tecdia-cyan/5 rounded-r-lg">
              {children}
            </blockquote>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MessageContent;
