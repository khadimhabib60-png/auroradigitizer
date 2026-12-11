import React, { useState } from 'react';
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
  const [activeTab, setActiveTab] = useState<'digitizing' | 'patches' | 'vector' | 'separation'>(
    initialService === 'patches'
      ? 'patches'
      : initialService === 'vector'
      ? 'vector'
      : initialService === 'separation'
      ? 'separation'
      : 'digitizing'
  );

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
        <span className="text-xs uppercase font-bold tracking-widest text-amber-700">Commercial Art Department</span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-stone-900">
          Professional Digitizing, Custom Patches &amp; Vector Services
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
          Tested and optimized for multi-head commercial embroidery machines, custom patch production, and screen printing presses.
        </p>

        {/* Quick Contact Chips */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi The Aurora Custom Digitizers! I have a commercial project question.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300 text-xs font-bold hover:bg-emerald-100 transition cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-600" />
            <span>WhatsApp Desk: {WHATSAPP_NUM}</span>
          </a>
          <a
            href={INSTAGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-50 text-purple-800 border border-purple-300 text-xs font-bold hover:bg-purple-100 transition cursor-pointer"
          >
            <Instagram className="w-3.5 h-3.5 text-purple-600" />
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
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900">
                  Precision Stitch Sequences &amp; Fabric Calibration
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Poor digitizing leads to thread breaks, loose looping, bird-nesting, and needle breakage on high-speed Tajima, Barudan, Brother, and Melco machines. At The Aurora Custom Digitizers, our master digitizers calculate exact pull compensation, stitch angle intersections, and multi-tier underlay grids specifically for your target garment.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-1.5">
                    <h4 className="font-bold text-xs text-stone-900">Left Chest &amp; Polos</h4>
                    <p className="text-[11px] text-stone-500">
                      Dual tatami grid underlay prevents knit fabrics from sinking without making the chest badge cardboard-stiff.
                    </p>
                  </div>

                  <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-1.5">
                    <h4 className="font-bold text-xs text-stone-900">3D Puff Foam Caps</h4>
                    <p className="text-[11px] text-stone-500">
                      Center-out cap pathing with automated capping stitches at column ends to cut foam cleanly without show-through.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('custom-quote')}
                    className="px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer"
                  >
                    <Scissors className="w-4 h-4" />
                    <span>Request Digitizing Quote</span>
                  </button>

                  <a
                    href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi James! I need a digitizing quote for an embroidery file.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer"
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
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900">
                  Custom Patches &amp; Emblems Manufacturing
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  We engineer high-durability custom patches for tactical teams, corporate brands, motorcycle clubs, and apparel lines. Available with heavy merrowed borders, laser-cut satin edges, and multiple backing options.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-1.5">
                    <h4 className="font-bold text-xs text-stone-900">Merrowed Embroidered Patches</h4>
                    <p className="text-[11px] text-stone-500">
                      Classic overlocked outer border for standard geometric shapes (circles, shields, rectangles).
                    </p>
                  </div>

                  <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-xs space-y-1.5">
                    <h4 className="font-bold text-xs text-stone-900">Tactical Velcro &amp; 3D PVC</h4>
                    <p className="text-[11px] text-stone-500">
                      Mil-spec hook-and-loop Velcro backing for uniform duty vests, bags, and tactical jackets.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('custom-quote')}
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer"
                  >
                    <Bookmark className="w-4 h-4" />
                    <span>Get Custom Patch Quote</span>
                  </button>

                  <a
                    href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi James! I am looking for custom embroidered/PVC patches. Can you give me pricing?')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <Phone className="w-4 h-4 text-emerald-400" />
                    <span>WhatsApp Patch Desk</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 bg-stone-900 text-white p-6 rounded-3xl border border-stone-800 shadow-xl space-y-4">
                <h3 className="font-bold text-sm text-emerald-400">Patch Specifications &amp; Backings</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <span>Backing Types</span>
                    <span className="font-mono font-bold text-emerald-400">Iron-on / Velcro / Sew-on</span>
                  </div>
                  <div className="flex justify-between p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <span>Border Finishes</span>
                    <span className="font-mono font-bold text-emerald-400">Merrowed / Laser Cut</span>
                  </div>
                  <div className="flex justify-between p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <span>Materials</span>
                    <span className="font-mono font-bold text-emerald-400">Twill / Leather / 3D PVC</span>
                  </div>
                  <div className="flex justify-between p-2.5 bg-stone-950 rounded-xl border border-stone-800">
                    <span>Minimum Quantity</span>
                    <span className="font-mono font-bold text-amber-400">Digitizing File or Bulk Units</span>
                  </div>
                </div>
                <div className="text-[11px] text-stone-400">
                  Full artwork proof with stitch-out simulation and laser-cut outline provided before production.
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
                    onClick={() => onNavigate('custom-quote')}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer"
                  >
                    <Layers className="w-4 h-4" />
                    <span>Request Vector Redraw</span>
                  </button>

                  <a
                    href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi James! I have a graphic to convert to vector.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer"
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
                    onClick={() => onNavigate('custom-quote')}
                    className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer"
                  >
                    <Palette className="w-4 h-4" />
                    <span>Request Color Separation</span>
                  </button>

                  <a
                    href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi James! I need film color separations for screen printing.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer"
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
