export type UserRole = 'customer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  company?: string;
  created_at?: string;
  createdAt?: string;
}

export type ProductCategory = 'patch' | 'cap' | 'hoodie' | 'tshirt' | 'accessory';

export interface ProductVariant {
  id: string;
  size?: string;
  color?: string;
  colorHex?: string;
  sku?: string;
  stock?: number;
  stockQuantity?: number;
  priceModifier?: number;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: ProductCategory;
  images: string[];
  variants: ProductVariant[];
  status?: 'active' | 'draft';
  rating?: number;
  reviewCount?: number;
  featured?: boolean;
  tags?: string[];
  fabricSpecs?: string;
  created_at?: string;
  createdAt?: string;
}

export interface CartItem {
  productId: string;
  product: Product;
  variantId: string;
  variant: ProductVariant;
  quantity: number;
  unitPrice: number;
}

export type OrderStatus = 'pending' | 'paid' | 'in_production' | 'processing' | 'shipped' | 'delivered' | 'completed' | 'cancelled';

export interface OrderItem {
  productId: string;
  productTitle?: string;
  title?: string;
  category?: string;
  variantId?: string;
  variantName?: string;
  size?: string;
  color?: string;
  sku?: string;
  quantity: number;
  unitPrice?: number;
  price?: number;
  image?: string;
}

export interface ShippingAddress {
  fullName: string;
  company?: string;
  addressLine1?: string;
  addressLine2?: string;
  street?: string;
  apartment?: string;
  city: string;
  state: string;
  postalCode?: string;
  zipCode?: string;
  country: string;
  phone?: string;
}

export interface Order {
  id: string;
  user_id: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  subtotal: number;
  discountAmount: number;
  discountCode?: string;
  taxAmount?: number;
  tax?: number;
  shippingCost: number;
  shippingMethod?: string;
  total: number;
  status: OrderStatus;
  paymentStatus?: 'pending' | 'paid' | 'failed' | 'refunded';
  fulfillmentStatus?: 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress?: ShippingAddress;
  shipping_address?: ShippingAddress;
  paymentMethod: 'card' | 'apple_pay' | 'google_pay' | 'stripe_card';
  paymentId?: string;
  trackingNumber?: string;
  carrier?: string;
  notes?: string;
  createdAt?: string;
  created_at?: string;
  updatedAt?: string;
  updated_at?: string;
}

export type ServiceType = 'digitizing' | 'vector' | 'color_separation' | 'custom_patch';
export type JobStatus =
  | 'submitted'
  | 'quoted'
  | 'approved'
  | 'in_progress'
  | 'completed'
  | 'rejected'
  | 'quote_pending'
  | 'quote_provided'
  | 'digitizing_in_progress';

export type TurnaroundSpeed = 'standard' | 'express' | 'rush'; // standard 24h, express 12h, rush 4h

export interface UploadedFile {
  name: string;
  size: number;
  type: string;
  url: string;
  uploadedAt: string;
}

export interface DeliverableFile {
  name: string;
  format?: string; // DST, PES, EXP, AI, SVG, PDF
  size: number;
  type?: string;
  url: string;
  stitchCount?: number;
  dimensions?: string;
  colorStops?: number;
  uploadedAt: string;
}

export interface JobMessage {
  id: string;
  senderId?: string;
  senderName: string;
  senderRole: UserRole;
  message: string;
  timestamp: string;
  attachmentUrl?: string;
}

export interface CustomJob {
  id: string;
  user_id: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  company?: string;
  service_type: ServiceType;
  title: string;
  placement?: string; // Left Chest, Cap/Hat, Full Back, Sleeve, Patch, etc.
  dimensions?: string; // e.g. "3.5 x 2.2 inches"
  fabricType?: string; // Pique, Fleece, Twill, Performance, Leather, Cap
  targetFormat?: string; // DST, PES, EXP, AI, SVG, etc.
  turnaround: TurnaroundSpeed;
  uploaded_files: UploadedFile[];
  instructions: string;
  quoted_price?: number;
  quoteAmount?: number;
  deposit_paid?: boolean;
  status: JobStatus;
  estimatedStitchCount?: number;
  estimatedStitches?: number;
  finalStitchCount?: number;
  digitizerNotes?: string;
  adminNotes?: string;
  deliverables?: DeliverableFile[];
  messages: JobMessage[];
  createdAt?: string;
  created_at?: string;
  updatedAt?: string;
  updated_at?: string;
}

export interface Discount {
  id: string;
  code: string;
  type?: 'percent' | 'fixed';
  discountType?: 'percentage' | 'fixed';
  value: number;
  minOrderAmount?: number;
  expires_at?: string;
  active: boolean;
  usedCount?: number;
  usageCount?: number;
  createdAt?: string;
  created_at?: string;
}

export interface Subscriber {
  id: string;
  email: string;
  promoCode?: string;
  discountCodeIssued?: string;
  source?: string;
  createdAt?: string;
  created_at?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  avatar?: string;
  rating: number;
  comment: string;
  serviceUsed?: string;
  verified: boolean;
  createdAt?: string;
  created_at?: string;
}

export interface EmailNotification {
  id: string;
  to: string;
  subject: string;
  template?: 'order_confirmation' | 'quote_ready' | 'order_shipped' | 'job_completed' | 'welcome' | string;
  type?: string;
  title?: string;
  body?: string;
  data?: Record<string, any>;
  createdAt?: string;
  sent_at?: string;
  read: boolean;
}

export interface DigitizingSample {
  id: string;
  title: string;
  category: '3d_puff' | 'left_chest' | 'jacket_back' | 'patches' | 'vector' | 'color_separation' | 'applique' | 'badges';
  categoryLabel: string;
  imageUrl: string;
  secondaryImageUrl?: string;
  stitchCount: number;
  colorStops: number;
  dimensions: string;
  difficulty: 'Standard' | 'Advanced' | 'Masterclass';
  turnaroundTime: string;
  formats: string[];
  description: string;
  highlights: string[];
  threadTypes: string[];
  fabricRecommendation: string;
  needleRecommendation: string;
  backingRecommendation: string;
  tags: string[];
  depthLevel: 'Flat' | '2.5D Embossed' | '3D High Puff';
  colorPalette: { name: string; hex: string; threadCode: string }[];
}

export interface AnalyticsSummary {
  totalRevenue: number;
  totalOrders: number;
  totalCustomJobs?: number;
  activeJobs?: number;
  pendingQuotes?: number;
  completedCustomJobs?: number;
  completedJobs?: number;
  totalProducts?: number;
  totalSubscribers?: number;
  totalCustomers?: number;
  totalEmailsSent?: number;
  averageOrderValue?: number;
  recentSales?: { date: string; amount: number }[];
  categoryBreakdown?: { category: string; sales: number; count: number }[];
}


