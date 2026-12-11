import React from 'react';
import { useNotification } from '../context/NotificationContext';
import { Mail, X, CheckCircle, Package, Truck, FileCheck, ExternalLink, Calendar, User, Clock } from 'lucide-react';

export const TransactionalEmailModal: React.FC = () => {
  const { isEmailModalOpen, setIsEmailModalOpen, selectedEmail, emails, openEmailDetail } = useNotification();

  if (!isEmailModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-stone-200 w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-stone-900 text-white flex items-center justify-between border-b border-stone-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-sm sm:text-base text-stone-100 flex items-center gap-2">
                Transactional Email Dispatch Simulator
                <span className="text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full">
                  Real Time Delivery
                </span>
              </h3>
              <p className="text-xs text-stone-400">
                Automated customer emails dispatched via backend event pipeline
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsEmailModalOpen(false)}
            className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 flex-1 overflow-hidden">
          {/* Email sidebar list */}
          <div className="border-r border-stone-200 bg-stone-50 overflow-y-auto max-h-[300px] md:max-h-none p-3 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 px-2 pt-1">
              Dispatched Emails ({emails.length})
            </div>
            {emails.map(eml => {
              const isSelected = selectedEmail?.id === eml.id;
              return (
                <button
                  key={eml.id}
                  type="button"
                  onClick={() => openEmailDetail(eml)}
                  className={`w-full text-left p-2.5 rounded-xl text-xs transition border cursor-pointer ${
                    isSelected
                      ? 'bg-white border-amber-400 shadow-xs ring-1 ring-amber-400/20 text-stone-900'
                      : 'bg-white/60 border-stone-200 text-stone-600 hover:bg-white hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="font-semibold text-[11px] text-stone-800 truncate">
                      {eml.template === 'order_confirmation' && '📦 Order Confirmed'}
                      {eml.template === 'order_shipped' && '🚚 Order Shipped'}
                      {eml.template === 'quote_ready' && '⚡ Quote Ready'}
                      {eml.template === 'job_completed' && '✨ Files Ready'}
                      {eml.template === 'welcome' && '🎉 Welcome Offer'}
                    </span>
                    <span className="text-[9px] text-stone-400 font-mono">
                      {new Date(eml.sent_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="font-medium text-stone-800 truncate text-[11px]">
                    {eml.subject}
                  </div>
                  <div className="text-[10px] text-stone-500 truncate mt-0.5">
                    To: {eml.to}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Email Body Preview */}
          <div className="md:col-span-2 overflow-y-auto p-4 sm:p-6 bg-stone-100 flex flex-col justify-start">
            {selectedEmail ? (
              <div className="bg-white rounded-xl shadow-xs border border-stone-200 overflow-hidden">
                {/* Email Header Info */}
                <div className="p-4 bg-stone-50 border-b border-stone-200 space-y-1.5 text-xs text-stone-600">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-stone-700">Subject:</span>
                    <span className="font-bold text-stone-900 font-mono text-[11px] truncate max-w-[280px]">
                      {selectedEmail.subject}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-stone-700">From:</span>
                    <span className="text-stone-800">ThreadCraft USA &lt;orders@threadcraft.com&gt;</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-stone-700">To:</span>
                    <span className="font-mono text-stone-800">{selectedEmail.to}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-stone-400">
                    <span>Dispatched:</span>
                    <span>{new Date(selectedEmail.sent_at).toLocaleString()}</span>
                  </div>
                </div>

                {/* Email Visual Content */}
                <div className="p-6 text-stone-800 space-y-5">
                  {/* Brand header */}
                  <div className="border-b border-amber-100 pb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-stone-900 text-amber-400 font-bold flex items-center justify-center text-sm shadow-xs">
                        TC
                      </div>
                      <div>
                        <div className="font-bold text-base tracking-tight text-stone-900">THREADCRAFT</div>
                        <div className="text-[10px] text-stone-500 uppercase tracking-widest">Custom Embroidery & Digitizing USA</div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono bg-stone-100 px-2 py-1 rounded text-stone-600">
                      Dallas, TX
                    </span>
                  </div>

                  {/* Template: Order Confirmation */}
                  {selectedEmail.template === 'order_confirmation' && (
                    <div className="space-y-4">
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-bold text-sm text-amber-950">Thank you for your order!</h4>
                          <p className="text-xs text-amber-800 mt-0.5">
                            We’ve received order <span className="font-mono font-bold">#{selectedEmail.data.orderId}</span> and our production facility is preparing your items.
                          </p>
                        </div>
                      </div>

                      <div className="border border-stone-200 rounded-xl p-4 bg-stone-50 text-xs space-y-2">
                        <div className="font-bold text-stone-900 border-b border-stone-200 pb-1.5 flex justify-between">
                          <span>Order Summary</span>
                          <span className="font-mono text-stone-900">${selectedEmail.data.total?.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-stone-600">
                          <span>Items Quantity:</span>
                          <span className="font-semibold text-stone-800">{selectedEmail.data.itemsCount} item(s)</span>
                        </div>
                        <div className="flex justify-between text-stone-600">
                          <span>Shipping To:</span>
                          <span className="text-stone-800 text-right max-w-[200px] truncate">{selectedEmail.data.shippingAddress}</span>
                        </div>
                      </div>

                      <p className="text-xs text-stone-600 leading-relaxed">
                        You can check the real-time production status and tracking anytime from your ThreadCraft customer portal.
                      </p>
                    </div>
                  )}

                  {/* Template: Order Shipped */}
                  {selectedEmail.template === 'order_shipped' && (
                    <div className="space-y-4">
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start gap-3">
                        <Truck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-bold text-sm text-emerald-950">Your package is on its way!</h4>
                          <p className="text-xs text-emerald-800 mt-0.5">
                            Order <span className="font-mono font-bold">#{selectedEmail.data.orderId}</span> has shipped via {selectedEmail.data.carrier}.
                          </p>
                        </div>
                      </div>

                      <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 text-xs space-y-2">
                        <div className="text-stone-500 font-medium">Tracking Number:</div>
                        <div className="font-mono text-sm font-bold text-stone-900 bg-white p-2 rounded border border-stone-200 flex items-center justify-between">
                          <span>{selectedEmail.data.trackingNumber}</span>
                          <span className="text-[10px] uppercase font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">In Transit</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Template: Quote Ready */}
                  {selectedEmail.template === 'quote_ready' && (
                    <div className="space-y-4">
                      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
                        <FileCheck className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-bold text-sm text-blue-950">Your Digitizing Quote is Ready!</h4>
                          <p className="text-xs text-blue-800 mt-0.5">
                            Our master digitizer evaluated your artwork for <span className="font-semibold">{selectedEmail.data.title}</span>.
                          </p>
                        </div>
                      </div>

                      <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 text-xs space-y-2.5">
                        <div className="flex justify-between items-center text-sm font-bold text-stone-900 border-b border-stone-200 pb-2">
                          <span>Quoted Price:</span>
                          <span className="text-lg text-amber-700 font-mono">${selectedEmail.data.quotedPrice?.toFixed(2)}</span>
                        </div>
                        {selectedEmail.data.estimatedStitchCount && (
                          <div className="flex justify-between text-stone-600">
                            <span>Estimated Stitches:</span>
                            <span className="font-semibold text-stone-900 font-mono">{selectedEmail.data.estimatedStitchCount?.toLocaleString()} stitches</span>
                          </div>
                        )}
                        <div className="flex justify-between text-stone-600">
                          <span>Turnaround Guaranteed:</span>
                          <span className="font-semibold text-emerald-700">24-Hour Standard / 4-Hour Rush</span>
                        </div>
                      </div>

                      <p className="text-xs text-stone-600 leading-relaxed">
                        Log into your ThreadCraft account to review the quote, approve production, or message your assigned digitizer directly.
                      </p>
                    </div>
                  )}

                  {/* Template: Job Completed / Files Ready */}
                  {selectedEmail.template === 'job_completed' && (
                    <div className="space-y-4">
                      <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 flex items-start gap-3">
                        <Package className="w-5 h-5 text-purple-700 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-bold text-sm text-purple-950">Your Machine-Tested Files Are Ready!</h4>
                          <p className="text-xs text-purple-800 mt-0.5">
                            Embroidery files for <span className="font-semibold">{selectedEmail.data.title}</span> have passed stitch simulation and are ready for download.
                          </p>
                        </div>
                      </div>

                      <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 text-xs space-y-2">
                        <div className="font-semibold text-stone-800">Included Deliverables:</div>
                        <div className="font-mono text-stone-700 bg-white p-2 rounded border border-stone-200 text-[11px]">
                          • Tajima (.DST) Machine File<br />
                          • Production PDF Color Run Sheet<br />
                          • 3D Stitch Simulation Preview
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Template: Welcome / Promo */}
                  {selectedEmail.template === 'welcome' && (
                    <div className="space-y-4">
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                        <h4 className="font-bold text-sm text-amber-950">Welcome to ThreadCraft Custom Apparel!</h4>
                        <p className="text-xs text-amber-800 mt-1">
                          Use promo code <span className="font-mono font-bold bg-amber-200/60 px-1.5 py-0.5 rounded text-amber-950">WELCOME10</span> at checkout for 10% off your first apparel or digitizing order.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Email footer */}
                  <div className="border-t border-stone-200 pt-4 text-[11px] text-stone-400 text-center space-y-1">
                    <p>© 2026 ThreadCraft Custom Embroidery & Apparel LLC. 1920 Commerce St, Dallas, TX 75201.</p>
                    <p>US-Based Master Digitizers • 100% Stitch-Tested Guarantee</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-stone-400 text-center">
                <Mail className="w-10 h-10 stroke-1 mb-2 text-stone-300" />
                <p className="text-sm">Select an email to view its full rendered preview</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
