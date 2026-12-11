import React, { useState } from 'react';
import { useNotification } from '../context/NotificationContext';
import { api } from '../services/api';
import auroraOfficialLogo from '../assets/images/aurora_official_logo_1788105647747.jpg';
import {
  MessageCircle,
  Mail,
  Phone,
  Clock,
  ShieldCheck,
  Send,
  CheckCircle2,
  Copy,
  Sparkles,
  Scissors,
  Layers,
  FileCheck,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  MapPin,
  Instagram,
  Bookmark
} from 'lucide-react';
import { motion } from 'motion/react';

interface ContactPageProps {
  onNavigate: (view: string, param?: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const { showToast } = useNotification();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [subject, setSubject] = useState('Embroidery Digitizing Inquiry');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const CONTACT_EMAIL = 'james.theauroracd@gmail.com';
  const WHATSAPP_NUMBER = '03172868938';
  const WHATSAPP_INTL = '923172868938';
  const INSTAGRAM_HANDLE = '@james.theauroracd';
  const INSTAGRAM_URL = 'https://www.instagram.com/james.theauroracd/';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopiedEmail(true);
    showToast({
      type: 'success',
      title: 'Email Copied',
      message: `${CONTACT_EMAIL} copied to clipboard!`
    });
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(WHATSAPP_NUMBER);
    setCopiedPhone(true);
    showToast({
      type: 'success',
      title: 'WhatsApp Number Copied',
      message: `${WHATSAPP_NUMBER} copied to clipboard!`
    });
    setTimeout(() => setCopiedPhone(false), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      showToast({
        type: 'error',
        title: 'Missing Fields',
        message: 'Please provide your name, email, and message.'
      });
      return;
    }

    setSubmitting(true);
    try {
      // Dispatch inquiry via contact subscriber / mock endpoint
      await api.addSubscriber(email, `contact_message: ${subject}`);
      showToast({
        type: 'email',
        title: 'Message Dispatched to James!',
        message: `Thank you ${name}. We received your inquiry and will respond within 15-30 minutes at ${email}.`
      });
      setName('');
      setEmail('');
      setWhatsapp('');
      setMessage('');
    } catch {
      showToast({
        type: 'error',
        title: 'Error Sending Message',
        message: 'Could not send message. Please reach out directly on WhatsApp.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  const faqs = [
    {
      q: 'What turnaround speeds do you offer for custom embroidery digitizing?',
      a: 'We offer standard 24-hour delivery on all jobs, as well as an expedited 4-hour emergency rush service for time-sensitive production deadlines. Every file is stitch-tested on our multi-head machines before release.'
    },
    {
      q: 'Do you create custom embroidered, PVC, and Velcro patch designs?',
      a: 'Yes! We specialize in custom patch designs including laser cut borders, merrowed edge frames, PVC rubber patches, and Velcro hook-and-loop backing digitizing with complete border density compensation.'
    },
    {
      q: 'What file formats will I receive with my order?',
      a: 'You will receive production-ready machine embroidery files in your preferred format (Tajima .DST, Brother .PES, Melco .EXP, Janome .JEF, Husqvarna .HUS, Pfaff .VP3, Wilcom .EMB) plus a comprehensive PDF production worksheet with stitch count, color sequences, and Madeira thread codes.'
    },
    {
      q: 'How do you test and ensure 3D puff embroidery quality?',
      a: 'We calibrate 3D puff designs specifically for 3mm EVA foam with dual-layer capped underlays, high stitch density (0.18mm-0.22mm), and clean cut-ins so foam never pokes through or creates ragged edges.'
    },
    {
      q: 'Can you vectorize low-resolution images or phone photos?',
      a: 'Yes! Our vector art conversion team hand-traces bitmap, JPEG, and PNG images into razor-sharp, scale-independent vector artwork (.AI, .EPS, .SVG, .PDF) with clean closed paths, no overlapping nodes, and separated spot color layers.'
    },
    {
      q: 'What is your policy on revisions and edits?',
      a: 'We offer 100% free minor edits and density adjustments until the design runs seamlessly without thread breaks on your specific embroidery machine and garment fabric.'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 pb-24"
    >
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="flex justify-center mb-1">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-stone-900 border-4 border-amber-500 shadow-2xl overflow-hidden hover:scale-105 transition duration-300">
            <img
              src={auroraOfficialLogo}
              alt="The Aurora Custom Digitizers Official Emblem"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-800 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>Direct Contact &amp; 24/7 Studio Support</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight">
          Get in Touch with <span className="text-amber-700">The Aurora Custom Digitizers</span>
        </h1>
        <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
          Need an instant embroidery digitizing quote, custom patch design, 4-hour rush turnaround, or vector conversion? Contact master digitizer James directly via WhatsApp, Instagram, or email.
        </p>
      </div>

      {/* Main Contact Grid: Cards on Left, Interactive Form on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: Contact Cards */}
        <div className="lg:col-span-5 space-y-6">
          {/* WhatsApp Direct Card */}
          <div className="bg-stone-950 text-white rounded-2xl p-6 border border-stone-800 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-emerald-500/20 transition" />
            
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-600/90 text-white flex items-center justify-center shadow-lg">
                <MessageCircle className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                Direct WhatsApp
              </span>
            </div>

            <h3 className="font-bold text-lg text-white mb-1">Instant WhatsApp Support</h3>
            <p className="text-xs text-stone-400 mb-4">
              Chat directly with our digitizers, send logos, and get quotes in minutes.
            </p>

            <div className="bg-stone-900/90 p-3.5 rounded-xl border border-stone-800 flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span className="font-mono text-base font-bold text-emerald-300 tracking-wide">
                  {WHATSAPP_NUMBER}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition cursor-pointer"
                title="Copy WhatsApp Number"
              >
                {copiedPhone ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent('Hi The Aurora Custom Digitizers! I would like to inquire about embroidery digitizing and patches.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs flex items-center justify-center gap-2 transition shadow-lg cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Open Direct WhatsApp Chat</span>
            </a>
          </div>

          {/* Instagram Official Card */}
          <div className="bg-gradient-to-br from-stone-900 to-stone-950 text-white rounded-2xl p-6 border border-pink-900/40 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white flex items-center justify-center shadow-lg">
                <Instagram className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-pink-400 bg-pink-500/10 px-3 py-1 rounded-full border border-pink-500/20">
                Official Instagram
              </span>
            </div>

            <h3 className="font-bold text-lg text-white mb-1">Follow &amp; DM on Instagram</h3>
            <p className="text-xs text-stone-400 mb-4">
              Explore our latest sewouts, client embroidery projects, patch designs, and behind-the-scenes digitizing videos.
            </p>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-extrabold text-xs flex items-center justify-center gap-2 transition shadow-lg cursor-pointer"
            >
              <Instagram className="w-4 h-4" />
              <span>View @james.theauroracd on Instagram</span>
            </a>
          </div>

          {/* Email Card */}
          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                <Mail className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                Official Studio Email
              </span>
            </div>

            <h3 className="font-bold text-lg text-stone-900 mb-1">Direct Email Desk</h3>
            <p className="text-xs text-stone-600 mb-4">
              Send artwork files, high-res vectors, DST orders, and billing requests.
            </p>

            <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200 flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2 min-w-0">
                <Mail className="w-4 h-4 text-amber-700 shrink-0" />
                <span className="font-mono text-xs sm:text-sm font-bold text-stone-900 truncate">
                  {CONTACT_EMAIL}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-1.5 text-stone-500 hover:text-stone-900 rounded-lg hover:bg-stone-200 transition cursor-pointer shrink-0"
                title="Copy Email Address"
              >
                {copiedEmail ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Custom%20Embroidery%20Digitizing%20Inquiry%20-%20The%20Aurora`}
              className="w-full py-3 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Send className="w-4 h-4 text-amber-400" />
              <span>Send Direct Email to James</span>
            </a>
          </div>

          {/* Guarantee Badges */}
          <div className="bg-stone-100 rounded-2xl p-5 border border-stone-200/80 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700">
              The Aurora Quality Commitments
            </h4>
            <div className="space-y-2 text-xs text-stone-600">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>100% Stitch-Tested:</strong> Every DST file is test-sewn on commercial Tajima &amp; Barudan heads.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Bookmark className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Custom Patches:</strong> Complete embroidery patch borders with heat-seal or velcro backing.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span><strong>4h Rush Delivery:</strong> Emergency express turnaround available 7 days a week.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Scissors className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span><strong>Zero Thread Break Promise:</strong> Pull compensation and underlays tuned for high-speed runs.</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Interactive Inquiry Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-stone-900 tracking-tight">
              Send an Instant Inquiry to James
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Fill out the form below for immediate assessment, pricing, or custom production requests.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-700">Your Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Michael Smith"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-hidden focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-700">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. mike@apparelbrand.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-hidden focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-700">WhatsApp / Phone Number</label>
                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="e.g. 03172868938"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-hidden focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-700">Service Needed</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600 focus:ring-1 focus:ring-amber-600 bg-white"
                >
                  <option value="Custom Embroidered & PVC Patches">Custom Embroidered &amp; PVC Patches</option>
                  <option value="Embroidery Digitizing (Flat & Left Chest)">Embroidery Digitizing (Flat &amp; Left Chest)</option>
                  <option value="3D Puff Hat & Cap Digitizing">3D Puff Hat &amp; Cap Digitizing</option>
                  <option value="Jacket Back & High Stitch Count">Jacket Back &amp; High Stitch Count</option>
                  <option value="Custom Merrowed Patch Digitizing">Custom Merrowed Patch Digitizing</option>
                  <option value="Vector Art Redraw (.AI / .EPS)">Vector Art Redraw (.AI / .EPS)</option>
                  <option value="Screenprint Color Separation">Screenprint Color Separation</option>
                  <option value="4-Hour Emergency Rush Job">4-Hour Emergency Rush Job</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-700">Project Details &amp; Dimensions *</label>
              <textarea
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your design, patch type (embroidered/PVC/velcro), desired width x height, target garment, and preferred file formats (DST, PES)..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-hidden focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-extrabold text-xs shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Sending Message...' : 'Submit Inquiry to James'}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('custom-quote')}
                className="w-full sm:w-auto px-4 py-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Scissors className="w-3.5 h-3.5 text-amber-700" />
                <span>Upload Artwork via Quote Page</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Machine & Format Matrix */}
      <div className="bg-stone-900 text-white rounded-3xl p-6 sm:p-10 border border-stone-800 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Universal Machine Compatibility</span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            Formats &amp; Machines Supported by The Aurora Custom Digitizers
          </h2>
          <p className="text-xs sm:text-sm text-stone-400">
            We deliver machine-specific codes with optimized start/stop coordinates, needle sequencing, and automatic jump-trim commands.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 text-center">
          {[
            { fmt: 'Tajima (.DST)', desc: 'Commercial Standard' },
            { fmt: 'Brother (.PES)', desc: 'PR Series / Single Head' },
            { fmt: 'Melco (.EXP)', desc: 'EMT16X / Bravo' },
            { fmt: 'Janome (.JEF)', desc: 'Memory Craft Series' },
            { fmt: 'Wilcom (.EMB)', desc: 'Source Native Object File' },
            { fmt: 'Adobe (.AI / .EPS)', desc: 'Vector Master Files' }
          ].map((item, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-stone-950/80 border border-stone-800 text-left">
              <div className="font-mono font-bold text-xs text-amber-400">{item.fmt}</div>
              <div className="text-[10px] text-stone-400 mt-0.5">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Everything you need to know about our digitizing process, patches, pricing, and file delivery.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-xl border border-stone-200 bg-white overflow-hidden shadow-xs transition"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-stone-900 hover:text-amber-700 transition cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-stone-600 leading-relaxed border-t border-stone-100 bg-stone-50/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
