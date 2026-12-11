import React, { useState, useEffect } from 'react';
import { Product, ProductVariant } from '../types';
import { api } from '../services/api';
import { useNotification } from '../context/NotificationContext';
import {
  ShoppingBag,
  Star,
  ShieldCheck,
  Truck,
  Check,
  ChevronLeft,
  Scissors,
  Plus,
  Minus,
  CheckCircle2,
  Package,
  Layers,
  Phone
} from 'lucide-react';

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (view: string, param?: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ productId, onNavigate }) => {
  const { showToast } = useNotification();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'embroidery' | 'reviews'>('specs');

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const data = await api.getProductById(productId);
        setProduct(data);
        if (data.variants && data.variants.length > 0) {
          setSelectedVariant(data.variants[0]);
        }
      } catch (err) {
        console.error('Failed to load product detail', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-stone-500 font-medium">
        Loading product specifications...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-stone-800">Product Not Found</h2>
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="px-4 py-2 bg-stone-900 text-amber-400 rounded-xl text-xs font-bold"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  // Group variants by size and color if applicable
  const availableColors = Array.from(new Set(product.variants.map(v => v.color).filter(Boolean)));
  const availableSizes = Array.from(new Set(product.variants.map(v => v.size).filter(Boolean)));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 pb-24">
      {/* Breadcrumb navigation */}
      <div className="flex items-center gap-2 text-xs text-stone-500">
        <button
          type="button"
          onClick={() => onNavigate('shop')}
          className="hover:text-amber-700 font-semibold flex items-center gap-1 cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Shop All</span>
        </button>
        <span>/</span>
        <span className="capitalize">{product.category}</span>
        <span>/</span>
        <span className="text-stone-900 font-medium truncate max-w-xs">{product.title}</span>
      </div>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-4/3 rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 shadow-xs relative">
            <img
              src={product.images[selectedImageIdx] || product.images[0]}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {product.featured && (
              <span className="absolute top-4 left-4 bg-stone-900/90 backdrop-blur-xs text-amber-400 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-xs">
                Staff Pick • Contract Grade
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition cursor-pointer ${
                    selectedImageIdx === idx ? 'border-amber-600 ring-2 ring-amber-600/20' : 'border-stone-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Buying Box & Specifications */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2 border-b border-stone-200 pb-5">
            <div className="flex items-center justify-between text-xs text-stone-500">
              <span className="uppercase font-bold tracking-wider text-amber-700">{product.category}</span>
              <div className="flex items-center gap-1 text-amber-500 font-bold">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{product.rating || 4.9}</span>
                <span className="text-stone-400">({product.reviewCount || 18} reviews)</span>
              </div>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 leading-snug">
              {product.title}
            </h1>

            <div className="flex items-baseline gap-3 pt-1">
              <span className="font-display font-black text-xl text-stone-900">
                Contract Grade Blank
              </span>
              <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                In Stock &amp; Ready for Production
              </span>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed pt-2">
              {product.description}
            </p>
          </div>

          {/* Variant Selectors */}
          <div className="space-y-4">
            {/* Color selection */}
            {availableColors.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-bold text-stone-900 flex justify-between">
                  <span>Color:</span>
                  <strong className="text-stone-700">{selectedVariant?.color || 'Select'}</strong>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => {
                    const isSelected = selectedVariant?.id === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariant(v)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer flex items-center gap-2 ${
                          isSelected
                            ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                            : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        {v.colorHex && (
                          <span
                            className="w-3 h-3 rounded-full border border-white/50 shrink-0"
                            style={{ backgroundColor: v.colorHex }}
                          ></span>
                        )}
                        <span>{v.color || v.size}</span>
                        {v.size && <span className="opacity-70 text-[10px]">({v.size})</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity Stepper */}
            <div className="space-y-2 pt-2">
              <div className="text-xs font-bold text-stone-900">Order Quantity</div>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-stone-200 rounded-xl bg-stone-50 p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1.5 text-stone-600 hover:text-stone-900 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-xs font-bold text-stone-900 font-mono">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1.5 text-stone-600 hover:text-stone-900 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-xs text-stone-500">
                  Batch: <strong className="font-semibold text-stone-900">{quantity} units</strong>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('custom-quote')}
                className="py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Scissors className="w-4 h-4" />
                <span>Quote With Custom Logo</span>
              </button>

              <a
                href={`https://wa.me/923172868938?text=Hi%20James!%20I%20am%20interested%20in%20ordering%20${quantity}x%20${encodeURIComponent(product.title)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Order on WhatsApp (03172868938)</span>
              </a>
            </div>
          </div>

          {/* Quick Perks */}
          <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2.5 text-xs text-stone-600">
            <div className="flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-amber-700 shrink-0" />
              <span>Fast nationwide shipping (ships same day before 2 PM CT).</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
              <span>Contract-grade thread tolerance with no puckering or stretch distortion.</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Scissors className="w-4 h-4 text-amber-700 shrink-0" />
              <span>Order custom digitizing files matched specifically to this garment.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Specifications & Recommendations */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 space-y-6">
        <div className="flex border-b border-stone-200 gap-6">
          <button
            type="button"
            onClick={() => setActiveTab('specs')}
            className={`pb-3 text-xs font-bold transition cursor-pointer border-b-2 ${
              activeTab === 'specs'
                ? 'border-amber-600 text-amber-700 font-extrabold'
                : 'border-transparent text-stone-500 hover:text-stone-900'
            }`}
          >
            Fabric &amp; Build Specifications
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('embroidery')}
            className={`pb-3 text-xs font-bold transition cursor-pointer border-b-2 ${
              activeTab === 'embroidery'
                ? 'border-amber-600 text-amber-700 font-extrabold'
                : 'border-transparent text-stone-500 hover:text-stone-900'
            }`}
          >
            Embroidery &amp; Digitizing Recommendations
          </button>
        </div>

        {activeTab === 'specs' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-stone-700">
            <div className="space-y-3">
              <h4 className="font-bold text-stone-900 text-sm">Material Details</h4>
              <p className="leading-relaxed text-stone-600">
                {product.fabricSpecs || 'Commercial grade heavy combed cotton & poly blends designed for heavy duty contract decoration.'}
              </p>
              <ul className="space-y-1.5 text-stone-600">
                <li>• Pre-shrunk industrial wash treatment</li>
                <li>• Double-needle coverstitched neck, armholes, and waist</li>
                <li>• Tight knit weave prevents needle deflection and thread skips</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-stone-900 text-sm">Contract Fulfillment</h4>
              <p className="leading-relaxed text-stone-600">
                All blank orders are fulfilled directly from our Dallas, Texas logistics hub. Blind shipping and white-label contract fulfillment available upon request.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'embroidery' && (
          <div className="space-y-4 text-xs text-stone-700">
            <h4 className="font-bold text-stone-900 text-sm">Recommended Machine Settings</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                <div className="font-bold text-stone-900 mb-1">Underlay Density</div>
                <p className="text-stone-600">
                  Full tatami grid with 0.40mm center walk for maximum stabilization without stiffness.
                </p>
              </div>
              <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                <div className="font-bold text-stone-900 mb-1">Recommended Needle</div>
                <p className="text-stone-600">
                  75/11 Ballpoint (Organ or Groz-Beckert) for knitwear; 80/12 Sharp for structured twill caps.
                </p>
              </div>
              <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200">
                <div className="font-bold text-stone-900 mb-1">Stabilizer Backing</div>
                <p className="text-stone-600">
                  2.5 oz - 3.0 oz medium/heavy Cutaway backing with light temporary spray adhesive.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
