import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { api } from '../services/api';
import { CustomJob, Order } from '../types';
import {
  Scissors,
  Package,
  Clock,
  CheckCircle2,
  AlertCircle,
  Download,
  MessageSquare,
  Send,
  CreditCard,
  FileCheck,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  Zap,
  ShoppingBag
} from 'lucide-react';

interface AccountPageProps {
  initialJobId?: string;
  onNavigate: (view: string, param?: string) => void;
}

export const AccountPage: React.FC<AccountPageProps> = ({ initialJobId, onNavigate }) => {
  const { user, loginAs } = useAuth();
  const { showToast } = useNotification();

  const [activeTab, setActiveTab] = useState<'jobs' | 'orders' | 'profile'>('jobs');
  const [jobs, setJobs] = useState<CustomJob[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedJob, setSelectedJob] = useState<CustomJob | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  // Job Chat state
  const [chatMessage, setChatMessage] = useState('');
  const [sendingMsg, setSendingMsg] = useState(false);
  const [payingQuote, setPayingQuote] = useState(false);

  const fetchUserData = async () => {
    setLoading(true);
    try {
      const [jobsData, ordersData] = await Promise.all([
        api.getJobs({ user_id: user?.id }),
        api.getOrders({ user_id: user?.id })
      ]);
      setJobs(jobsData);
      setOrders(ordersData);

      if (initialJobId) {
        const found = jobsData.find(j => j.id === initialJobId);
        if (found) {
          setSelectedJob(found);
          setActiveTab('jobs');
        }
      } else if (jobsData.length > 0 && !selectedJob) {
        setSelectedJob(jobsData[0]);
      }

      if (ordersData.length > 0 && !selectedOrder) {
        setSelectedOrder(ordersData[0]);
      }
    } catch (err) {
      console.error('Error fetching account data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, [user?.id, initialJobId]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob || !chatMessage.trim()) return;

    setSendingMsg(true);
    try {
      const updated = await api.addJobMessage(
        selectedJob.id,
        user?.name || 'Customer',
        'customer',
        chatMessage.trim()
      );
      setSelectedJob(updated);
      setJobs(prev => prev.map(j => (j.id === updated.id ? updated : j)));
      setChatMessage('');
      showToast({
        type: 'success',
        title: 'Message Sent',
        message: 'Your note was posted to the digitizer worksheet.'
      });
    } catch {
      showToast({ type: 'error', title: 'Error', message: 'Could not send message.' });
    } finally {
      setSendingMsg(false);
    }
  };

  const handleApproveAndPayQuote = async (job: CustomJob) => {
    if (!job.quoteAmount) return;
    setPayingQuote(true);
    try {
      const updated = await api.updateJobStatus(job.id, 'approved');
      setSelectedJob(updated);
      setJobs(prev => prev.map(j => (j.id === updated.id ? updated : j)));
      showToast({
        type: 'email',
        title: 'Quote Approved & Paid!',
        message: `Job #${job.id} approved ($${job.quoteAmount}). Digitizer has started production!`
      });
    } catch {
      showToast({ type: 'error', title: 'Error', message: 'Could not process quote approval.' });
    } finally {
      setPayingQuote(false);
    }
  };

  const getStatusBadge = (status: CustomJob['status']) => {
    switch (status) {
      case 'quote_pending':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
            <Clock className="w-3 h-3" /> Quote Pending Review
          </span>
        );
      case 'quote_provided':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200 animate-pulse">
            <Zap className="w-3 h-3" /> Quote Ready - Action Required
          </span>
        );
      case 'approved':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-200">
            <CheckCircle2 className="w-3 h-3" /> Approved &amp; Queued
          </span>
        );
      case 'digitizing_in_progress':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
            <Scissors className="w-3 h-3" /> Digitizing In Progress
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            <CheckCircle2 className="w-3 h-3" /> Files Ready for Download
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
            <AlertCircle className="w-3 h-3" /> Cancelled
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-28">
      {/* Account Header */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="text-xs uppercase font-bold tracking-widest text-amber-700">Customer Workspace</span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900">
            Welcome back, {user?.name || 'Customer'}
          </h1>
          <p className="text-xs text-stone-500">
            Track custom digitizing jobs, review price quotes, download stitch files, and manage blank apparel shipments.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('custom-quote')}
            className="px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer"
          >
            <Scissors className="w-4 h-4" />
            <span>New Custom Job</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-stone-200 gap-8">
        <button
          type="button"
          onClick={() => setActiveTab('jobs')}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'jobs'
              ? 'border-amber-600 text-amber-700'
              : 'border-transparent text-stone-500 hover:text-stone-900'
          }`}
        >
          <Scissors className="w-4 h-4" />
          <span>Custom Jobs &amp; Quotes ({jobs.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'orders'
              ? 'border-amber-600 text-amber-700'
              : 'border-transparent text-stone-500 hover:text-stone-900'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Apparel Orders ({orders.length})</span>
        </button>
      </div>

      {/* TAB 1: CUSTOM JOBS & REAL-TIME TRACKER */}
      {activeTab === 'jobs' && (
        <div className="space-y-6">
          {jobs.length === 0 ? (
            <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center space-y-4">
              <Scissors className="w-12 h-12 text-stone-300 mx-auto" />
              <h3 className="font-bold text-base text-stone-800">No Custom Jobs Submitted Yet</h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Upload your logo or artwork to receive a free master digitizing evaluation with guaranteed turnarounds.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('custom-quote')}
                className="px-5 py-2.5 bg-amber-600 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer"
              >
                Submit Your First Job Quote
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Jobs List (Left) */}
              <div className="lg:col-span-5 space-y-3">
                {jobs.map((job) => {
                  const isSelected = selectedJob?.id === job.id;
                  return (
                    <div
                      key={job.id}
                      onClick={() => setSelectedJob(job)}
                      className={`p-4 rounded-2xl border transition cursor-pointer flex flex-col space-y-2.5 ${
                        isSelected
                          ? 'bg-amber-50/70 border-amber-500 ring-2 ring-amber-500/20 shadow-xs'
                          : 'bg-white border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-bold text-stone-500">#{job.id}</span>
                        {getStatusBadge(job.status)}
                      </div>

                      <div>
                        <h4 className="font-display font-bold text-sm text-stone-900 line-clamp-1">
                          {job.title}
                        </h4>
                        <div className="text-[11px] text-stone-500 mt-0.5">
                          {job.service_type === 'digitizing' ? 'Embroidery Digitizing' : job.service_type === 'vector' ? 'Vector Redraw' : 'Color Separation'} • {job.dimensions}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs pt-1 border-t border-stone-100">
                        <span className="text-stone-400 text-[10px]">
                          {new Date(job.createdAt).toLocaleDateString()}
                        </span>
                        <div className="font-mono font-bold text-stone-900">
                          {job.quoteAmount ? `$${job.quoteAmount.toFixed(2)}` : 'Pending Quote'}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Job Detailed Workspace View (Right) */}
              {selectedJob && (
                <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-6">
                  {/* Job Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-5">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs font-bold text-stone-400">Job #{selectedJob.id}</span>
                        <span className="text-stone-300">•</span>
                        <span className="text-xs text-stone-500 capitalize">{selectedJob.turnaround} Turnaround</span>
                      </div>
                      <h2 className="font-display text-xl sm:text-2xl font-extrabold text-stone-900">
                        {selectedJob.title}
                      </h2>
                    </div>

                    <div>{getStatusBadge(selectedJob.status)}</div>
                  </div>

                  {/* QUOTE ACTION BOX IF QUOTE PROVIDED */}
                  {selectedJob.status === 'quote_provided' && selectedJob.quoteAmount && (
                    <div className="p-5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold text-blue-900 uppercase tracking-wider">
                            Digitizer Quote Provided
                          </span>
                          <div className="font-display font-black text-2xl text-stone-900 font-mono mt-0.5">
                            ${selectedJob.quoteAmount.toFixed(2)}
                            {selectedJob.estimatedStitches && (
                              <span className="text-xs font-normal text-stone-600 ml-2">
                                (~{selectedJob.estimatedStitches.toLocaleString()} stitches)
                              </span>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={payingQuote}
                          onClick={() => handleApproveAndPayQuote(selectedJob)}
                          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer"
                        >
                          <CreditCard className="w-4 h-4" />
                          <span>{payingQuote ? 'Authorizing...' : 'Approve & Start Production'}</span>
                        </button>
                      </div>

                      {selectedJob.digitizerNotes && (
                        <div className="text-xs text-stone-700 bg-white/80 p-3 rounded-xl border border-blue-100">
                          <strong>Digitizer Note:</strong> {selectedJob.digitizerNotes}
                        </div>
                      )}
                    </div>
                  )}

                  {/* COMPLETED DELIVERABLES DOWNLOAD BOX */}
                  {selectedJob.status === 'completed' && selectedJob.deliverables && selectedJob.deliverables.length > 0 && (
                    <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs">
                          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                          <span>Machine-Ready Stitch Files &amp; Production Worksheet</span>
                        </div>
                        {selectedJob.finalStitchCount && (
                          <span className="font-mono text-xs font-bold text-emerald-800">
                            {selectedJob.finalStitchCount.toLocaleString()} Stitches
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        {selectedJob.deliverables.map((deliv, idx) => (
                          <a
                            key={idx}
                            href={deliv.url}
                            download={deliv.name}
                            className="p-3 bg-white rounded-xl border border-emerald-200 hover:border-emerald-400 transition flex items-center justify-between text-xs text-stone-800 font-medium group"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <FileCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                              <span className="font-mono truncate">{deliv.name}</span>
                            </div>
                            <Download className="w-3.5 h-3.5 text-stone-400 group-hover:text-emerald-700 shrink-0" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Job Specs Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-stone-50 p-4 rounded-2xl border border-stone-200">
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-bold">Dimensions</span>
                      <span className="font-mono font-bold text-stone-800">{selectedJob.dimensions}</span>
                    </div>
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-bold">Placement</span>
                      <span className="font-bold text-stone-800">{selectedJob.placement || 'Standard'}</span>
                    </div>
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-bold">Target Machine</span>
                      <span className="font-mono text-stone-800 text-[11px] truncate block">{selectedJob.targetFormat}</span>
                    </div>
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-bold">Fabric Backing</span>
                      <span className="text-stone-800 text-[11px] truncate block">{selectedJob.fabricType || 'Pique Cotton'}</span>
                    </div>
                  </div>

                  {/* Attached Customer Artwork */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700">
                      Uploaded Artwork Files ({selectedJob.uploaded_files.length})
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedJob.uploaded_files.map((f, idx) => (
                        <a
                          key={idx}
                          href={f.url}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 rounded-xl text-xs text-stone-800 font-mono flex items-center gap-1.5 transition"
                        >
                          <span>{f.name}</span>
                          <ExternalLink className="w-3 h-3 text-stone-400" />
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Real-Time Digitizer Chat & Work Notes */}
                  <div className="space-y-3 pt-4 border-t border-stone-200">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                      <MessageSquare className="w-4 h-4 text-amber-700" />
                      <span>Production Messages &amp; Revisions</span>
                    </h4>

                    {/* Messages thread */}
                    <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                      {selectedJob.messages.length === 0 ? (
                        <div className="text-xs text-stone-400 italic p-3 bg-stone-50 rounded-xl text-center">
                          No messages yet. Send a note below if you have special fabric or density requests.
                        </div>
                      ) : (
                        selectedJob.messages.map((msg) => {
                          const isDigitizer = msg.senderRole === 'admin';
                          return (
                            <div
                              key={msg.id}
                              className={`p-3 rounded-2xl text-xs space-y-1 ${
                                isDigitizer
                                  ? 'bg-amber-50/80 border border-amber-200 text-stone-900 ml-4'
                                  : 'bg-stone-100 text-stone-900 mr-4'
                              }`}
                            >
                              <div className="flex justify-between items-center text-[10px] text-stone-500">
                                <span className="font-bold text-stone-800">
                                  {msg.senderName} {isDigitizer && '(Master Digitizer)'}
                                </span>
                                <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                              </div>
                              <p className="leading-relaxed">{msg.message}</p>
                            </div>
                          );
                        })
                      )}
                    </div>

                    {/* Message input */}
                    <form onSubmit={handleSendMessage} className="flex gap-2">
                      <input
                        type="text"
                        value={chatMessage}
                        onChange={(e) => setChatMessage(e.target.value)}
                        placeholder="Reply or request revision notes..."
                        className="flex-1 bg-white border border-stone-300 rounded-xl px-3.5 py-2 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600"
                      />
                      <button
                        type="submit"
                        disabled={sendingMsg || !chatMessage.trim()}
                        className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-amber-400 font-bold text-xs rounded-xl transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send</span>
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: APPAREL ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          {orders.length === 0 ? (
            <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center space-y-4">
              <Package className="w-12 h-12 text-stone-300 mx-auto" />
              <h3 className="font-bold text-base text-stone-800">No Apparel Orders Found</h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Explore our catalog of heavyweight streetwear hoodies, structured snapbacks, and custom embroidered patches.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="px-5 py-2.5 bg-amber-600 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer"
              >
                Browse Shop Catalog
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Orders list */}
              <div className="lg:col-span-5 space-y-3">
                {orders.map((ord) => {
                  const isSelected = selectedOrder?.id === ord.id;
                  return (
                    <div
                      key={ord.id}
                      onClick={() => setSelectedOrder(ord)}
                      className={`p-4 rounded-2xl border transition cursor-pointer flex flex-col space-y-2 ${
                        isSelected
                          ? 'bg-amber-50/70 border-amber-500 ring-2 ring-amber-500/20 shadow-xs'
                          : 'bg-white border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-mono font-bold text-stone-900 text-xs">#{ord.id}</span>
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                          ord.fulfillmentStatus === 'delivered'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : ord.fulfillmentStatus === 'shipped'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}>
                          {ord.fulfillmentStatus}
                        </span>
                      </div>

                      <div className="text-xs text-stone-600">
                        {ord.items.length} item(s) • Total: <strong className="font-mono text-stone-900">${ord.total.toFixed(2)}</strong>
                      </div>

                      <div className="text-[10px] text-stone-400">
                        Ordered: {new Date(ord.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Order Receipt Details */}
              {selectedOrder && (
                <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-6">
                  <div className="flex justify-between items-start border-b border-stone-200 pb-4">
                    <div>
                      <span className="font-mono text-xs text-stone-500">Order #{selectedOrder.id}</span>
                      <h3 className="font-display text-xl font-bold text-stone-900">
                        Fulfillment Summary
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                      Payment: {selectedOrder.paymentStatus.toUpperCase()}
                    </span>
                  </div>

                  {/* Tracking status if shipped */}
                  {selectedOrder.trackingNumber && (
                    <div className="p-4 bg-blue-50 rounded-2xl border border-blue-200 flex items-center justify-between text-xs text-blue-900">
                      <div>
                        <div className="font-bold">Carrier: {selectedOrder.carrier || 'FedEx Express'}</div>
                        <div className="font-mono text-blue-700 mt-0.5">Tracking: {selectedOrder.trackingNumber}</div>
                      </div>
                      <span className="font-bold bg-blue-600 text-white px-3 py-1.5 rounded-xl">
                        In Transit
                      </span>
                    </div>
                  )}

                  {/* Items */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase text-stone-700">Purchased Items</h4>
                    <div className="space-y-2">
                      {selectedOrder.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center p-3 bg-stone-50 rounded-xl text-xs">
                          <div className="flex items-center gap-3">
                            <img src={item.image} alt={item.productTitle} referrerPolicy="no-referrer" className="w-10 h-10 object-cover rounded-lg bg-stone-200" />
                            <div>
                              <div className="font-bold text-stone-900">{item.productTitle}</div>
                              <div className="text-stone-500 text-[11px]">{item.variantName} x {item.quantity}</div>
                            </div>
                          </div>
                          <div className="font-mono font-bold text-stone-900">
                            ${(item.unitPrice * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Financial breakdown */}
                  <div className="space-y-1.5 text-xs border-t border-stone-200 pt-3 text-stone-600">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span className="font-mono font-semibold">${selectedOrder.subtotal.toFixed(2)}</span>
                    </div>
                    {selectedOrder.discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-700">
                        <span>Discount ({selectedOrder.discountCode}):</span>
                        <span className="font-mono">-${selectedOrder.discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Shipping:</span>
                      <span className="font-mono font-semibold">${selectedOrder.shippingCost.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between border-t border-stone-200 pt-2 text-sm font-extrabold text-stone-900">
                      <span>Total:</span>
                      <span className="font-mono text-base text-amber-900">${selectedOrder.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
