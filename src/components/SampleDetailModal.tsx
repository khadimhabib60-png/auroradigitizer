import React from 'react';
import { DigitizingSample } from '../types';
import {
  X,
  Scissors,
  Layers,
  Sparkles,
  MessageCircle,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Download,
  Share2,
  Copy,
  ExternalLink,
  Zap,
  Bookmark,
  FileCheck
} from 'lucide-react';
import { useNotification } from '../context/NotificationContext';
import { motion, AnimatePresence } from 'motion/react';

interface SampleDetailModalProps {
  sample: DigitizingSample | null;
  isOpen: boolean;
  onClose: () => void;
  onRequestQuote: (sample: DigitizingSample) => void;
}

export const SampleDetailModal: React.FC<SampleDetailModalProps> = ({
  sample,
  isOpen,
  onClose,
  onRequestQuote
}) => {
  const { showToast } = useNotification();

  if (!isOpen || !sample) return null;

  const handleCopyTitle = () => {
    navigator.clipboard.writeText(`The Aurora Custom Digitizers Sample: ${sample.title} (${sample.id})`);
    showToast({
      type: 'success',
      title: 'Copied to Clipboard',
      message: 'Sample reference code copied.'
    });
  };

  const whatsappMessage = encodeURIComponent(
    `Hi The Aurora Custom Digitizers! I am looking at your design "${sample.title}" (${sample.stitchCount > 0 ? sample.stitchCount + ' stitches' : 'Vector Art'}, ${sample.dimensions}). I would like to get an instant price quote and production turnaround for a similar custom project.`
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-4xl bg-stone-900 border border-stone-800 rounded-3xl shadow-2xl overflow-hidden text-stone-200 my-auto"
        >
          {/* Top Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-stone-800 bg-stone-950/90">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-stone-950 uppercase tracking-wider">
                {sample.categoryLabel || sample.category}
              </span>
              <span className="text-xs font-mono text-stone-400">ID: {sample.id}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyTitle}
                className="p-2 rounded-xl text-stone-400 hover:text-white hover:bg-stone-800 transition cursor-pointer"
                title="Copy reference info"
              >
                <Copy className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl text-stone-400 hover:text-white hover:bg-stone-800 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Body Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8">
            {/* Left: High Resolution Sewout Image View */}
            <div className="md:col-span-6 space-y-4">
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-stone-950 border border-stone-800 shadow-inner group">
                <img
                  src={sample.imageUrl}
                  alt={sample.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-2xl"
                />
                <div className="absolute bottom-3 left-3 bg-stone-950/90 border border-stone-800 px-3 py-1 rounded-lg text-xs font-mono text-amber-400">
                  {sample.dimensions}
                </div>
              </div>

              {/* Quality & Machine Compatibility Notes */}
              <div className="p-4 rounded-xl bg-stone-950/70 border border-stone-800/80 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>100% Machine Stitch-Tested</span>
                </div>
                <p className="text-stone-400 text-[11px] leading-relaxed">
                  Verified on multi-head Tajima &amp; Barudan industrial equipment with optimal pull compensation and zero thread break pathing.
                </p>
              </div>
            </div>

            {/* Right: Technical Specs & Inquiry Actions */}
            <div className="md:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {sample.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-300 mt-2 leading-relaxed">
                    {sample.description}
                  </p>
                </div>

                {/* Key Metric Badges */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  <div className="bg-stone-950 p-3 rounded-xl border border-stone-800">
                    <span className="text-[10px] text-stone-400 uppercase block font-semibold">Stitch Count</span>
                    <span className="font-mono text-sm sm:text-base font-bold text-amber-400">
                      {sample.stitchCount > 0 ? `${sample.stitchCount.toLocaleString()} sts` : 'Vector Art'}
                    </span>
                  </div>

                  <div className="bg-stone-950 p-3 rounded-xl border border-stone-800">
                    <span className="text-[10px] text-stone-400 uppercase block font-semibold">Color Stops</span>
                    <span className="font-mono text-sm sm:text-base font-bold text-white">
                      {sample.colorStops} Colors
                    </span>
                  </div>

                  <div className="bg-stone-950 p-3 rounded-xl border border-stone-800 sm:col-span-1 col-span-2">
                    <span className="text-[10px] text-stone-400 uppercase block font-semibold">Turnaround</span>
                    <span className="font-mono text-sm sm:text-base font-bold text-emerald-400">
                      4h Rush / 24h
                    </span>
                  </div>
                </div>

                {/* Color Palette Sequence */}
                {sample.colorPalette && sample.colorPalette.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                      Thread Color Sequence &amp; Madeira Codes
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {sample.colorPalette.map((col, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-stone-950 border border-stone-800 text-[11px]"
                        >
                          <span
                            className="w-3 h-3 rounded-full border border-stone-700 shrink-0"
                            style={{ backgroundColor: col.hex }}
                          />
                          <span className="text-stone-300 font-medium">{col.name}</span>
                          {col.threadCode && (
                            <span className="text-stone-500 font-mono text-[10px]">({col.threadCode})</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Formats Supported */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                    Included Production Formats
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {sample.formats.map((fmt, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-stone-950 text-stone-300 border border-stone-800 text-xs font-mono font-semibold"
                      >
                        .{fmt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Direct CTA Actions */}
              <div className="space-y-2.5 pt-4 border-t border-stone-800">
                <a
                  href={`https://wa.me/923172868938?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition shadow-lg cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order on WhatsApp (03172868938)</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestQuote(sample);
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <Scissors className="w-4 h-4" />
                  <span>Request Custom Quote on This Style</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
