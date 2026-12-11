import React, { useState } from 'react';
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  Scissors,
  Layers,
  Clock,
  CheckCircle2,
  Mail,
  Phone,
  Instagram
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const WhatsAppFloatingWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState('');

  const WHATSAPP_NUMBER = '03172868938';
  const WHATSAPP_INTL = '923172868938';
  const EMAIL = 'james.theauroracd@gmail.com';
  const INSTAGRAM_HANDLE = '@james.theauroracd';
  const INSTAGRAM_URL = 'https://www.instagram.com/james.theauroracd/';

  const quickPrompts = [
    '🪡 Custom Embroidered / PVC Patches design quote',
    '⚡ Need 4-Hour Rush Embroidery Digitizing (DST/PES)',
    '🧢 3D Puff Hat / Cap Digitizing quote',
    '🎨 Vector Art Redraw (.AI / .EPS) inquiry'
  ];

  const handleSendPrompt = (promptText: string) => {
    const encoded = encodeURIComponent(
      `Hello The Aurora Custom Digitizers! ${promptText}`
    );
    window.open(`https://wa.me/${WHATSAPP_INTL}?text=${encoded}`, '_blank');
  };

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customMessage.trim()) return;
    const encoded = encodeURIComponent(
      `Hello The Aurora Custom Digitizers! ${customMessage}`
    );
    window.open(`https://wa.me/${WHATSAPP_INTL}?text=${encoded}`, '_blank');
    setCustomMessage('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Expanded Quick Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="w-[340px] sm:w-[380px] bg-stone-950 text-white rounded-2xl shadow-2xl border border-stone-800 mb-3 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-700 to-emerald-900 p-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-stone-900 border-2 border-emerald-400 flex items-center justify-center font-bold text-amber-400">
                    <Scissors className="w-5 h-5 -rotate-45" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-stone-900 rounded-full animate-ping"></span>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-stone-900 rounded-full"></span>
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-tight">The Aurora Digitizers</h4>
                  <p className="text-[11px] text-emerald-200 flex items-center gap-1">
                    <span>Direct Digitizer: James</span>
                    <span>•</span>
                    <span className="text-emerald-300 font-semibold">Online</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-emerald-200 hover:text-white hover:bg-emerald-800 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body Content */}
            <div className="p-4 space-y-3 bg-stone-900/90 text-xs">
              <div className="p-3 bg-stone-950 rounded-xl border border-stone-800 text-stone-300 space-y-1">
                <p className="font-medium text-stone-200">
                  👋 <strong>Welcome to The Aurora Custom Digitizers!</strong>
                </p>
                <p className="text-stone-400 leading-relaxed text-[11px]">
                  Send us your artwork, logo, or patch design. We guarantee 4h rush &amp; 24h standard delivery with 100% test sewouts.
                </p>
              </div>

              {/* Direct Contact info box */}
              <div className="p-2.5 bg-emerald-950/40 border border-emerald-800/40 rounded-xl space-y-1.5 text-[11px] text-emerald-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>WhatsApp: <strong>{WHATSAPP_NUMBER}</strong></span>
                  </div>
                  <a
                    href={`https://wa.me/${WHATSAPP_INTL}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-emerald-400 hover:text-emerald-200 underline font-semibold"
                  >
                    Open Chat
                  </a>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-emerald-900/40">
                  <div className="flex items-center gap-2">
                    <Instagram className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                    <span>Instagram: <strong>{INSTAGRAM_HANDLE}</strong></span>
                  </div>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-pink-400 hover:text-pink-300 underline font-semibold"
                  >
                    Follow
                  </a>
                </div>

                <div className="flex items-center gap-2 pt-1 border-t border-emerald-900/40 text-[10px] text-stone-400">
                  <Mail className="w-3 h-3 text-stone-400 shrink-0" />
                  <span>{EMAIL}</span>
                </div>
              </div>

              {/* Quick Prompts */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[10px] uppercase font-bold tracking-wider text-stone-400">
                  Quick Inquiries:
                </span>
                <div className="space-y-1">
                  {quickPrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSendPrompt(prompt)}
                      className="w-full text-left p-2 rounded-lg bg-stone-950 hover:bg-emerald-900/40 border border-stone-800 hover:border-emerald-500/50 text-[11px] text-stone-300 hover:text-emerald-200 transition flex items-center justify-between group cursor-pointer"
                    >
                      <span>{prompt}</span>
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-400 opacity-0 group-hover:opacity-100 transition" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Input Form */}
              <form onSubmit={handleSendCustom} className="pt-2">
                <div className="relative flex items-center">
                  <input
                    type="text"
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder="Type a message to James on WhatsApp..."
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-3 pr-10 py-2 text-xs text-white placeholder:text-stone-500 focus:outline-hidden focus:border-emerald-500"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 p-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition cursor-pointer"
                    title="Send via WhatsApp"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Trigger Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl transition cursor-pointer border-2 border-emerald-400/40 z-40"
        aria-label="Chat with The Aurora Custom Digitizers on WhatsApp"
      >
        <div className="relative">
          <MessageCircle className="w-6 h-6 fill-current" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full border-2 border-emerald-600 animate-pulse"></span>
        </div>

        <div className="text-left hidden sm:block">
          <div className="text-xs font-black tracking-tight leading-none">WhatsApp Us</div>
          <div className="text-[10px] text-emerald-100 font-mono leading-tight">{WHATSAPP_NUMBER}</div>
        </div>
      </motion.button>
    </div>
  );
};
