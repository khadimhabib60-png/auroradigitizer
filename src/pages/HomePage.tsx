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
      category: '🧢 3D Puff Cap',
      badge: '3D High Relief',
      badgeColor: 'text-amber-400 bg-amber-500/15 border-amber-500/30',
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
      category: '🏷️ Custom Patches',
      badge: 'Merrowed Border',
      badgeColor: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30',
      stitches: '24,200 Stitches',
      dims: '3.5" × 3.5"',
      colors: 5,
      turnaround: '4h',
      image: customPatchesStackImg,
      desc: '100% full stitch coverage with reinforced laser-cut guide lines, hook-and-loop Velcro backings, and classic thick merrowed borders.',
      sampleId: 'aurora-sample-3'
    },
    {
      title: 'Vintage American Eagle (Jacket Back)',
      category: '🧥 Jacket Back',
      badge: 'Masterclass Back',
      badgeColor: 'text-purple-400 bg-purple-500/15 border-purple-500/30',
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
      category: '🎖️ Tactical Morale',
      badge: 'Mil-Spec Patch',
      badgeColor: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30',
      stitches: '22,800 Stitches',
      dims: '3.5" × 3.5"',
      colors: 5,
      turnaround: '4h',
      image: tacticalK9PatchImg,
      desc: 'Tactical matte finish thread with reinforced laser cut edges, heavy merrowed border, and mil-spec hook-and-loop Velcro.',
      sampleId: 'aurora-sample-3'
    },
    {
      title: 'Royal Crest Gold Metallic Emblem',
      category: '✨ Gold Metallic',
      badge: 'Luxury Crest',
      badgeColor: 'text-amber-400 bg-amber-500/15 border-amber-500/30',
      stitches: '19,400 Stitches',
      dims: '3.8" × 4.2"',
      colors: 5,
      turnaround: '24h',
      image: vintageCrestGoldImg,
      desc: 'Luxury FS #40 metallic thread calibrated to eliminate looping and breakage, with crisp filigree relief for blazers and velvet.',
      sampleId: 'aurora-sample-4'
    },
    {
      title: 'Varsity Athletics Tackle Twill Appliqué',
      category: '🏈 Tackle Twill',
      badge: 'Varsity Cut',
      badgeColor: 'text-blue-400 bg-blue-500/15 border-blue-500/30',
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
      category: '🐯 3D Neon Tiger',
      badge: '3D High Relief',
      badgeColor: 'text-amber-400 bg-amber-500/15 border-amber-500/30',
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
      category: '👕 Left Chest Polo',
      badge: 'Anti-Pucker',
      badgeColor: 'text-cyan-400 bg-cyan-500/15 border-cyan-500/30',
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
      category: '🧥 French Terry Hoodie',
      badge: 'Streetwear Apparel',
      badgeColor: 'text-stone-300 bg-stone-500/15 border-stone-500/30',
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
      category: '🎨 Vector Redraw',
      badge: 'Vector & Film',
      badgeColor: 'text-purple-400 bg-purple-500/15 border-purple-500/30',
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
              transition={{ duration: 0.4 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-900 border border-amber-500/40 text-amber-300 text-xs font-bold shadow-md">
                  <div className="w-5 h-5 rounded-full overflow-hidden border border-amber-400 shrink-0">
                    <img
                      src={auroraOfficialLogo}
                      alt="The Aurora Crest"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span>The Aurora Custom Digitizers • 100% Machine-Tested Files</span>
                </div>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-white">
                Master <span className="text-amber-400">Embroidery Digitizing</span>, Custom Patches &amp; Vector Art.
              </h1>

              <p className="text-stone-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
                Specialized in 3D high puff caps, custom merrowed patches, high-density left-chest logos, and razor-sharp vector redraws. Every file is pre-tested on commercial multi-head machines for zero thread breaks.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('custom-quote')}
                  className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-sm shadow-xl hover:shadow-amber-500/25 transition flex items-center gap-2 cursor-pointer"
                >
                  <Scissors className="w-4 h-4" />
                  <span>Request Custom Job Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi The Aurora Custom Digitizers! I would like to get a digitizing or custom patch quote.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg transition flex items-center gap-2 cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>WhatsApp: {WHATSAPP_NUM}</span>
                </a>

                <a
                  href={INSTAGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3.5 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-semibold text-sm shadow-md transition flex items-center gap-2 cursor-pointer"
                >
                  <Instagram className="w-4 h-4" />
                  <span>@james.theauroracd</span>
                </a>
              </div>

              {/* Trust micro-stats */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-stone-800 text-left">
                <div>
                  <div className="font-display text-2xl font-black text-amber-400 font-mono">25+</div>
                  <div className="text-xs text-stone-400 mt-0.5">Tested Stitch Designs</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-black text-white font-mono">4h / 24h</div>
                  <div className="text-xs text-stone-400 mt-0.5">Rush &amp; Standard Speed</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-black text-emerald-400 font-mono">100%</div>
                  <div className="text-xs text-stone-400 mt-0.5">Test Sewn Guarantee</div>
                </div>
              </div>
            </motion.div>

            {/* Right Hero Visual Card with Real Design Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="w-full max-w-md bg-stone-900 rounded-3xl border border-stone-800 p-5 sm:p-6 shadow-2xl space-y-5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

                {/* Quick Design Switcher Tabs */}
                <div className="flex items-center gap-1.5 p-1 bg-stone-950/80 rounded-xl border border-stone-800 overflow-x-auto scrollbar-none">
                  {heroShowcaseDesigns.map((des, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setHeroDesignIdx(idx)}
                      className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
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
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${heroShowcaseDesigns[heroDesignIdx].badgeColor}`}>
                      {heroShowcaseDesigns[heroDesignIdx].badge}
                    </span>
                    <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> 100% Pre-Tested Sewout
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-white">
                    {heroShowcaseDesigns[heroDesignIdx].title}
                  </h3>
                  <p className="text-xs text-stone-400 leading-relaxed">
                    {heroShowcaseDesigns[heroDesignIdx].desc}
                  </p>

                  {/* 5 Colors • Turnaround: 4h spec pill */}
                  <div className="flex items-center justify-between text-xs py-2 px-3 rounded-xl bg-stone-950 border border-stone-800 font-mono">
                    <div className="flex items-center gap-1.5 text-stone-300">
                      <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
                      <span className="text-white font-bold">{heroShowcaseDesigns[heroDesignIdx].colors}</span> Colors
                    </div>
                    <span className="text-stone-700">•</span>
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
                      className="py-2.5 px-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-amber-400" />
                      <span>Inspect Specs</span>
                    </button>

                    <a
                      href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`Hi James! I am looking at your design "${heroShowcaseDesigns[heroDesignIdx].title}" on your website. Can I get a quote for a similar custom job?`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-emerald-950/40 cursor-pointer"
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

      {/* 2. CUSTOM PATCHES DESIGNS HIGHLIGHT SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-gradient-to-br from-stone-900 via-stone-900 to-stone-950 text-white rounded-3xl p-6 sm:p-10 border border-stone-800 shadow-xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-800 pb-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                <Bookmark className="w-3.5 h-3.5 text-emerald-400" />
                <span>Custom Patches &amp; Merrowed Emblems</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Custom Patches Designs &amp; Digitizing
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Order custom embroidered patches, 3D PVC morale patches, leather laser engraved patches, and chenille varsity patches. Complete with laser cut borders and iron-on or Velcro hook-and-loop backings.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi James! I need a quote for custom patch designs (Embroidered / PVC / Velcro).')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 transition shadow-md cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>Patch Quote on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('services', 'patches')}
                className="px-4 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <span>View Patch Catalog</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Patch Type Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: 'Embroidered & Merrowed',
                desc: '100% high-density stitch coverage with classic thick merrowed border edge.',
                badge: 'Most Popular',
                color: 'text-amber-400 border-amber-500/30 bg-amber-500/10'
              },
              {
                title: 'Tactical Velcro & PVC',
                desc: 'Mil-spec hook-and-loop backing with water-resistant 3D relief rubber styling.',
                badge: 'Tactical / Morale',
                color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10'
              },
              {
                title: 'Laser Engraved Leather',
                desc: 'Genuine & faux leather etched patches for beanies, hats, and heritage apparel.',
                badge: 'Premium Luxury',
                color: 'text-orange-400 border-orange-500/30 bg-orange-500/10'
              },
              {
                title: 'Chenille Varsity Patches',
                desc: 'Plush looped wool texture with felt backings for letterman jackets & streetwear.',
                badge: 'Vintage Varsity',
                color: 'text-purple-400 border-purple-500/30 bg-purple-500/10'
              }
            ].map((patch, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -3 }}
                className="p-5 rounded-2xl bg-stone-950/80 border border-stone-800 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${patch.color} inline-block`}>
                    {patch.badge}
                  </span>
                  <h4 className="font-bold text-base text-white">{patch.title}</h4>
                  <p className="text-xs text-stone-400 leading-relaxed">{patch.desc}</p>
                </div>
                <a
                  href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi James! I need a quote for custom patch designs (Embroidered / PVC / Velcro).')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1 pt-2 cursor-pointer"
                >
                  <span>Order Patches on WhatsApp</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DESIGNED SAMPLES GALLERY */}
      <section id="samples-gallery-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-24">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-800 text-xs font-extrabold border border-amber-500/30">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Production Stitch Gallery • 25 Tested Designs</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-stone-900 tracking-tight">
              Explore Our Digitized Samples
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Browse stitch counts, color sequences, and machine configurations. Click any card to inspect full technical specifications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi James! I am browsing your digitized samples and would like a quote.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 transition shadow-xs cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>Direct WhatsApp ({WHATSAPP_NUM})</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate('custom-quote')}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs flex items-center gap-1.5 transition shadow-xs cursor-pointer"
            >
              <Scissors className="w-3.5 h-3.5" />
              <span>Order Custom Job</span>
            </button>
          </div>
        </div>

        {/* Filters & Search Toolbar */}
        <div className="bg-stone-900 text-white rounded-2xl p-4 sm:p-5 border border-stone-800 space-y-4 shadow-lg">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Filter Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
              {[
                { id: 'all', label: 'All Designs (25)' },
                { id: 'patches', label: '🏷️ Custom Patches' },
                { id: '3d_puff', label: '🧢 3D Puff Caps' },
                { id: 'left_chest', label: '👕 Left Chest & Polos' },
                { id: 'jacket_back', label: '🧥 Jacket Backs' },
                { id: 'vector_art', label: '🎨 Vector Redraws' },
                { id: 'color_separation', label: '🌈 Color Separation' }
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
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

      {/* 4. THREE CORE SERVICES HIGHLIGHTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-amber-700">Contract Digitizing &amp; Art Services</span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-stone-900">
            Precision Art for Production Machines
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            The Aurora Custom Digitizers solves contract decorator challenges: zero puckering on pique cotton, crisp 3D puff foam on structured caps, and clean raster-to-vector separations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Service 1: Digitizing */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition">
                <Scissors className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-stone-900">
                Embroidery Digitizing
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Expert left-chest, 3D puff caps, full jacket backs, and custom patches. Engineered for high machine run speeds with minimal thread trims.
              </p>
              <ul className="space-y-1.5 text-xs text-stone-700 pt-2 border-t border-stone-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                  <span>Tajima (.DST) + Brother (.PES) + Melco (.EXP)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                  <span>Underlay calibrated to specific fabric type</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                  <span>Pre-sewn on Tajima multi-head machines</span>
                </li>
              </ul>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => onNavigate('services', 'digitizing')}
                className="w-full py-2.5 rounded-xl bg-stone-100 hover:bg-amber-500 hover:text-stone-950 text-stone-800 font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Explore Digitizing Services</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Service 2: Vector Art */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-stone-900">
                Vector Art Conversion
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Transform low-resolution pixelated JPGs, phone photos, or hand-drawn sketches into infinitely scalable production vector files.
              </p>
              <ul className="space-y-1.5 text-xs text-stone-700 pt-2 border-t border-stone-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Adobe Illustrator (.AI), .EPS, .SVG, .PDF</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Clean node reduction for smooth vinyl cutting</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Separated spot color layers with Pantone matching</span>
                </li>
              </ul>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => onNavigate('services', 'vector')}
                className="w-full py-2.5 rounded-xl bg-stone-100 hover:bg-blue-600 hover:text-white text-stone-800 font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Explore Vector Redraws</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Service 3: Color Separation */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition">
                <Palette className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-stone-900">
                Color Separation
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Spot color, simulated process, and CMYK index separations for automatic and manual screen printing presses with proper halftone angles.
              </p>
              <ul className="space-y-1.5 text-xs text-stone-700 pt-2 border-t border-stone-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                  <span>Pantone Solid Coated color matching</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                  <span>Underbase chokes &amp; registration targets</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                  <span>Film-ready print files with angle specs</span>
                </li>
              </ul>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => onNavigate('services', 'separation')}
                className="w-full py-2.5 rounded-xl bg-stone-100 hover:bg-purple-600 hover:text-white text-stone-800 font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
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

      {/* 7. VERIFIED CUSTOMER TESTIMONIALS */}
      <section className="bg-stone-100 py-16 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase font-bold tracking-widest text-amber-700">Trusted by 1,200+ Decorators</span>
            <h2 className="font-display text-3xl font-extrabold text-stone-900">
              Contract Embroiderers Love The Aurora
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
                    <div className="text-stone-500 text-[11px]">{test.role} • {test.company}</div>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    Verified
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CALL TO ACTION BANNER WITH WHATSAPP & INSTAGRAM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-amber-600 to-amber-700 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-amber-900/40 px-3 py-1 rounded-full text-xs font-bold text-amber-200">
              <Clock className="w-3.5 h-3.5" />
              <span>4-Hour Rush Turnaround Available Now</span>
            </div>
            <h3 className="font-display text-3xl font-extrabold">
              Have an urgent contract embroidery or patch deadline?
            </h3>
            <p className="text-amber-100 text-sm">
              Send your design directly to master digitizer James on WhatsApp (<strong>{WHATSAPP_NUM}</strong>), follow on Instagram (<strong>@james.theauroracd</strong>), or submit online.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href={`${WHATSAPP_LINK}?text=${encodeURIComponent('Hi James! I have an urgent digitizing rush job or custom patch order.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm shadow-xl transition flex items-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp {WHATSAPP_NUM}</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate('custom-quote')}
              className="px-6 py-3.5 rounded-xl bg-stone-950 hover:bg-stone-900 text-amber-400 font-extrabold text-sm shadow-2xl transition flex items-center gap-2 cursor-pointer"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Upload Artwork Online</span>
            </button>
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
