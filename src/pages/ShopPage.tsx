import React, { useState, useEffect } from 'react';
import { Product, ProductCategory } from '../types';
import { api } from '../services/api';
import { useNotification } from '../context/NotificationContext';
import {
  ShoppingBag,
  Search,
  Filter,
  Star,
  Eye,
  Check,
  ChevronDown,
  ArrowUpDown,
  Scissors,
  Phone
} from 'lucide-react';

interface ShopPageProps {
  initialCategory?: string;
  onNavigate: (view: string, param?: string) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({ initialCategory, onNavigate }) => {
  const { showToast } = useNotification();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'price_desc' | 'rating'>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(100);

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const list = await api.getProducts({
          category: selectedCategory === 'all' ? undefined : selectedCategory,
          search: searchQuery || undefined
        });
        setProducts(list);
      } catch (err) {
        console.error('Failed to load products', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [selectedCategory, searchQuery]);

  // Client filtering and sorting
  const filteredProducts = products
    .sort((a, b) => {
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });

  const categories: { id: string; label: string; count?: number }[] = [
    { id: 'all', label: 'All Products' },
    { id: 'patch', label: 'Custom Patches' },
    { id: 'cap', label: 'Structured Caps' },
    { id: 'hoodie', label: 'French Terry Hoodies' },
    { id: 'tshirt', label: 'Heavyweight Tees' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 pb-24">
      {/* Header & Page Title */}
      <div className="border-b border-stone-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-amber-700">Contract Ready Apparel &amp; Blanks</span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-stone-900 mt-1">
            Shop Blanks &amp; Patches
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 mt-1">
            Engineered specifically for flat and 3D puff embroidery with maximum thread stability.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-3 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products, fabrics..."
            className="w-full bg-white border border-stone-200 rounded-xl pl-9 pr-4 py-2.5 text-xs text-stone-900 focus:outline-hidden focus:border-amber-600"
          />
        </div>
      </div>

      {/* Main Layout: Filters + Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* Filter Sidebar */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-6">
          {/* Category Filter */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-amber-700" />
              <span>Categories</span>
            </h3>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center justify-between ${
                    selectedCategory === cat.id
                      ? 'bg-amber-100 text-amber-900 border border-amber-300/60'
                      : 'text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  <span>{cat.label}</span>
                  {selectedCategory === cat.id && <Check className="w-3.5 h-3.5 text-amber-700" />}
                </button>
              ))}
            </div>
          </div>

          {/* Sort By Dropdown */}
          <div className="space-y-2 pt-4 border-t border-stone-200">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-900 block">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs text-stone-800 font-medium focus:outline-hidden focus:border-amber-600 cursor-pointer"
            >
              <option value="featured">Featured / Best Sellers</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {/* Trust callout in sidebar */}
          <div className="p-3.5 bg-amber-50/60 rounded-xl border border-amber-200/50 text-[11px] text-amber-950 space-y-1">
            <div className="font-bold flex items-center gap-1">
              <Scissors className="w-3.5 h-3.5 text-amber-700" />
              <span>Need custom embroidery on these?</span>
            </div>
            <p className="text-amber-800 text-[10px]">
              You can order blank apparel or upload custom artwork for complete embroidery decorating.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('custom-quote')}
              className="mt-1 text-[11px] font-bold text-amber-800 underline block"
            >
              Get Custom Quote →
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="text-center py-20 text-stone-500 font-medium">
              Loading catalog items...
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-stone-200 p-12 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 text-stone-300 mx-auto" />
              <h3 className="font-bold text-base text-stone-800">No products match your filters</h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Try resetting your search query or selecting another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 bg-stone-900 text-amber-400 rounded-xl text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((prod) => {
                const firstVariant = prod.variants[0];
                return (
                  <div
                    key={prod.id}
                    className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col group"
                  >
                    <div className="relative aspect-4/3 overflow-hidden bg-stone-100">
                      <img
                        src={prod.images[0]}
                        alt={prod.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      {prod.featured && (
                        <span className="absolute top-3 left-3 bg-amber-500 text-stone-950 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shadow-xs">
                          Popular
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => onNavigate('product-detail', prod.id)}
                        className="absolute top-3 right-3 p-2 bg-white/90 rounded-full text-stone-700 hover:text-stone-900 shadow-xs hover:bg-white transition cursor-pointer"
                        title="View details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                          <span className="uppercase font-semibold tracking-wider">{prod.category}</span>
                          <div className="flex items-center gap-1 text-amber-500 font-bold">
                            <Star className="w-3.5 h-3.5 fill-amber-400" />
                            <span>{prod.rating || 4.9}</span>
                            <span className="text-stone-400 text-[10px]">({prod.reviewCount || 12})</span>
                          </div>
                        </div>

                        <h3
                          onClick={() => onNavigate('product-detail', prod.id)}
                          className="font-display font-bold text-sm text-stone-900 hover:text-amber-700 transition cursor-pointer line-clamp-1"
                        >
                          {prod.title}
                        </h3>

                        <p className="text-xs text-stone-500 line-clamp-2 mt-1">
                          {prod.description}
                        </p>

                        {/* Variant preview swatches */}
                        {prod.variants.length > 1 && (
                          <div className="flex items-center gap-1.5 mt-2.5">
                            {prod.variants.slice(0, 4).map((v) => (
                              <span
                                key={v.id}
                                className="w-3.5 h-3.5 rounded-full border border-stone-300"
                                style={{ backgroundColor: v.colorHex || '#ccc' }}
                                title={v.color || v.size}
                              ></span>
                            ))}
                            {prod.variants.length > 4 && (
                              <span className="text-[10px] text-stone-400 font-medium">
                                +{prod.variants.length - 4}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onNavigate('product-detail', prod.id)}
                          className="px-3 py-1.5 rounded-xl border border-stone-200 hover:bg-stone-100 text-stone-700 text-xs font-semibold transition cursor-pointer"
                        >
                          Specs
                        </button>

                        <a
                          href={`https://wa.me/923172868938?text=${encodeURIComponent(`Hi James! I would like to order "${prod.title}" blanks on WhatsApp.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Order on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
