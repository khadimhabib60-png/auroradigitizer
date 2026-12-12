import React, { useState } from 'react';
import { api } from '../services/api';
import { useNotification } from '../context/NotificationContext';
import auroraOfficialLogo from '../assets/images/aurora_official_logo_1788105647747.jpg';
import { Scissors, ShieldCheck, Clock, Award, CheckCircle2, ArrowRight, Mail, Instagram, Phone, Bookmark } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string, param?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { showToast } = useNotification();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast({
        type: 'error',
        title: 'Invalid Email',
        message: 'Please enter a valid email address.'
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.addSubscriber(email, 'footer_newsletter');
      setSubscribed(true);
      showToast({
        type: 'email',
        title: 'Subscribed Successfully!',
        message: `Welcome! Use code ${res.promoCode || 'WELCOME10'} for 10% off your first order.`
      });
      setEmail('');
    } catch {
      showToast({
        type: 'error',
        title: 'Error',
        message: 'Could not subscribe. Please try again.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-stone-950 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Quality Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-12 border-b border-stone-800/80">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">100% Stitch-Tested</h4>
              <p className="text-xs text-stone-400 mt-1">
                Every file is run-tested on multi-head Tajima &amp; Barudan machines before final delivery.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">4h Rush &amp; 24h Standard</h4>
              <p className="text-xs text-stone-400 mt-1">
                Emergency deadline support with guaranteed turnaround windows.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">10+ Years Experience</h4>
              <p className="text-xs text-stone-400 mt-1">
                Over a decade of commercial embroidery digitizing, custom patch crafting, and vector conversion.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
              <Scissors className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Custom Patches &amp; Zero Breaks</h4>
              <p className="text-xs text-stone-400 mt-1">
                Embroidered, PVC, leather, and chenille patches plus DST/PES files tuned for clean machine runs.
              </p>
            </div>
          </div>
        </div>

        {/* Main Links & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand & Address */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full p-0.5 bg-stone-900 border-2 border-amber-500/80 shadow-md shrink-0 overflow-hidden">
                <img
                  src={auroraOfficialLogo}
                  alt="The Aurora Custom Digitizers Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <span className="font-display font-black text-xl tracking-tight text-white block">
                  THE AURORA<span className="text-amber-500">.</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-400 block">
                  Custom Digitizers &amp; Vector Art
                </span>
              </div>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              Backed by 10+ years of experience, The Aurora Custom Digitizers provides machine-tested embroidery digitizing (DST, PES, EXP), custom embroidered, PVC, leather, and chenille patches, vector redraws, and screenprint color separations.
            </p>
            <div className="text-xs text-stone-300 space-y-2 pt-1">
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" /> WhatsApp:
                </span>
                <a
                  href="https://wa.me/923172868938"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-bold text-emerald-400 hover:underline"
                >
                  03172868938
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-pink-400 font-bold flex items-center gap-1">
                  <Instagram className="w-3.5 h-3.5" /> Instagram:
                </span>
                <a
                  href="https://www.instagram.com/james.theauroracd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-bold text-pink-300 hover:underline"
                >
                  @james.theauroracd
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-400 font-bold flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5" /> Email:
                </span>
                <a
                  href="mailto:james.theauroracd@gmail.com"
                  className="font-mono text-amber-300 hover:underline"
                >
                  james.theauroracd@gmail.com
                </a>
              </div>
              <div className="text-stone-400 pt-1">
                <strong>Turnaround:</strong> 24-hour standard and 4-hour rush delivery 7 days a week.
              </div>
            </div>
          </div>

          {/* Column 1: Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Custom Services</h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('home');
                    const elem = document.getElementById('samples-gallery-section');
                    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-amber-400 transition text-amber-400 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <span>Embroidery &amp; Patch Gallery</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'patches')}
                  className="hover:text-emerald-400 transition font-semibold text-emerald-300 flex items-center gap-1 cursor-pointer"
                >
                  <Bookmark className="w-3 h-3" />
                  <span>Custom Patches</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'digitizing')}
                  className="hover:text-amber-400 transition cursor-pointer"
                >
                  Embroidery Digitizing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'digitizing')}
                  className="hover:text-amber-400 transition cursor-pointer"
                >
                  3D High Puff Cap Digitizing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'vector')}
                  className="hover:text-amber-400 transition cursor-pointer"
                >
                  Vector Art Redraws (.AI, .SVG)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'separation')}
                  className="hover:text-amber-400 transition cursor-pointer"
                >
                  Color Separation for Screenprint
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('custom-quote')}
                  className="hover:text-amber-400 transition font-semibold text-amber-500 cursor-pointer"
                >
                  Request Custom Quote
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Shop & Account */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Help &amp; Direct Desk</h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-amber-400 transition font-semibold text-stone-200 cursor-pointer"
                >
                  Contact &amp; FAQ Desk
                </button>
              </li>
              <li>
                <a
                  href="https://wa.me/923172868938"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 transition font-semibold flex items-center gap-1"
                >
                  <Phone className="w-3 h-3" />
                  <span>Direct WhatsApp (03172868938)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/james.theauroracd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-400 hover:text-pink-300 transition font-semibold flex items-center gap-1"
                >
                  <Instagram className="w-3 h-3" />
                  <span>Instagram (@james.theauroracd)</span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="hover:text-amber-400 transition cursor-pointer"
                >
                  Shop Apparel &amp; Blanks
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Newsletter capture */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Get 10% Off First Order</h4>
            <p className="text-xs text-stone-400">
              Subscribe for exclusive digitizing discounts and apparel blank drops.
            </p>
            {subscribed ? (
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Code <strong>WELCOME10</strong> sent to your inbox!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your work email"
                    required
                    className="w-full bg-stone-900 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-stone-500 focus:outline-hidden focus:border-amber-500"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="absolute right-1 top-1 bottom-1 px-3 bg-amber-500 hover:bg-amber-400 text-stone-950 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                  >
                    {submitting ? '...' : <ArrowRight className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar & Trust Badges */}
        <div className="pt-8 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            © 2026 The Aurora Custom Digitizers. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[11px] text-stone-400">10+ Years Experience · 100% Stitch Tested · Custom Patches</span>
            <a
              href="https://wa.me/923172868938"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-emerald-400 bg-stone-900 px-2.5 py-1 rounded-lg border border-stone-800 hover:border-emerald-500 transition flex items-center gap-1.5"
            >
              <Phone className="w-3 h-3" />
              <span>WhatsApp 03172868938</span>
            </a>
            <a
              href="https://www.instagram.com/james.theauroracd/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-pink-400 bg-stone-900 px-2.5 py-1 rounded-lg border border-stone-800 hover:border-pink-500 transition flex items-center gap-1.5"
            >
              <Instagram className="w-3 h-3" />
              <span>@james.theauroracd</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
