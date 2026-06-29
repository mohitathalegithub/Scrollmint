import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, Loader2, RefreshCw } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Greetings. I am Minty, your elite AI Brand Consultant for Scrollmint. How can I help you transform your digital presence into a high-converting, luxury asset today?',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = [
    'What are your pricing packages?',
    'Show me your agency portfolio',
    'How do you drive 3.8x ROI?',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    if (!textToSend) {
      setInput('');
    }
    setErrorMsg(null);

    const newUserMessage: Message = { role: 'user', content: text };
    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate brand guidance.');
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: data.content }]);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Connecting to Minty is temporarily offline.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const resetChat = () => {
    setMessages([
      {
        role: 'assistant',
        content: 'Greetings. I am Minty, your elite AI Brand Consultant for Scrollmint. How can I help you transform your digital presence into a high-converting, luxury asset today?',
      },
    ]);
    setErrorMsg(null);
  };

  return (
    <>
      {/* Floating Action Trigger Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 rounded-full bg-emerald-deep text-[#FAF7F2] shadow-2xl flex items-center justify-center cursor-pointer relative overflow-hidden group border border-white/10"
          id="chatbot-trigger-btn"
          aria-label="Toggle AI Consultant"
        >
          {/* Pulsing visual halo */}
          <span className="absolute inset-0 bg-gradient-to-tr from-gold-soft/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <AnimatePresence mode="wait" initial={false}>
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 45, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-6 h-6" />
              </motion.div>
            ) : (
              <motion.div
                key="chat"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                <MessageSquare className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-gold-soft rounded-full border border-emerald-deep animate-ping" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-gold-soft rounded-full border border-emerald-deep" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Elegant Floating Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.92 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed bottom-26 right-6 md:right-8 z-50 w-[calc(100vw-2rem)] sm:w-[420px] h-[580px] bg-bg-luxury/95 backdrop-blur-xl border border-emerald-deep/15 rounded-3xl shadow-3xl flex flex-col overflow-hidden"
            id="chatbot-window"
          >
            {/* Header section with luxury cues */}
            <div className="bg-emerald-deep p-4 flex items-center justify-between border-b border-white/5 relative">
              <div className="absolute inset-0 bg-radial-gradient from-transparent to-neutral-950/20 pointer-events-none" />
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10 relative">
                  <Sparkles className="w-5 h-5 text-gold-soft animate-pulse" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-emerald-deep" />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-bold text-[#FAF7F2]">
                    Minty
                  </h3>
                  <p className="text-[10px] font-mono tracking-widest text-gold-soft uppercase">
                    AI Brand Consultant
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 relative z-10">
                <button
                  onClick={resetChat}
                  className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                  title="Reset Conversation"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Message list area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4" id="chatbot-message-list">
              {messages.map((msg, index) => {
                const isAssistant = msg.role === 'assistant';
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${isAssistant ? 'justify-start' : 'justify-end'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed ${
                        isAssistant
                          ? 'bg-emerald-deep/5 border border-emerald-deep/10 text-text-luxury font-light'
                          : 'bg-emerald-deep text-[#FAF7F2] font-normal shadow-md'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </motion.div>
                );
              })}

              {/* Loader / Thinking State */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-emerald-deep/5 border border-emerald-deep/10 rounded-2xl px-4 py-3 text-sm text-text-luxury/60 font-light flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-deep" />
                    <span>Minty is formulating strategy...</span>
                  </div>
                </motion.div>
              )}

              {/* Error Alert Box */}
              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-red-600 text-xs flex flex-col gap-2"
                >
                  <p className="font-semibold">{errorMsg}</p>
                  <p className="text-[10px] text-red-500/70 font-light leading-relaxed">
                    If this is a developer workspace, please configure your <strong>GEMINI_API_KEY</strong> secret key in the <strong>Settings &gt; Secrets</strong> panel on the side of AI Studio to enable interactive brand AI.
                  </p>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Bottom Panel: Suggested Prompts & Input Input Form */}
            <div className="border-t border-emerald-deep/10 p-4 space-y-3 bg-bg-luxury/80">
              {/* Suggestion Prompt list */}
              {messages.length === 1 && !isLoading && (
                <div className="flex flex-col gap-1.5">
                  <p className="text-[9px] font-mono tracking-widest text-text-luxury/40 uppercase">
                    Suggested Topics
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {suggestedPrompts.map((prompt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(prompt)}
                        className="px-3 py-1.5 rounded-full border border-emerald-deep/10 bg-bg-luxury hover:bg-emerald-deep/5 hover:border-emerald-deep/30 text-[11px] font-medium text-text-luxury/80 transition-all cursor-pointer text-left"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Chat Text Box Form */}
              <div className="flex items-center gap-2">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Consult with Minty..."
                  rows={1}
                  disabled={isLoading}
                  className="flex-1 bg-bg-luxury border border-emerald-deep/15 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-emerald-deep transition-colors resize-none disabled:opacity-50 text-text-luxury"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={isLoading || !input.trim()}
                  className="p-2.5 rounded-xl bg-emerald-deep text-[#FAF7F2] hover:bg-emerald-deep/90 transition-all duration-300 disabled:opacity-50 disabled:bg-emerald-deep/40 cursor-pointer flex items-center justify-center shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
