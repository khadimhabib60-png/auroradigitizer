import React, { useState } from 'react';
import { useNotification } from '../context/NotificationContext';
import auroraOfficialLogo from '../assets/images/aurora_official_logo_1788105647747.jpg';
import {
  Scissors,
  Layers,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  Palette,
  Instagram,
  Phone,
  Bookmark
} from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, param?: string) => void;
  onOpenEmailLogs?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const { unreadEmailCount, setIsEmailModalOpen } = useNotification();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const navItemClass = (viewName: string) => `
    relative text-sm font-medium transition cursor-pointer flex items-center gap-1.5 py-1.5
    ${currentView === viewName ? 'text-amber-700 font-semibold' : 'text-stone-700 hover:text-stone-900'}
  `;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-xs">
      {/* Top utility alert bar */}
      <div className="bg-stone-950 text-stone-300 text-[11px] font-medium py-1.5 px-4 border-b border-stone-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-stone-200">
              <strong>The Aurora Custom Digitizers:</strong> 100% Stitch-Tested • 4h Rush &amp; 24h Standard • Custom Patches
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-stone-400">
            <a
              href="https://wa.me/923172868938"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition font-bold"
            >
              <Phone className="w-3 h-3" />
              <span>WhatsApp: 03172868938</span>
            </a>
            <span className="text-stone-700">|</span>
            <a
              href="https://www.instagram.com/james.theauroracd/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-400 hover:text-pink-300 flex items-center gap-1 transition font-bold"
            >
              <Instagram className="w-3 h-3" />
              <span>@james.theauroracd</span>
            </a>
            <span className="text-stone-700 hidden sm:inline">|</span>
            <a
              href="mailto:james.theauroracd@gmail.com"
              className="text-amber-400 hover:text-amber-300 hidden sm:flex items-center gap-1 transition font-semibold"
            >
              <span>james.theauroracd@gmail.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand Logo */}
          <div className="flex items-center gap-8">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 text-left group cursor-pointer"
            >
              <div className="relative w-11 h-11 rounded-full p-0.5 bg-stone-900 shadow-md border-2 border-amber-500/80 group-hover:border-amber-400 group-hover:scale-105 transition duration-200 shrink-0 overflow-hidden flex items-center justify-center">
                <img
                  src={auroraOfficialLogo}
                  alt="The Aurora Custom Digitizers Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <span className="font-display font-black text-xl tracking-tight text-stone-900 block leading-tight group-hover:text-amber-700 transition">
                  THE AURORA<span className="text-amber-600">.</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-amber-700 block">
                  Custom Digitizers &amp; Vector Art
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 ml-4">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className={navItemClass('home')}
              >
                Home
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigate('home');
                  const elem = document.getElementById('samples-gallery-section');
                  if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                }}
                className="relative text-sm font-bold text-amber-700 hover:text-amber-800 transition cursor-pointer flex items-center gap-1.5 py-1.5"
              >
                <Scissors className="w-3.5 h-3.5" />
                <span>Embroidery &amp; Patches</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className={navItemClass('shop')}
              >
                Apparel &amp; Blanks
              </button>

              {/* Services Dropdown */}
              <div className="relative" onMouseLeave={() => setServicesDropdownOpen(false)}>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  onMouseEnter={() => setServicesDropdownOpen(true)}
                  className={`flex items-center gap-1 text-sm font-medium py-1.5 transition cursor-pointer ${
                    currentView === 'services' ? 'text-amber-700 font-semibold' : 'text-stone-700 hover:text-stone-900'
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
                </button>

                {servicesDropdownOpen && (
                  <div
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    className="absolute top-full left-0 mt-1 w-72 bg-white rounded-xl shadow-xl border border-stone-200 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate('services', 'patches');
                        setServicesDropdownOpen(false);
                      }}
                      className="w-full text-left p-2.5 rounded-lg hover:bg-emerald-50/70 transition flex items-start gap-3 cursor-pointer"
                    >
                      <div className="p-2 rounded-md bg-emerald-100 text-emerald-800 mt-0.5">
                        <Bookmark className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-stone-900">Custom Patches Designs</div>
                        <div className="text-[11px] text-stone-500">Embroidered, Velcro morale, PVC &amp; merrowed badges</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onNavigate('services', 'digitizing');
                        setServicesDropdownOpen(false);
                      }}
                      className="w-full text-left p-2.5 rounded-lg hover:bg-amber-50/70 transition flex items-start gap-3 cursor-pointer"
                    >
                      <div className="p-2 rounded-md bg-amber-100 text-amber-800 mt-0.5">
                        <Scissors className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-stone-900">Embroidery Digitizing</div>
                        <div className="text-[11px] text-stone-500">Left chest, 3D puff hats, jacket backs (DST, PES)</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onNavigate('services', 'vector');
                        setServicesDropdownOpen(false);
                      }}
                      className="w-full text-left p-2.5 rounded-lg hover:bg-amber-50/70 transition flex items-start gap-3 cursor-pointer"
                    >
                      <div className="p-2 rounded-md bg-blue-100 text-blue-800 mt-0.5">
                        <Layers className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-stone-900">Vector Art Conversion</div>
                        <div className="text-[11px] text-stone-500">Raster to sharp vector AI, EPS, SVG redraws</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onNavigate('services', 'separation');
                        setServicesDropdownOpen(false);
                      }}
                      className="w-full text-left p-2.5 rounded-lg hover:bg-amber-50/70 transition flex items-start gap-3 cursor-pointer"
                    >
                      <div className="p-2 rounded-md bg-purple-100 text-purple-800 mt-0.5">
                        <Palette className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-stone-900">Color Separation</div>
                        <div className="text-[11px] text-stone-500">Simulated process, spot color for screen printing</div>
                      </div>
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('custom-quote')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-500 text-stone-950 hover:bg-amber-400 transition cursor-pointer shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Get Instant Quote</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className={navItemClass('contact')}
              >
                Contact &amp; WhatsApp
              </button>
            </nav>
          </div>

          {/* Right Action Icons & Controls */}
          <div className="flex items-center gap-3">
            {/* Direct WhatsApp Ordering Button */}
            <a
              href="https://wa.me/923172868938?text=Hi%20The%20Aurora%20Custom%20Digitizers!%20I%20would%20like%20to%20place%20an%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs transition cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Order on WhatsApp</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-stone-700 hover:bg-stone-100 transition cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-3 duration-200">
          <button
            type="button"
            onClick={() => {
              onNavigate('home');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 text-sm font-medium rounded-lg hover:bg-stone-100 text-stone-800"
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => {
              onNavigate('home');
              setMobileMenuOpen(false);
              setTimeout(() => {
                const elem = document.getElementById('samples-gallery-section');
                if (elem) elem.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="w-full text-left px-3 py-2 text-sm font-bold rounded-lg bg-amber-500/10 text-amber-900 border border-amber-500/30 flex items-center justify-between"
          >
            <span>✨ 3D Designed Samples Gallery (25)</span>
            <span className="text-[10px] bg-amber-500 text-stone-950 px-2 py-0.5 rounded font-black">3D</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onNavigate('shop');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 text-sm font-medium rounded-lg hover:bg-stone-100 text-stone-800"
          >
            Shop Apparel &amp; Blanks
          </button>

          <button
            type="button"
            onClick={() => {
              onNavigate('services');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 text-sm font-medium rounded-lg hover:bg-stone-100 text-stone-800"
          >
            Digitizing, Patches &amp; Vector Services
          </button>

          <button
            type="button"
            onClick={() => {
              onNavigate('custom-quote');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 text-sm font-bold bg-amber-500 text-stone-950 rounded-lg hover:bg-amber-400"
          >
            ⚡ Request Custom Artwork Quote
          </button>

          <div className="pt-2 border-t border-stone-200 space-y-2">
            <a
              href="https://wa.me/923172868938"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-3 py-2 text-xs font-bold bg-emerald-600 text-white rounded-lg flex items-center justify-center gap-2"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>WhatsApp (03172868938)</span>
            </a>

            <a
              href="https://www.instagram.com/james.theauroracd/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-3 py-2 text-xs font-bold bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-lg flex items-center justify-center gap-2"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Follow @james.theauroracd on Instagram</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              onNavigate('contact');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 text-sm font-medium rounded-lg hover:bg-stone-100 text-stone-800"
          >
            Contact &amp; FAQ
          </button>
        </div>
      )}
    </header>
  );
};
