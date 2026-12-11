import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { api } from '../services/api';
import { ServiceType, TurnaroundSpeed, UploadedFile } from '../types';
import auroraOfficialLogo from '../assets/images/aurora_official_logo_1788105647747.jpg';
import {
  Scissors,
  Layers,
  Palette,
  UploadCloud,
  FileCheck,
  Zap,
  Clock,
  CheckCircle2,
  AlertCircle,
  File,
  X,
  Sparkles,
  ArrowRight,
  MessageCircle,
  Phone,
  Instagram
} from 'lucide-react';

interface CustomQuotePageProps {
  initialService?: ServiceType;
  onNavigate: (view: string, param?: string) => void;
}

export const CustomQuotePage: React.FC<CustomQuotePageProps> = ({ initialService = 'digitizing', onNavigate }) => {
  const { user } = useAuth();
  const { showToast } = useNotification();
  const [submittedJob, setSubmittedJob] = useState<any | null>(null);

  // Form State
  const [serviceType, setServiceType] = useState<ServiceType>(initialService);
  const [jobTitle, setJobTitle] = useState('');
  const [placement, setPlacement] = useState('Left Chest');
  const [width, setWidth] = useState('3.5');
  const [height, setHeight] = useState('2.5');
  const [fabricType, setFabricType] = useState('100% Pique Cotton (Polo)');
  const [targetFormat, setTargetFormat] = useState('Tajima (.DST) + Brother (.PES)');
  const [threadColors, setThreadColors] = useState('5');
  const [turnaround, setTurnaround] = useState<TurnaroundSpeed>('rush');
  const [instructions, setInstructions] = useState('');

  // Customer Contact Info
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '');
  const [company, setCompany] = useState(user?.company || '');

  // File Upload State
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsUploading(true);

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        // Upload via API
        const uploaded = await api.uploadFile(file);
        setUploadedFiles(prev => [
          ...prev,
          {
            name: uploaded.originalName,
            size: uploaded.size,
            type: uploaded.mimeType,
            url: uploaded.url,
            uploadedAt: new Date().toISOString()
          }
        ]);
      }
      showToast({
        type: 'success',
        title: 'Artwork Uploaded',
        message: `${files.length} file(s) attached to quote request.`
      });
    } catch (err) {
      console.error('File upload error', err);
      // Fallback: create mock local reference
      const fallbackFiles: UploadedFile[] = Array.from(files).map(f => ({
        name: f.name,
        size: f.size,
        type: f.type || 'application/octet-stream',
        url: URL.createObjectURL(f),
        uploadedAt: new Date().toISOString()
      }));
      setUploadedFiles(prev => [...prev, ...fallbackFiles]);
      showToast({
        type: 'info',
        title: 'File Attached',
        message: `${files.length} file(s) loaded.`
      });
    } finally {
      setIsUploading(false);
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!jobTitle.trim()) {
      showToast({ type: 'error', title: 'Missing Title', message: 'Please provide a job or project title.' });
      return;
    }
    if (!customerEmail.trim()) {
      showToast({ type: 'error', title: 'Missing Email', message: 'Please enter your contact email address.' });
      return;
    }
    if (uploadedFiles.length === 0) {
      showToast({
        type: 'error',
        title: 'Artwork Required',
        message: 'Please upload at least one image or vector file (PNG, JPG, PDF, SVG, AI, EPS).'
      });
      return;
    }

    setSubmitting(true);
    try {
      const newJob = await api.createJob({
        user_id: user?.id || 'usr-guest',
        customerName: customerName || 'Valued Customer',
        customerEmail,
        customerPhone,
        company,
        service_type: serviceType,
        title: jobTitle,
        placement: serviceType === 'digitizing' ? placement : undefined,
        dimensions: `${width}" x ${height}"`,
        fabricType: serviceType === 'digitizing' ? fabricType : undefined,
        targetFormat,
        turnaround,
        uploaded_files: uploadedFiles,
        instructions
      });

      showToast({
        type: 'email',
        title: 'Artwork Quote Submitted!',
        message: `Job #${newJob.id} created. Opening WhatsApp with master digitizer James (03172868938)...`
      });

      // Open WhatsApp with direct pre-filled job context
      const whatsappText = encodeURIComponent(
        `Hi James! I just submitted an artwork quote request on the website.\n• Job Ref: ${newJob.id}\n• Name: ${customerName}\n• Service: ${serviceType}\n• Dimensions: ${width}" x ${height}"\n• Colors: ${threadColors}\n• Turnaround: ${turnaround === 'rush' ? '4h Emergency Rush' : turnaround === 'express' ? '12h Express' : '24h Standard'}\n• Instructions: ${instructions || 'None'}`
      );
      window.open(`https://wa.me/923172868938?text=${whatsappText}`, '_blank');
      setSubmittedJob(newJob);
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Submission Failed',
        message: err.message || 'Could not submit quote. Please try again.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Estimated Price Calculation for preview
  const parsedW = parseFloat(width) || 3.5;
  const parsedH = parseFloat(height) || 2.5;
  let estimatedPrice = serviceType === 'vector' ? 25.00 : serviceType === 'color_separation' ? 35.00 : 25.00;
  if (serviceType === 'digitizing') {
    if (placement.includes('3D Puff') || placement.includes('Cap')) estimatedPrice += 10;
    if (placement.includes('Full Back')) estimatedPrice += 35;
    if (parsedW * parsedH > 15) estimatedPrice += 15;
  }
  if (turnaround === 'express') estimatedPrice += 10;
  if (turnaround === 'rush') estimatedPrice += 20;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 pb-28">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="flex justify-center mb-1">
          <div className="w-16 h-16 rounded-full p-0.5 bg-stone-900 border-2 border-amber-500 shadow-lg overflow-hidden">
            <img
              src={auroraOfficialLogo}
              alt="The Aurora Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300/60 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 text-amber-700" />
          <span>The Aurora Custom Digitizers • 4-Hour Rush Available</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-stone-900">
          Request Custom Artwork &amp; Digitizing Quote
        </h1>
        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
          Upload your logo, sketch, or graphic. Our master digitizers evaluate fabric density, stitch sequences, and pull compensation to deliver flawless machine files.
        </p>

        {/* WhatsApp Direct Option */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://wa.me/923172868938?text=Hi%20The%20Aurora%20Custom%20Digitizers!%20I%20have%20an%20artwork%20image%20to%20quote%20for%20digitizing%20or%20custom%20patches."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 hover:bg-emerald-100 text-xs font-bold transition shadow-xs cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>Prefer WhatsApp? Send artwork directly to <strong>03172868938</strong></span>
          </a>
          <a
            href="https://www.instagram.com/james.theauroracd/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-purple-50 border border-purple-300 text-purple-800 hover:bg-purple-100 text-xs font-bold transition shadow-xs cursor-pointer"
          >
            <Instagram className="w-4 h-4 text-purple-600" />
            <span>Instagram <strong>@james.theauroracd</strong></span>
          </a>
        </div>
      </div>

      {/* Main Grid: Form + Estimator Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-8">
          {/* 1. Service Type Selector */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-900 block">
              1. Select Service Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setServiceType('digitizing')}
                className={`p-4 rounded-2xl text-left border transition cursor-pointer flex flex-col justify-between ${
                  serviceType === 'digitizing'
                    ? 'bg-amber-50/80 border-amber-500 ring-2 ring-amber-500/20 text-stone-900'
                    : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'
                }`}
              >
                <Scissors className={`w-5 h-5 mb-2 ${serviceType === 'digitizing' ? 'text-amber-700' : 'text-stone-400'}`} />
                <div>
                  <div className="font-bold text-xs text-stone-900">Embroidery Digitizing</div>
                  <div className="text-[11px] text-stone-500 mt-0.5">Left chest, 3D puff hats, jackets (DST/PES)</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setServiceType('vector')}
                className={`p-4 rounded-2xl text-left border transition cursor-pointer flex flex-col justify-between ${
                  serviceType === 'vector'
                    ? 'bg-blue-50/80 border-blue-500 ring-2 ring-blue-500/20 text-stone-900'
                    : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'
                }`}
              >
                <Layers className={`w-5 h-5 mb-2 ${serviceType === 'vector' ? 'text-blue-700' : 'text-stone-400'}`} />
                <div>
                  <div className="font-bold text-xs text-stone-900">Vector Art Conversion</div>
                  <div className="text-[11px] text-stone-500 mt-0.5">Raster to crisp vector redraw (AI/EPS/SVG)</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setServiceType('color_separation')}
                className={`p-4 rounded-2xl text-left border transition cursor-pointer flex flex-col justify-between ${
                  serviceType === 'color_separation'
                    ? 'bg-purple-50/80 border-purple-500 ring-2 ring-purple-500/20 text-stone-900'
                    : 'bg-white border-stone-200 text-stone-600 hover:border-stone-300'
                }`}
              >
                <Palette className={`w-5 h-5 mb-2 ${serviceType === 'color_separation' ? 'text-purple-700' : 'text-stone-400'}`} />
                <div>
                  <div className="font-bold text-xs text-stone-900">Color Separation</div>
                  <div className="text-[11px] text-stone-500 mt-0.5">Spot color &amp; simulated process for screens</div>
                </div>
              </button>
            </div>
          </div>

          {/* 2. File Uploader */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-stone-900">
                2. Upload Artwork / Logo
              </label>
              <span className="text-[11px] text-stone-500">
                Supports: PNG, JPG, PDF, SVG, AI, EPS (Max 50MB)
              </span>
            </div>

            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                handleFileUpload(e.dataTransfer.files);
              }}
              className={`border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center transition cursor-pointer ${
                dragOver ? 'border-amber-600 bg-amber-50/50' : 'border-stone-300 hover:border-amber-500 bg-stone-50/60'
              }`}
              onClick={() => document.getElementById('artwork-file-input')?.click()}
            >
              <input
                id="artwork-file-input"
                type="file"
                multiple
                accept=".png,.jpg,.jpeg,.pdf,.svg,.ai,.eps,.dst,.pes"
                onChange={(e) => handleFileUpload(e.target.files)}
                className="hidden"
              />

              <div className="w-12 h-12 rounded-full bg-white shadow-xs border border-stone-200 flex items-center justify-center mx-auto text-amber-700 mb-3">
                <UploadCloud className="w-6 h-6" />
              </div>

              <div className="text-xs font-bold text-stone-800">
                {isUploading ? 'Uploading file...' : 'Drag & drop artwork files here, or browse from computer'}
              </div>
              <p className="text-[11px] text-stone-500 mt-1">
                Upload clear logos, scanned sketches, or existing embroidery mockups
              </p>
            </div>

            {/* Uploaded files list */}
            {uploadedFiles.length > 0 && (
              <div className="space-y-2 pt-2">
                <div className="text-xs font-semibold text-stone-700">Attached Artwork ({uploadedFiles.length})</div>
                <div className="space-y-1.5">
                  {uploadedFiles.map((file, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2.5 bg-stone-50 rounded-xl border border-stone-200 text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="font-mono text-stone-800 truncate">{file.name}</span>
                        <span className="text-[10px] text-stone-400 font-mono">
                          ({(file.size / 1024).toFixed(0)} KB)
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFile(idx);
                        }}
                        className="text-stone-400 hover:text-rose-600 p-1 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 3. Production Specs */}
          <div className="space-y-4 pt-4 border-t border-stone-200">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-900 block">
              3. Specifications &amp; Dimensions
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">
                  Project Title / Business Name *
                </label>
                <input
                  type="text"
                  required
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g. Austin BBQ Left Chest Logo"
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600"
                />
              </div>

              {serviceType === 'digitizing' && (
                <div>
                  <label className="text-xs font-semibold text-stone-700 block mb-1">
                    Embroidery Placement
                  </label>
                  <select
                    value={placement}
                    onChange={(e) => setPlacement(e.target.value)}
                    className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600 cursor-pointer"
                  >
                    <option value="Left Chest">Left Chest (Polo / Tee)</option>
                    <option value="Cap / Hat Front (Flat)">Cap / Hat Front (Flat)</option>
                    <option value="Cap / Hat Front (3D Puff Foam)">Cap / Hat Front (3D Puff Foam)</option>
                    <option value="Full Jacket Back">Full Jacket Back (Large)</option>
                    <option value="Sleeve / Cuff">Sleeve / Cuff</option>
                    <option value="Custom Merrowed Patch">Custom Merrowed Patch</option>
                    <option value="Beanie / Knit Cap">Beanie / Knit Cap</option>
                  </select>
                </div>
              )}
            </div>

            {/* Dimensions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-semibold text-stone-700 block mb-1">Width (Inches)</label>
                  <input
                    type="text"
                    value={width}
                    onChange={(e) => setWidth(e.target.value)}
                    placeholder="3.5"
                    className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 text-xs text-stone-900 font-mono focus:outline-hidden focus:border-amber-600"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-stone-700 block mb-1">Height (Inches)</label>
                  <input
                    type="text"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="2.5"
                    className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 text-xs text-stone-900 font-mono focus:outline-hidden focus:border-amber-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">
                  Required Machine / Output Format
                </label>
                <select
                  value={targetFormat}
                  onChange={(e) => setTargetFormat(e.target.value)}
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600 cursor-pointer"
                >
                  <option value="Tajima (.DST) + Brother (.PES)">Tajima (.DST) + Brother (.PES)</option>
                  <option value="Melco (.EXP)">Melco (.EXP)</option>
                  <option value="Janome (.JEF)">Janome (.JEF)</option>
                  <option value="Wilcom (.EMB) Working File">Wilcom (.EMB) Working File</option>
                  <option value="Adobe Illustrator (.AI) + Vector (.SVG)">Adobe Illustrator (.AI) + Vector (.SVG)</option>
                  <option value="PDF Production Worksheet Only">PDF Production Worksheet Only</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">
                  Thread Colors (Up to 5 Colors Included Standard)
                </label>
                <select
                  value={threadColors}
                  onChange={(e) => setThreadColors(e.target.value)}
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600 cursor-pointer"
                >
                  <option value="1">1 Color (Monochrome)</option>
                  <option value="2">2 Colors</option>
                  <option value="3">3 Colors</option>
                  <option value="4">4 Colors</option>
                  <option value="5">5 Colors (Standard Included)</option>
                  <option value="6-8">6 to 8 Colors (Multi-Thread)</option>
                  <option value="9+">9+ Colors (Complex Multistop)</option>
                </select>
              </div>
            </div>

            {serviceType === 'digitizing' && (
              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">
                  Fabric Type (For Underlay Density Calibration)
                </label>
                <input
                  type="text"
                  value={fabricType}
                  onChange={(e) => setFabricType(e.target.value)}
                  placeholder="e.g. 100% Pique Cotton Polo, 460 GSM Fleece Hoodie, Structured Twill Hat"
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600"
                />
              </div>
            )}
          </div>

          {/* 4. Turnaround Speed */}
          <div className="space-y-3 pt-4 border-t border-stone-200">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-stone-900 block">
                4. Guaranteed Turnaround Speed
              </label>
              <span className="text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                Turnaround: 4h Available
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setTurnaround('rush')}
                className={`p-3.5 rounded-2xl text-left border transition cursor-pointer relative ${
                  turnaround === 'rush'
                    ? 'bg-amber-50 border-amber-500 ring-2 ring-amber-500/20 text-stone-900'
                    : 'bg-white border-stone-200 text-stone-600'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="font-bold text-xs text-stone-900">Emergency 4-Hour Rush</div>
                  <span className="text-[9px] font-extrabold uppercase bg-amber-500 text-stone-950 px-1.5 py-0.5 rounded font-mono">
                    Turnaround: 4h
                  </span>
                </div>
                <div className="text-[11px] text-amber-800 font-semibold mt-1">Direct priority machine assignment</div>
              </button>

              <button
                type="button"
                onClick={() => setTurnaround('express')}
                className={`p-3.5 rounded-2xl text-left border transition cursor-pointer ${
                  turnaround === 'express'
                    ? 'bg-blue-50 border-blue-500 ring-2 ring-blue-500/20 text-stone-900'
                    : 'bg-white border-stone-200 text-stone-600'
                }`}
              >
                <div className="font-bold text-xs text-stone-900">Express 12 Hours</div>
                <div className="text-[11px] text-blue-800 font-semibold mt-1">Priority queue delivery</div>
              </button>

              <button
                type="button"
                onClick={() => setTurnaround('standard')}
                className={`p-3.5 rounded-2xl text-left border transition cursor-pointer ${
                  turnaround === 'standard'
                    ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 text-stone-900'
                    : 'bg-white border-stone-200 text-stone-600'
                }`}
              >
                <div className="font-bold text-xs text-stone-900">Standard 24 Hours</div>
                <div className="text-[11px] text-emerald-800 font-semibold mt-1">Standard queue delivery</div>
              </button>
            </div>
          </div>

          {/* 5. Special Notes & Micro-text instructions */}
          <div className="space-y-2 pt-4 border-t border-stone-200">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-900 block">
              5. Special Production Instructions
            </label>
            <textarea
              rows={3}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="e.g. Please preserve small text legibility, omit fine gradient dots for clean embroidery, cap center-out sequence needed..."
              className="w-full bg-white border border-stone-300 rounded-xl p-3 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600"
            ></textarea>
          </div>

          {/* 6. Contact Details */}
          <div className="space-y-4 pt-4 border-t border-stone-200">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-900 block">
              6. Your Contact Information
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">Company / Brand (Optional)</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Apex Apparel LLC"
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">Phone Number (Optional)</label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="(555) 000-0000"
                  className="w-full bg-white border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600"
                />
              </div>
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-6 border-t border-stone-200">
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white font-extrabold text-sm shadow-lg hover:shadow-xl transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{submitting ? 'Submitting Artwork...' : 'Submit Quote Request (Zero Obligation)'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[11px] text-stone-500 text-center mt-2">
              You will receive an instant confirmation email and our digitizer will quote within 15-30 minutes.
            </p>
          </div>
        </form>

        {/* Right Sticky Summary Card */}
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="bg-stone-900 text-white p-6 rounded-3xl border border-stone-800 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <span className="text-xs font-mono uppercase tracking-wider text-stone-400">Quote Preview</span>
              <span className="text-[10px] font-bold uppercase bg-amber-500 text-stone-950 px-2 py-0.5 rounded">
                Free Evaluation
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-stone-400">
                <span>Service:</span>
                <span className="font-semibold text-white capitalize">{serviceType.replace('_', ' ')}</span>
              </div>
              <div className="flex justify-between text-stone-400">
                <span>Dimensions:</span>
                <span className="font-mono text-white">{width}" x {height}"</span>
              </div>
              {serviceType === 'digitizing' && (
                <div className="flex justify-between text-stone-400">
                  <span>Placement:</span>
                  <span className="font-semibold text-white">{placement}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-400">
                <span>Colors:</span>
                <span className="font-semibold text-white">{threadColors} Colors (Standard)</span>
              </div>
              <div className="flex justify-between text-stone-400">
                <span>Turnaround:</span>
                <span className="font-semibold text-amber-400">
                  {turnaround === 'rush' ? '4h (Emergency Rush)' : turnaround === 'express' ? '12h (Express)' : '24h (Standard)'}
                </span>
              </div>
            </div>

            <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 text-center space-y-2.5">
              <div className="text-[11px] text-emerald-400 uppercase font-bold tracking-wider flex items-center justify-center gap-1.5">
                <Phone className="w-3.5 h-3.5" />
                <span>Orders Handled on WhatsApp</span>
              </div>
              <div className="font-display font-black text-2xl text-amber-400">
                Turnaround: 4h Available
              </div>
              <div className="text-[11px] text-stone-400 leading-relaxed">
                Connect directly with master digitizer James on WhatsApp (03172868938) for fast quote verification and machine file delivery.
              </div>
              <a
                href="https://wa.me/923172868938?text=Hi%20James!%20I%20have%20an%20artwork%20quote%20request%20for%20digitizing%20or%20custom%20patches."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 transition shadow-md cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Order Directly on WhatsApp</span>
              </a>
            </div>

            <div className="space-y-2 text-[11px] text-stone-400 pt-2 border-t border-stone-800">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Zero charge until you approve the digitizer quote</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Unlimited minor density and trim revisions</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Machine test runs before file delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Submission Success Dialog */}
      {submittedJob && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 text-white shadow-2xl relative">
            <button
              type="button"
              onClick={() => setSubmittedJob(null)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white rounded-full bg-stone-800/80 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-16 h-16 rounded-2xl bg-emerald-950 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="text-center space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">
                Ref: {submittedJob.id}
              </span>
              <h3 className="font-display text-2xl font-bold">Quote Request Submitted!</h3>
              <p className="text-xs text-stone-300 leading-relaxed">
                Your artwork specifications have been recorded. Master digitizer James handles all order quotes directly on WhatsApp.
              </p>
            </div>

            <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-2 text-xs">
              <div className="flex justify-between text-stone-400">
                <span>Contact:</span>
                <span className="text-white font-semibold">{submittedJob.customerName}</span>
              </div>
              <div className="flex justify-between text-stone-400">
                <span>Turnaround:</span>
                <span className="text-amber-400 font-bold">
                  {submittedJob.turnaround === 'rush' ? 'Turnaround: 4h' : submittedJob.turnaround}
                </span>
              </div>
              <div className="flex justify-between text-stone-400">
                <span>WhatsApp:</span>
                <span className="text-emerald-400 font-mono font-bold">03172868938</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={`https://wa.me/923172868938?text=${encodeURIComponent(
                  `Hi James! I just submitted quote request #${submittedJob.id} for "${submittedJob.title || submittedJob.service_type}". Looking forward to your review!`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>Chat Now on WhatsApp (03172868938)</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setSubmittedJob(null);
                  onNavigate('home');
                }}
                className="w-full py-2.5 px-4 rounded-xl border border-stone-700 hover:bg-stone-800 text-stone-300 font-medium text-xs transition cursor-pointer"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
