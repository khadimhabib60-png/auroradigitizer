import React, { useState, useEffect, useMemo } from 'react';
import { Product, Testimonial, DigitizingSample } from '../types';
import { AURORA_SAMPLES } from '../data/samples';
import { api } from '../services/api';
import { useNotification } from '../context/NotificationContext';
import auroraOfficialLogo from '../assets/images/aurora_official_logo_1788105647747.jpg';
import tiger3dPuffImg from '../assets/images/tiger_3d_puff_1788701927182.jpg';
import eagleJacketImg from '../assets/images/eagle_jacket_back_1788701947496.jpg';
import tacticalK9PatchImg from '../assets/images/tactical_k9_patch_1788701969808.jpg';
import vintageCrestGoldImg from '../assets/images/vintage_crest_gold_1788701988908.jpg';
import varsityJacketPatchImg from '../assets/images/varsity_jacket_patch_1788702014925.jpg';
import cap3dEmbroideryImg from '../assets/images/cap_3d_embroidery_1788702032288.jpg';
import customPatchesStackImg from '../assets/images/custom_patches_stack_1788702051334.jpg';
import vectorArtScreenprintImg from '../assets/images/vector_art_screenprint_1788702066661.jpg';
import leftChestPoloImg from '../assets/images/left_chest_polo_1788702092528.jpg';
import hoodieApparelImg from '../assets/images/hoodie_apparel_1788702112605.jpg';
import { SampleCard } from '../components/SampleCard';
import { SampleDetailModal } from '../components/SampleDetailModal';
import {
  Scissors,
  Layers,
  Palette,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Star,
  Zap,
  ShoppingBag,
  Eye,
  Sliders,
  ChevronRight,
  Search,
  MessageCircle,
  Mail,
  Filter,
  Flame,
  Bookmark,
  Instagram,
  Phone
} from 'lucide-react';
import { motion } from 'motion/react';

interface HomePageProps {
  onNavigate: (view: string, param?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { showToast } = useNotification();
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  // Samples Gallery State
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [inspectingSample, setInspectingSample] = useState<DigitizingSample | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [heroDesignIdx, setHeroDesignIdx] = useState(0);

  const heroShowcaseDesigns = [
    {
      title: '3D Puff Snapback Cap Embroidery',
      category: '3D Puff Cap',
      badge: '3D High Relief',
      badgeColor: 'text-amber-300',
      stitches: '18,500 Stitches',
      dims: '4.5" × 2.2"',
      colors: 5,
      turnaround: '4h',
      image: cap3dEmbroideryImg,
      desc: 'High-relief 3mm EVA foam embroidery with dual-angle satin stitching, capped underlay, and zero foam bleed on structured snapbacks.',
      sampleId: 'aurora-sample-cap-3d'
    },
    {
      title: 'Custom Merrowed Patches Stack',
      category: 'Custom Patches',
      badge: 'Merrowed Border',
      badgeColor: 'text-emerald-300',
      stitches: '24,200 Stitches',
      dims: '3.5" × 3.5"',
      colors: 5,
      turnaround: '4h',
      image: customPatchesStackImg,
      desc: '100% full stitch coverage with clean laser-cut outlines, Velcro hook-and-loop or iron-on backings, and thick merrowed borders.',
      sampleId: 'aurora-sample-3'
    },
    {
      title: 'Vintage American Eagle (Jacket Back)',
      category: 'Jacket Back',
      badge: 'Masterclass Back',
      badgeColor: 'text-stone-300',
      stitches: '78,500 Stitches',
      dims: '11.5" × 13.0"',
      colors: 12,
      turnaround: '24h',
      image: eagleJacketImg,
      desc: '12 blended thread stops, variegated multi-directional tatami feather fills, and dense stitch structure balanced for denim and leather.',
      sampleId: 'aurora-sample-2'
    },
    {
      title: 'Apex Tactical K9 Division Patch',
      category: 'Tactical Morale',
      badge: 'Mil-Spec Patch',
      badgeColor: 'text-emerald-300',
      stitches: '22,800 Stitches',
      dims: '3.5" × 3.5"',
      colors: 5,
      turnaround: '4h',
      image: tacticalK9PatchImg,
      desc: 'Tactical matte finish thread with reinforced laser-cut edges, heavy merrowed border, and mil-spec hook-and-loop Velcro.',
      sampleId: 'aurora-sample-3'
    },
    {
      title: 'Royal Crest Gold Metallic Emblem',
      category: 'Gold Metallic',
      badge: 'Luxury Crest',
      badgeColor: 'text-amber-300',
      stitches: '19,400 Stitches',
      dims: '3.8" × 4.2"',
      colors: 5,
      turnaround: '24h',
      image: vintageCrestGoldImg,
      desc: 'FS #40 metallic thread calibrated to eliminate looping and breakage, with crisp filigree relief for blazers and velvet.',
      sampleId: 'aurora-sample-4'
    },
    {
      title: 'Varsity Athletics Tackle Twill Appliqué',
      category: 'Tackle Twill',
      badge: 'Varsity Cut',
      badgeColor: 'text-sky-300',
      stitches: '14,200 Stitches',
      dims: '10.5" × 4.8"',
      colors: 3,
      turnaround: '4h',
      image: varsityJacketPatchImg,
      desc: 'Split-front tackle twill appliqué with automatic fabric placement stop codes, laser cutter vector lines, and triple zig-zag satin edges.',
      sampleId: 'aurora-sample-9'
    },
    {
      title: 'Cyberpunk Neon Tiger (3D Puff Hat)',
      category: '3D Neon Tiger',
      badge: '3D High Relief',
      badgeColor: 'text-amber-300',
      stitches: '16,420 Stitches',
      dims: '4.8" × 2.4"',
      colors: 4,
      turnaround: '4h',
      image: tiger3dPuffImg,
      desc: 'High-relief 3mm EVA foam embroidery with dual-angle satin stitching and anti-bleed capping underlay for structured snapbacks.',
      sampleId: 'aurora-sample-1'
    },
    {
      title: 'Left Chest Sport & Corporate Polo',
      category: 'Left Chest Polo',
      badge: 'Anti-Pucker',
      badgeColor: 'text-cyan-300',
      stitches: '8,900 Stitches',
      dims: '3.6" × 1.8"',
      colors: 5,
      turnaround: '4h',
      image: leftChestPoloImg,
      desc: 'Anti-puckering lattice underlay calibrated for thin, stretchy dri-fit moisture wicking athletic polos and corporate pique cotton.',
      sampleId: 'aurora-sample-7'
    },
    {
      title: 'Heavyweight Streetwear French Terry Hoodie',
      category: 'French Terry Hoodie',
      badge: 'Streetwear Apparel',
      badgeColor: 'text-stone-300',
      stitches: '31,500 Stitches',
      dims: '9.5" × 8.0"',
      colors: 5,
      turnaround: '4h',
      image: hoodieApparelImg,
      desc: 'High-density chest and back embroidery calibrated for heavy 460 GSM cotton fleece with water-soluble topping and dual-layer cutaway.',
      sampleId: 'aurora-sample-12'
    },
    {
      title: 'Vector Art & Screenprint Color Separation',
      category: 'Vector Redraw',
      badge: 'Vector & Film',
      badgeColor: 'text-sky-300',
      stitches: 'Vector / Halftones',
      dims: 'Infinite Scalability',
      colors: 5,
      turnaround: '4h',
      image: vectorArtScreenprintImg,
      desc: 'Hand-traced closed Bezier curves with separated spot colors and simulated process halftone angles for automatic screen printing presses.',
      sampleId: 'aurora-sample-5'
    }
  ];

  // Estimator state
  const [estWidth, setEstWidth] = useState(3.5);
  const [estHeight, setEstHeight] = useState(2.5);
  const [estColors, setEstColors] = useState<number>(5);
  const [estComplexity, setEstComplexity] = useState<'flat_simple' | 'flat_detailed' | 'puff_3d' | 'patches'>('puff_3d');
  const [estTurnaround, setEstTurnaround] = useState<'standard' | 'express' | 'rush'>('rush');

  const WHATSAPP_NUM = '03172868938';
  const WHATSAPP_LINK = 'https://wa.me/923172868938';
  const INSTAGRAM_LINK = 'https://www.instagram.com/james.theauroracd/';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prods, tests] = await Promise.all([
          api.getProducts({ featured: true }),
          api.getTestimonials()
        ]);
        setFeaturedProducts(prods);
        setTestimonials(tests);
      } catch (err) {
        console.error('Error fetching homepage data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Filter samples
  const filteredSamples = useMemo(() => {
    return AURORA_SAMPLES.filter((sample) => {
      const matchCategory =
        activeCategory === 'all' || sample.category === activeCategory;
      const matchSearch =
        !searchQuery ||
        sample.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sample.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sample.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sample.formats.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleInspect = (sample: DigitizingSample) => {
    setInspectingSample(sample);
    setIsDetailModalOpen(true);
  };

  const handleQuickQuote = (sample: DigitizingSample) => {
    onNavigate('custom-quote');
  };

  // Calculate live estimate
  const area = estWidth * estHeight;
  let baseStitches = area * 1200;
  if (estComplexity === 'flat_simple') baseStitches *= 0.7;
  if (estComplexity === 'puff_3d') baseStitches *= 1.45;
  if (estComplexity === 'patches') baseStitches *= 1.25;
  const estimatedStitches = Math.round(Math.max(4000, baseStitches));

  let estimatedPrice = 25.00;
  if (estimatedStitches > 10000) {
    estimatedPrice += Math.round((estimatedStitches - 10000) / 1000) * 2.50;
  }
  if (estComplexity === 'puff_3d') estimatedPrice += 10.00;
  if (estComplexity === 'patches') estimatedPrice += 8.00;
  if (estTurnaround === 'express') estimatedPrice += 10.00;
  if (estTurnaround === 'rush') estimatedPrice += 20.00;

  const handleStartQuoteWithEstimate = () => {
    onNavigate('custom-quote');
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-20 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative bg-stone-950 text-white pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-stone-800">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(#f59e0b 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Copy */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="flex items-center gap-3 text-xs font-semibold text-amber-300">
                <div className="w-6 h-6 rounded-full overflow-hidden border border-amber-400/70 shrink-0">
                  <img
                    src={auroraOfficialLogo}
                    alt="The Aurora Custom Digitizers Crest"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span>The Aurora Custom Digitizers</span>
                <span aria-hidden="true" className="text-stone-600">·</span>
                <span className="text-stone-300">10+ Years Experience</span>
                <span aria-hidden="true" className="text-stone-600">·</span>
                <span className="text-emerald-300">100% Machine-Tested</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-white text-balance">
                Custom <span className="text-amber-400">Embroidery Digitizing</span>, Custom Patches &amp; Vector Art.
              </h1>

              <p className="text-stone-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
                Backed by 10+ years of hands-on embroidery and patch craftsmanship, we convert logos into clean DST and PES stitch files, craft embroidered, PVC, leather, and chenille patches, and deliver print-ready vector art with zero thread breaks.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('custom-quote')}
                  className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-sm shadow-lg transition flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Scissors className="w-4 h-4" />
                  <span>Request Custom Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi The Aurora Custom Digitizers! I would like to get a digitizing or custom patch quote.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg transition flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4" />
                  <span>WhatsApp: {WHATSAPP_NUM}</span>
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('services', 'patches')}
                  className="px-4 py-3.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 font-semibold text-sm transition flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Bookmark className="w-4 h-4 text-amber-400" />
                  <span>Custom Patches</span>
                </button>
              </div>

              {/* Trust micro-stats */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-stone-800 text-left">
                <div>
                  <div className="font-display text-2xl font-black text-amber-400 font-mono tabular-nums">10+ Years</div>
                  <div className="text-xs text-stone-400 mt-0.5">Digitizing &amp; Patch Craft</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-black text-white font-mono tabular-nums">4h / 24h</div>
                  <div className="text-xs text-stone-400 mt-0.5">Rush &amp; Standard Delivery</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-black text-emerald-400 font-mono tabular-nums">100%</div>
                  <div className="text-xs text-stone-400 mt-0.5">Test-Sewn Guarantee</div>
                </div>
              </div>
            </motion.div>

            {/* Right Hero Visual Card with Real Design Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: 0.08 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="w-full max-w-md bg-stone-900 rounded-3xl border border-stone-800 p-5 sm:p-6 shadow-2xl space-y-5 relative overflow-hidden group">
                {/* Quick Design Switcher Tabs */}
                <div className="flex items-center gap-1.5 p-1 bg-stone-950/80 rounded-xl border border-stone-800 overflow-x-auto scrollbar-none">
                  {heroShowcaseDesigns.map((des, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setHeroDesignIdx(idx)}
                      className={`flex-1 py-1.5 px-2.5 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                        heroDesignIdx === idx
                          ? 'bg-amber-500 text-stone-950 shadow-sm'
                          : 'text-stone-400 hover:text-white hover:bg-stone-800/60'
                      }`}
                    >
                      {des.category}
                    </button>
                  ))}
                </div>

                {/* Selected Design Preview */}
                <div
                  onClick={() => {
                    const sample = AURORA_SAMPLES.find(s => s.id === heroShowcaseDesigns[heroDesignIdx].sampleId);
                    if (sample) handleInspect(sample);
                  }}
                  className="relative aspect-4/3 sm:aspect-square w-full rounded-2xl overflow-hidden bg-stone-950 border border-stone-800/90 cursor-pointer group/img"
                >
                  <img
                    src={heroShowcaseDesigns[heroDesignIdx].image}
                    alt={heroShowcaseDesigns[heroDesignIdx].title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover rounded-xl group-hover/img:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-3 left-3 bg-stone-950/90 backdrop-blur-xs border border-stone-800 px-2.5 py-1 rounded-lg text-[11px] font-mono text-amber-400">
                    {heroShowcaseDesigns[heroDesignIdx].dims}
                  </div>
                  <div className="absolute top-3 right-3 bg-stone-950/90 backdrop-blur-xs border border-stone-800 px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold text-stone-300">
                    {heroShowcaseDesigns[heroDesignIdx].stitches}
                  </div>
                </div>

                {/* Information and Action Links */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className={`font-bold ${heroShowcaseDesigns[heroDesignIdx].badgeColor}`}>
                      {heroShowcaseDesigns[heroDesignIdx].badge}
                    </span>
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> Pre-Tested Sewout
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-lg text-white">
                    {heroShowcaseDesigns[heroDesignIdx].title}
                  </h2>
                  <p className="text-xs text-stone-400 leading-relaxed">
                    {heroShowcaseDesigns[heroDesignIdx].desc}
                  </p>

                  {/* Colors & Turnaround */}
                  <div className="flex items-center justify-between text-xs py-2 px-3 rounded-xl bg-stone-950 border border-stone-800 font-mono">
                    <div className="text-stone-300">
                      <span className="text-white font-bold tabular-nums">{heroShowcaseDesigns[heroDesignIdx].colors}</span> Colors
                    </div>
                    <span aria-hidden="true" className="text-stone-700">·</span>
                    <div className="text-stone-300">
                      Turnaround: <span className="text-amber-400 font-bold">{heroShowcaseDesigns[heroDesignIdx].turnaround}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-stone-800">
                    <button
                      type="button"
                      onClick={() => {
                        const sample = AURORA_SAMPLES.find(s => s.id === heroShowcaseDesigns[heroDesignIdx].sampleId);
                        if (sample) handleInspect(sample);
                      }}
                      className="py-2.5 px-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5 text-amber-400" />
                      <span>Inspect Specs</span>
                    </button>

                    <a
                      href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Hi James! I am looking at your design "${heroShowcaseDesigns[heroDesignIdx].title}" on your website. Can I get a quote for a similar custom job?`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp Quote</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. DESIGNED SAMPLES GALLERY */}
      <section id="samples-gallery-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-24">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-bold text-amber-700 flex items-center gap-2">
              <span>Production Stitch Portfolio</span>
              <span aria-hidden="true">·</span>
              <span>25 Tested Designs</span>
              <span aria-hidden="true">·</span>
              <span>10+ Years Craft</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-stone-900 tracking-tight text-balance">
              Embroidery Digitizing &amp; Custom Patch Samples
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Review real stitch counts, color sequences, and patch finishes tested across commercial Tajima and Barudan machines. Click any sample to inspect specs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi James! I am browsing your digitized samples and would like a quote.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 transition shadow-xs cursor-pointer whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp ({WHATSAPP_NUM})</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate('custom-quote')}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-1.5 transition shadow-xs cursor-pointer whitespace-nowrap"
            >
              <Scissors className="w-3.5 h-3.5" />
              <span>Request Custom Quote</span>
            </button>
          </div>
        </div>

        {/* Filters & Search Toolbar */}
        <div className="bg-stone-900 text-white rounded-2xl p-4 sm:p-5 border border-stone-800 space-y-4 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
              {[
                { id: 'all', label: 'All Designs (25)' },
                { id: 'patches', label: 'Custom Patches' },
                { id: '3d_puff', label: '3D Puff Caps' },
                { id: 'left_chest', label: 'Left Chest & Polos' },
                { id: 'jacket_back', label: 'Jacket Backs' },
                { id: 'vector', label: 'Vector Redraws' },
                { id: 'color_separation', label: 'Color Separation' }
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-amber-500 text-stone-950 shadow-xs'
                      : 'bg-stone-800 text-stone-300 hover:text-white hover:bg-stone-700'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative min-w-[240px]">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stitch count, style, techniques..."
                className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder:text-stone-500 focus:outline-hidden focus:border-amber-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-white text-xs cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Samples Grid */}
        {filteredSamples.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSamples.map((sample) => (
              <SampleCard
                key={sample.id}
                sample={sample}
                onInspect={handleInspect}
                onQuickQuote={handleQuickQuote}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-stone-100 rounded-2xl border border-stone-200 space-y-3">
            <Sparkles className="w-10 h-10 text-stone-400 mx-auto" />
            <h3 className="text-base font-bold text-stone-900">No matching samples found</h3>
            <p className="text-xs text-stone-500">
              Try adjusting your category filter or search keywords.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-stone-900 text-amber-400 font-bold text-xs hover:bg-stone-800 transition cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* 3. CORE DIGITIZING, PATCH & VECTOR SERVICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="text-xs font-bold text-amber-700">
            10+ Years Production Experience · Contract Digitizing &amp; Custom Patches
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-stone-900 text-balance">
            Custom Patches, Digitizing &amp; Vector Art Made Simple
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Every stitch file and custom patch is hand-crafted for commercial multi-head machines—giving embroidery shops, clothing brands, and teams clean runs with minimal trims and zero puckering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Service 1: Custom Patches */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition">
                <Bookmark className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-stone-900">
                Custom Patches
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Embroidered, 3D PVC, laser-engraved leather, chenille varsity, woven, and sublimated patches for uniforms, hats, and jackets.
              </p>
              <ul className="space-y-1.5 text-xs text-stone-700 pt-2 border-t border-stone-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Iron-on, Velcro, sew-on &amp; adhesive backings</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Merrowed or laser-cut border finishes</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Digital sewout proof before production</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 space-y-2">
              <button
                type="button"
                onClick={() => onNavigate('services', 'patches')}
                className="w-full py-2.5 rounded-xl bg-stone-100 hover:bg-emerald-600 hover:text-white text-stone-800 font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>Explore Custom Patches</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Service 2: Digitizing */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition">
                <Scissors className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-stone-900">
                Embroidery Digitizing
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Hand-digitized left chest, 3D puff caps, jacket backs, and appliqué files engineered for fast, smooth machine runs.
              </p>
              <ul className="space-y-1.5 text-xs text-stone-700 pt-2 border-t border-stone-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>Tajima (.DST), Brother (.PES), Melco (.EXP)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>Underlay &amp; pull compensation tuned per fabric</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>4-hour rush and 24-hour standard delivery</span>
                </li>
              </ul>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => onNavigate('services', 'digitizing')}
                className="w-full py-2.5 rounded-xl bg-stone-100 hover:bg-amber-500 hover:text-stone-950 text-stone-800 font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>Explore Digitizing</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Service 3: Vector Art */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-stone-900">
                Vector Art Conversion
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Convert blurry JPGs, screenshots, or sketches into clean, scalable vector files ready for printing, DTF, and vinyl cutting.
              </p>
              <ul className="space-y-1.5 text-xs text-stone-700 pt-2 border-t border-stone-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Adobe Illustrator (.AI), .EPS, .SVG, .PDF</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Hand-traced Bezier curves with clean nodes</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Pantone Solid Coated spot color matching</span>
                </li>
              </ul>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => onNavigate('services', 'vector')}
                className="w-full py-2.5 rounded-xl bg-stone-100 hover:bg-blue-600 hover:text-white text-stone-800 font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>Explore Vector Redraws</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Service 4: Color Separation */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition">
                <Palette className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-stone-900">
                Color Separation
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Spot color, simulated process, and CMYK index separations for automatic and manual screen printing presses.
              </p>
              <ul className="space-y-1.5 text-xs text-stone-700 pt-2 border-t border-stone-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                  <span>Pantone Solid Coated ink matching</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                  <span>Underbase chokes &amp; registration targets</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                  <span>Press-ready film files with halftone angles</span>
                </li>
              </ul>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => onNavigate('services', 'separation')}
                className="w-full py-2.5 rounded-xl bg-stone-100 hover:bg-purple-600 hover:text-white text-stone-800 font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>Explore Color Separation</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE DIGITIZING TECHNICAL PLANNER & DENSITY CALCULATOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-900 text-white rounded-3xl p-6 sm:p-10 border border-stone-800 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                  <Sliders className="w-4 h-4" />
                  <span>Interactive Technical Planner</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  Calculate Stitch Count &amp; Machine Density
                </h3>
                <p className="text-xs sm:text-sm text-stone-300">
                  Slide dimensions to estimate stitch density, needle sizing, and format deliverables before submitting your artwork.
                </p>
              </div>

              {/* Slider Controls */}
              <div className="space-y-4 bg-stone-950 p-5 rounded-2xl border border-stone-800">
                {/* Width & Height */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs text-stone-300 mb-1">
                      <span>Artwork Width:</span>
                      <strong className="font-mono text-amber-400">{estWidth} in</strong>
                    </div>
                    <input
                      type="range"
                      min="1.0"
                      max="12.0"
                      step="0.25"
                      value={estWidth}
                      onChange={(e) => setEstWidth(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-stone-300 mb-1">
                      <span>Artwork Height:</span>
                      <strong className="font-mono text-amber-400">{estHeight} in</strong>
                    </div>
                    <input
                      type="range"
                      min="1.0"
                      max="12.0"
                      step="0.25"
                      value={estHeight}
                      onChange={(e) => setEstHeight(parseFloat(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Complexity Presets */}
                <div>
                  <div className="text-xs text-stone-300 mb-2 font-medium">Stitch Complexity Style:</div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <button
                      type="button"
                      onClick={() => setEstComplexity('flat_simple')}
                      className={`p-2 rounded-xl text-xs font-semibold text-center border transition cursor-pointer ${
                        estComplexity === 'flat_simple'
                          ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                          : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-white'
                      }`}
                    >
                      Simple Flat
                    </button>
                    <button
                      type="button"
                      onClick={() => setEstComplexity('flat_detailed')}
                      className={`p-2 rounded-xl text-xs font-semibold text-center border transition cursor-pointer ${
                        estComplexity === 'flat_detailed'
                          ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                          : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-white'
                      }`}
                    >
                      Detailed Flat
                    </button>
                    <button
                      type="button"
                      onClick={() => setEstComplexity('puff_3d')}
                      className={`p-2 rounded-xl text-xs font-semibold text-center border transition cursor-pointer ${
                        estComplexity === 'puff_3d'
                          ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                          : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-white'
                      }`}
                    >
                      3D Puff Foam
                    </button>
                    <button
                      type="button"
                      onClick={() => setEstComplexity('patches')}
                      className={`p-2 rounded-xl text-xs font-semibold text-center border transition cursor-pointer ${
                        estComplexity === 'patches'
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                          : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-white'
                      }`}
                    >
                      Custom Patch
                    </button>
                  </div>
                </div>

                {/* Thread Colors Selection */}
                <div>
                  <div className="flex justify-between text-xs text-stone-300 mb-2 font-medium">
                    <span>Thread Colors:</span>
                    <span className="font-mono text-amber-400 font-bold">{estColors} Colors</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setEstColors(5)}
                      className={`p-2 rounded-xl text-xs font-semibold text-center border transition cursor-pointer ${
                        estColors === 5
                          ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                          : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-white'
                      }`}
                    >
                      5 Colors (Standard Included)
                    </button>
                    <button
                      type="button"
                      onClick={() => setEstColors(8)}
                      className={`p-2 rounded-xl text-xs font-semibold text-center border transition cursor-pointer ${
                        estColors > 5
                          ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                          : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-white'
                      }`}
                    >
                      6-12 Colors (Multi-Thread)
                    </button>
                  </div>
                </div>

                {/* Turnaround speed */}
                <div>
                  <div className="text-xs text-stone-300 mb-2 font-medium">Turnaround Timeline:</div>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setEstTurnaround('standard')}
                      className={`p-2 rounded-xl text-xs font-semibold text-center border transition cursor-pointer ${
                        estTurnaround === 'standard'
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                          : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-white'
                      }`}
                    >
                      Standard (24h)
                    </button>
                    <button
                      type="button"
                      onClick={() => setEstTurnaround('express')}
                      className={`p-2 rounded-xl text-xs font-semibold text-center border transition cursor-pointer ${
                        estTurnaround === 'express'
                          ? 'bg-blue-500/20 border-blue-500 text-blue-300'
                          : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-white'
                      }`}
                    >
                      Express (12h)
                    </button>
                    <button
                      type="button"
                      onClick={() => setEstTurnaround('rush')}
                      className={`p-2 rounded-xl text-xs font-semibold text-center border transition cursor-pointer ${
                        estTurnaround === 'rush'
                          ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                          : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-white'
                      }`}
                    >
                      Rush (4h)
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Estimation Result Summary Card */}
            <div className="lg:col-span-5 bg-stone-950 p-6 rounded-2xl border border-stone-800 text-center space-y-5">
              <div className="text-xs uppercase font-bold text-stone-400 tracking-wider">
                Stitch Density &amp; Format Specifications
              </div>

              <div className="font-display font-black text-4xl sm:text-5xl text-amber-400 font-mono">
                ~{estimatedStitches.toLocaleString()} <span className="text-lg text-stone-400 font-normal">sts</span>
              </div>

              <div className="bg-stone-900 p-3.5 rounded-xl border border-stone-800 text-xs space-y-2 text-stone-300 text-left">
                <div className="flex justify-between">
                  <span className="text-stone-400">Design Area:</span>
                  <span className="font-mono text-white">{(estWidth * estHeight).toFixed(1)} sq in ({estWidth}" × {estHeight}")</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Thread Colors:</span>
                  <span className="font-mono text-white">{estColors} Colors</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Turnaround:</span>
                  <span className="font-mono text-amber-400 font-bold capitalize">{estTurnaround === 'rush' ? '4h (Rush Available)' : estTurnaround === 'express' ? '12h (Express)' : '24h (Standard)'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Recommended Needle:</span>
                  <span className="font-mono text-white">Organ 75/11 Sharp / SAN 1</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Estimated Run Time:</span>
                  <span className="font-mono text-white">~{Math.ceil(estimatedStitches / 850)} mins (at 850 SPM)</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-stone-800">
                  <span className="text-stone-400">Deliverable Formats:</span>
                  <span className="text-amber-400 font-semibold">Tajima DST + Brother PES + Wilcom EMB</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartQuoteWithEstimate}
                className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Upload Artwork for Free Review</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[11px] text-stone-500">
                Free minor edits, test sew worksheets &amp; density calibration included.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FEATURED APPAREL & PATCHES STOREFRONT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-amber-700">Contract Ready Blanks</span>
            <h2 className="font-display text-3xl font-extrabold text-stone-900">
              Featured Apparel &amp; Patches
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="inline-flex items-center gap-1 text-sm font-bold text-amber-700 hover:text-amber-800 cursor-pointer"
          >
            <span>View All Catalog Items</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((prod) => (
            <motion.div
              key={prod.id}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col group"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-stone-100">
                <img
                  src={prod.images[0]}
                  alt={prod.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                {prod.tags && prod.tags[0] && (
                  <span className="absolute top-3 left-3 bg-stone-900/90 text-amber-400 backdrop-blur-xs text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                    {prod.tags[0]}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate('product-detail', prod.id)}
                  className="absolute top-3 right-3 p-2 bg-white/90 rounded-full text-stone-700 hover:text-stone-900 shadow-xs hover:bg-white transition cursor-pointer"
                  title="Quick view"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                    <span className="uppercase font-semibold tracking-wider">{prod.category}</span>
                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{prod.rating || 5.0}</span>
                    </div>
                  </div>
                  <h3
                    onClick={() => onNavigate('product-detail', prod.id)}
                    className="font-display font-bold text-base text-stone-900 hover:text-amber-700 transition cursor-pointer line-clamp-1"
                  >
                    {prod.title}
                  </h3>
                  <p className="text-xs text-stone-500 line-clamp-2 mt-1">
                    {prod.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-stone-400 block uppercase font-medium">Quality Grade</span>
                    <span className="font-display font-bold text-xs text-stone-900">
                      Commercial Spec
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('product-detail', prod.id)}
                    className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-amber-600 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <Scissors className="w-3.5 h-3.5 text-amber-400" />
                    <span>View Specs</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. VERIFIED CUSTOMER TESTIMONIALS */}
      <section className="bg-stone-100 py-16 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-amber-700">10+ Years Serving 1,200+ Embroidery Shops &amp; Brands</span>
            <h2 className="font-display text-3xl font-extrabold text-stone-900 text-balance">
              Trusted by Contract Embroiderers &amp; Apparel Brands
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((test) => (
              <div
                key={test.id}
                className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs text-stone-700 leading-relaxed italic">
                    "{test.comment}"
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-stone-900">{test.name}</div>
                    <div className="text-stone-500 text-[11px]">{test.role} · {test.company}</div>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-700">
                    Verified Client
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-amber-600 rounded-3xl p-8 sm:p-12 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <div className="text-xs font-bold text-amber-100 flex items-center justify-center md:justify-start gap-2">
              <Clock className="w-3.5 h-3.5" />
              <span>4-Hour Rush &amp; 24-Hour Standard Delivery</span>
            </div>
            <h3 className="font-display text-3xl font-extrabold text-balance">
              Ready to digitize your logo or order custom patches?
            </h3>
            <p className="text-amber-50 text-sm">
              Upload your artwork online for an instant quote or message master digitizer James directly on WhatsApp (<strong>{WHATSAPP_NUM}</strong>).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('custom-quote')}
              className="px-6 py-3.5 rounded-xl bg-stone-950 hover:bg-stone-900 text-amber-400 font-extrabold text-sm shadow-lg transition flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Request Custom Quote</span>
            </button>

            <a
              href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi James! I have a digitizing job or custom patch order.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm shadow-lg transition flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp {WHATSAPP_NUM}</span>
            </a>
          </div>
        </div>
      </section>

      {/* SAMPLE DETAIL SPEC MODAL */}
      <SampleDetailModal
        sample={inspectingSample}
        isOpen={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false);
          setInspectingSample(null);
        }}
        onRequestQuote={handleQuickQuote}
      />
    </div>
  );
};
