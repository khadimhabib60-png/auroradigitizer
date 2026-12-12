import React, { useState, useEffect } from 'react';
import {
  Scissors,
  Layers,
  Palette,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  FileText,
  Download,
  ShieldCheck,
  Bookmark,
  MessageCircle,
  Phone,
  Instagram
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ServicesPageProps {
  initialService?: string;
  onNavigate: (view: string, param?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ initialService = 'digitizing', onNavigate }) => {
  const resolveTab = (svc?: string): 'digitizing' | 'patches' | 'vector' | 'separation' =>
    svc === 'patches'
      ? 'patches'
      : svc === 'vector'
      ? 'vector'
      : svc === 'separation'
      ? 'separation'
      : 'digitizing';

  const [activeTab, setActiveTab] = useState<'digitizing' | 'patches' | 'vector' | 'separation'>(() =>
    resolveTab(initialService)
  );

  useEffect(() => {
    setActiveTab(resolveTab(initialService));
  }, [initialService]);

  const WHATSAPP_NUM = '03172868938';
  const WHATSAPP_LINK = 'https://wa.me/923172868938';
  const INSTAGRAM_LINK = 'https://www.instagram.com/james.theauroracd/';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 pb-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto space-y-3"
      >
        <div className="text-xs font-bold text-amber-700">
          10+ Years Experience · Embroidery Digitizing, Custom Patches &amp; Vector Art
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-stone-900 text-balance">
          Custom Patches, Embroidery Digitizing &amp; Vector Services
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
          Built on over a decade of commercial production experience for Tajima, Barudan, Brother, and Melco machines—delivering clean stitch files, custom patches, and crisp vector artwork with 4-hour rush and 24-hour standard turnaround.
        </p>

        {/* Quick Contact Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs font-semibold">
          <a
            href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi The Aurora Custom Digitizers! I have a commercial project question.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 hover:underline transition cursor-pointer whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>WhatsApp Desk: {WHATSAPP_NUM}</span>
          </a>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <a
            href={INSTAGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-stone-700 hover:text-stone-900 hover:underline transition cursor-pointer whitespace-nowrap"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>@james.theauroracd</span>
          </a>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex justify-center border-b border-stone-200 overflow-x-auto pb-1 scrollbar-none">
        <div className="flex gap-2 sm:gap-6 min-w-max">
          <button
            type="button"
            onClick={() => setActiveTab('digitizing')}
            className={`flex items-center gap-2 pb-3.5 px-3 text-xs sm:text-sm font-bold border-b-2 transition cursor-pointer ${
              activeTab === 'digitizing'
                ? 'border-amber-600 text-amber-700'
                : 'border-transparent text-stone-500 hover:text-stone-900'
            }`}
          >
            <Scissors className="w-4 h-4" />
            <span>Embroidery Digitizing</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('patches')}
            className={`flex items-center gap-2 pb-3.5 px-3 text-xs sm:text-sm font-bold border-b-2 transition cursor-pointer ${
              activeTab === 'patches'
                ? 'border-emerald-600 text-emerald-700'
                : 'border-transparent text-stone-500 hover:text-stone-900'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>Custom Patches &amp; Emblems</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('vector')}
            className={`flex items-center gap-2 pb-3.5 px-3 text-xs sm:text-sm font-bold border-b-2 transition cursor-pointer ${
              activeTab === 'vector'
                ? 'border-blue-600 text-blue-700'
                : 'border-transparent text-stone-500 hover:text-stone-900'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Vector Art Redraws</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('separation')}
            className={`flex items-center gap-2 pb-3.5 px-3 text-xs sm:text-sm font-bold border-b-2 transition cursor-pointer ${
              activeTab === 'separation'
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-stone-500 hover:text-stone-900'
            }`}
          >
            <Palette className="w-4 h-4" />
            <span>Screenprint Color Separation</span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* TAB 1: DIGITIZING */}
        {activeTab === 'digitizing' && (
          <motion.div
            key="digitizing"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 text-balance">
                  Hand-Digitized Embroidery Files with 10+ Years Experience
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Auto-digitizing software causes thread breaks, bird-nesting, and puckering. With 10+ years of manual digitizing experience on Tajima, Barudan, Brother, and Melco machines, we calibrate pull compensation, stitch angles, and underlay density for your exact garment fabric.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-1.5">
                    <h3 className="font-bold text-xs text-stone-900">Left Chest &amp; Corporate Polos</h3>
                    <p className="text-[11px] text-stone-500">
                      Balanced tatami and center-run underlay keeps knit polos and dri-fit shirts smooth without sinking or stiffness.
                    </p>
                  </div>

                  <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-1.5">
                    <h3 className="font-bold text-xs text-stone-900">3D Puff Caps &amp; Jacket Backs</h3>
                    <p className="text-[11px] text-stone-500">
                      Center-out cap pathing with clean 3mm foam capping and multi-layer shading balanced for structured hats, denim, and leather.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('custom-quote', 'digitizing')}
                    className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <Scissors className="w-4 h-4" />
                    <span>Request Digitizing Quote</span>
                  </button>

                  <a
                    href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi James! I need a digitizing quote for an embroidery file.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    <span>WhatsApp Quote ({WHATSAPP_NUM})</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 bg-stone-900 text-white p-6 rounded-3xl border border-stone-800 shadow-xl space-y-4">
                <h3 className="font-bold text-sm text-amber-400">Digitizing Technical Deliverables</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <span>Standard Left Chest / Cap (up to 10k sts)</span>
                    <span className="font-mono font-bold text-emerald-400">Production Ready</span>
                  </div>
                  <div className="flex justify-between p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <span>3D Puff Foam Cap (Specialty Capping)</span>
                    <span className="font-mono font-bold text-emerald-400">3mm Foam Capped</span>
                  </div>
                  <div className="flex justify-between p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <span>Jacket Back Large (up to 50k sts)</span>
                    <span className="font-mono font-bold text-emerald-400">Multi-Head Balanced</span>
                  </div>
                  <div className="flex justify-between p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <span>Turnaround Speed</span>
                    <span className="font-mono font-bold text-amber-400">4h Rush / 24h Standard</span>
                  </div>
                </div>
                <div className="text-[11px] text-stone-400">
                  Includes Tajima .DST, Brother .PES, Wilcom .EMB, and printable PDF worksheet.
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: CUSTOM PATCHES */}
        {activeTab === 'patches' && (
          <motion.div
            key="patches"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 text-balance">
                  Custom Patches for Uniforms, Brands, Hats &amp; Jackets
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Drawing on 10+ years of custom patch digitizing and production experience, we craft durable patches for businesses, sports teams, tactical units, motorcycle clubs, and streetwear labels. Every order includes a digital proof before production.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
                  {[
                    {
                      title: 'Embroidered Patches',
                      desc: 'Classic raised thread stitching on heavy twill with 50% to 100% stitch coverage.'
                    },
                    {
                      title: '3D PVC & Tactical Patches',
                      desc: 'Waterproof molded rubber relief built for outdoor gear, bags, and duty uniforms.'
                    },
                    {
                      title: 'Laser-Engraved Leather',
                      desc: 'Genuine and faux leather patches cleanly etched for caps, beanies, and denim.'
                    },
                    {
                      title: 'Chenille Varsity Patches',
                      desc: 'Plush looped wool texture on felt backing for letterman jackets and hoodies.'
                    },
                    {
                      title: 'Woven Patches',
                      desc: 'Tight high-resolution thread weave ideal for small lettering and fine crests.'
                    },
                    {
                      title: 'Sublimated Printed Patches',
                      desc: 'Photo-quality full-color prints and smooth gradients with stitched edges.'
                    }
                  ].map((item) => (
                    <div key={item.title} className="p-4 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-1.5">
                      <h3 className="font-bold text-xs text-stone-900">{item.title}</h3>
                      <p className="text-[11px] text-stone-500 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('custom-quote', 'digitizing')}
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <Bookmark className="w-4 h-4" />
                    <span>Request Custom Patch Quote</span>
                  </button>

                  <a
                    href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi James! I am looking for custom embroidered/PVC/leather patches. Can you give me pricing?')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-emerald-400" />
                    <span>WhatsApp Patch Desk</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 bg-stone-900 text-white p-6 rounded-3xl border border-stone-800 shadow-xl space-y-4">
                <h3 className="font-bold text-sm text-emerald-400">Custom Patch Backings &amp; Border Finishes</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between gap-3 p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <span className="text-stone-300">Backing Options</span>
                    <span className="font-mono font-bold text-emerald-400 text-right">Iron-On · Velcro · Sew-On · Adhesive</span>
                  </div>
                  <div className="flex justify-between gap-3 p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <span className="text-stone-300">Border Styles</span>
                    <span className="font-mono font-bold text-emerald-400 text-right">Merrowed · Laser-Cut Satin</span>
                  </div>
                  <div className="flex justify-between gap-3 p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <span className="text-stone-300">Materials</span>
                    <span className="font-mono font-bold text-emerald-400 text-right">Twill · PVC · Leather · Chenille</span>
                  </div>
                  <div className="flex justify-between gap-3 p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <span className="text-stone-300">Order Options</span>
                    <span className="font-mono font-bold text-amber-400 text-right">Digitizing File or Physical Patches</span>
                  </div>
                </div>
                <div className="text-[11px] text-stone-400 leading-relaxed">
                  Every custom patch order includes artwork cleanup, size matching, backing recommendation, and a digital stitch proof for approval.
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 3: VECTOR ART */}
        {activeTab === 'vector' && (
          <motion.div
            key="vector"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900">
                  Vector Art Conversion &amp; Redraws
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Got a client who provided a blurry 200px smartphone screenshot or vintage faded business card? Our illustrators manually redraw and vectorize every curve with optimal anchor points, closed paths, and Pantone color separation.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-1.5">
                    <h4 className="font-bold text-xs text-stone-900">Vinyl Cut &amp; Decal Ready</h4>
                    <p className="text-[11px] text-stone-500">
                      Smooth curves with minimized anchor nodes to prevent plotter cutter stutter and blade wear.
                    </p>
                  </div>

                  <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-1.5">
                    <h4 className="font-bold text-xs text-stone-900">Screenprint Layered</h4>
                    <p className="text-[11px] text-stone-500">
                      Organized into clean, labelled spot color layers ready for direct film output.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('custom-quote', 'vector')}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <Layers className="w-4 h-4" />
                    <span>Request Vector Redraw</span>
                  </button>

                  <a
                    href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi James! I have a graphic to convert to vector.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-blue-400" />
                    <span>WhatsApp Art Desk</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 bg-stone-900 text-white p-6 rounded-3xl border border-stone-800 shadow-xl space-y-4">
                <h3 className="font-bold text-sm text-blue-400">Vector Specifications</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <span>Simple Logo / Clean Typography</span>
                    <span className="font-mono font-bold text-emerald-400">Hand-Traced Bezier</span>
                  </div>
                  <div className="flex justify-between p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <span>Mascot &amp; Crest Redraws</span>
                    <span className="font-mono font-bold text-emerald-400">Layered Spot Colors</span>
                  </div>
                  <div className="flex justify-between p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <span>Complex Illustrated Art</span>
                    <span className="font-mono font-bold text-emerald-400">Pantone PMS Matched</span>
                  </div>
                </div>
                <div className="text-[11px] text-stone-400">
                  Delivered in vector .AI (Illustrator CC), .EPS, .SVG, and high-res transparent .PNG.
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 4: COLOR SEPARATION */}
        {activeTab === 'separation' && (
          <motion.div
            key="separation"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900">
                  Screen Printing Color Separations
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Achieve photo-realistic prints on dark and light garments with mathematically calculated halftone dot angles, underbase choking, and Pantone spot-color matching.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3.5 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-1">
                    <h4 className="font-bold text-xs text-stone-900">Spot Color</h4>
                    <p className="text-[11px] text-stone-500">
                      Clean vector spot films with 0.5pt underbase choke.
                    </p>
                  </div>
                  <div className="p-3.5 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-1">
                    <h4 className="font-bold text-xs text-stone-900">Simulated Process</h4>
                    <p className="text-[11px] text-stone-500">
                      6 to 9 color photographic prints for dark shirts.
                    </p>
                  </div>
                  <div className="p-3.5 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-1">
                    <h4 className="font-bold text-xs text-stone-900">CMYK 4-Color</h4>
                    <p className="text-[11px] text-stone-500">
                      Halftone rosette elimination with calibrated angles.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('custom-quote', 'color_separation')}
                    className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <Palette className="w-4 h-4" />
                    <span>Request Color Separation</span>
                  </button>

                  <a
                    href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi James! I need film color separations for screen printing.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-purple-400" />
                    <span>WhatsApp Film Desk</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 bg-stone-900 text-white p-6 rounded-3xl border border-stone-800 shadow-xl space-y-4">
                <h3 className="font-bold text-sm text-purple-400">Separation Specifications</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <span>Spot Color (Up to 6 screens)</span>
                    <span className="font-mono font-bold text-emerald-400">Choked Underbase</span>
                  </div>
                  <div className="flex justify-between p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <span>Simulated Process Photorealistic</span>
                    <span className="font-mono font-bold text-emerald-400">Halftone Calibrated</span>
                  </div>
                </div>
                <div className="text-[11px] text-stone-400">
                  Delivered with rip-ready PDF films, halftone angle specs, and registration targets.
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
