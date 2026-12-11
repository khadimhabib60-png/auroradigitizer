import React from 'react';
import { DigitizingSample } from '../types';
import {
  Scissors,
  Layers,
  Sparkles,
  Eye,
  MessageCircle,
  Clock,
  ShieldCheck,
  Maximize2,
  Bookmark
} from 'lucide-react';
import { motion } from 'motion/react';

interface SampleCardProps {
  sample: DigitizingSample;
  onInspect: (sample: DigitizingSample) => void;
  onQuickQuote: (sample: DigitizingSample) => void;
}

export const SampleCard: React.FC<SampleCardProps> = ({
  sample,
  onInspect,
  onQuickQuote
}) => {
  const formatStitchCount = (num: number) => {
    if (num === 0) return 'Vector Art';
    return `${(num / 1000).toFixed(1)}k Stitches`;
  };

  const getCategoryStyle = (category: string) => {
    switch (category) {
      case 'patches':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      case '3d_puff':
        return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      case 'jacket_back':
        return 'bg-purple-500/15 text-purple-400 border-purple-500/30';
      case 'vector':
        return 'bg-blue-500/15 text-blue-400 border-blue-500/30';
      default:
        return 'bg-stone-800/80 text-stone-300 border-stone-700/60';
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hi The Aurora Custom Digitizers! I am interested in your design "${sample.title}" (${sample.stitchCount > 0 ? sample.stitchCount.toLocaleString() + ' stitches' : 'Vector Art'}, ${sample.dimensions}). Can I get a quote and turnaround time for a similar project?`
  );

  const isPatch = sample.category === 'patches' || sample.tags.some(t => t.toLowerCase().includes('patch'));

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="group w-full bg-stone-900/95 hover:bg-stone-900 rounded-2xl border border-stone-800 hover:border-amber-500/50 p-4 sm:p-5 flex flex-col justify-between shadow-lg hover:shadow-amber-500/10 transition-all duration-300 relative overflow-hidden"
    >
      {/* Top Meta Bar */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className={`text-[11px] font-semibold tracking-wide px-2.5 py-1 rounded-lg border ${getCategoryStyle(sample.category)}`}>
            {sample.categoryLabel || sample.category}
          </span>
          {isPatch && (
            <span className="text-[10px] bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 px-2 py-0.5 rounded-md font-medium flex items-center gap-1">
              <Bookmark className="w-2.5 h-2.5" />
              <span>Patch</span>
            </span>
          )}
        </div>
        <span className="text-[11px] font-mono font-bold text-amber-400 bg-stone-950 px-2.5 py-1 rounded-md border border-stone-800">
          {formatStitchCount(sample.stitchCount)}
        </span>
      </div>

      {/* Main Design Preview Image */}
      <div
        onClick={() => onInspect(sample)}
        className="relative w-full aspect-4/3 rounded-xl overflow-hidden bg-stone-950 border border-stone-800/80 cursor-pointer mb-4.5 group/img"
      >
        <img
          src={sample.imageUrl}
          alt={sample.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Hover Inspect Overlay */}
        <div className="absolute inset-0 bg-stone-950/50 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 text-white text-xs font-semibold backdrop-blur-[2px]">
          <span className="px-3 py-1.5 rounded-lg bg-stone-900/90 border border-stone-700 shadow-md flex items-center gap-1.5 text-amber-400">
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Click to Inspect</span>
          </span>
        </div>

        {/* Dimensions Tag */}
        <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-md bg-stone-950/85 backdrop-blur-xs border border-stone-800 text-[10px] text-stone-300 font-mono">
          {sample.dimensions}
        </div>
      </div>

      {/* Title and Clean Description */}
      <div className="space-y-1.5 mb-4 flex-1">
        <h3
          onClick={() => onInspect(sample)}
          className="text-base font-bold text-white group-hover:text-amber-400 transition-colors cursor-pointer line-clamp-1"
        >
          {sample.title}
        </h3>
        <p className="text-xs text-stone-400 line-clamp-2 leading-relaxed">
          {sample.description}
        </p>
      </div>

      {/* Simple Specs Pill Bar */}
      <div className="flex items-center justify-between text-xs py-2 px-3 rounded-xl bg-stone-950/70 border border-stone-800/80 mb-4 font-mono text-stone-300">
        <div className="flex items-center gap-1 text-stone-400">
          <span className="text-stone-200 font-semibold">{sample.colorStops}</span> Colors
        </div>
        <span className="text-stone-700">•</span>
        <div className="text-stone-400">
          Turnaround: <span className="text-amber-400 font-semibold">{sample.turnaroundTime.split(' ')[0]}</span>
        </div>
      </div>

      {/* Clean, High-Contrast Action Buttons */}
      <div className="grid grid-cols-2 gap-2.5 pt-1 border-t border-stone-800/80">
        <button
          type="button"
          onClick={() => onInspect(sample)}
          className="w-full py-2.5 px-3 rounded-xl bg-stone-800/90 hover:bg-stone-700 text-stone-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5 text-amber-400" />
          <span>View Specs</span>
        </button>

        <a
          href={`https://wa.me/923172868938?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-950/30 cursor-pointer"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </motion.div>
  );
};
