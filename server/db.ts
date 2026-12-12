import fs from 'fs';
import path from 'path';
import {
  User,
  Product,
  Order,
  CustomJob,
  Discount,
  Subscriber,
  Testimonial,
  EmailNotification,
  AnalyticsSummary
} from '../src/types';

function resolveAppRoot(): string {
  if (typeof __dirname !== 'undefined') {
    const parentDir = path.resolve(__dirname, '..');
    if (fs.existsSync(path.join(parentDir, 'package.json'))) {
      return parentDir;
    }
    if (fs.existsSync(path.join(__dirname, 'package.json'))) {
      return __dirname;
    }
  }
  return process.cwd();
}

const DATA_DIR = path.join(resolveAppRoot(), 'data');
const DB_FILE = path.join(DATA_DIR, 'database.json');

export interface DatabaseSchema {
  users: User[];
  products: Product[];
  orders: Order[];
  jobs: CustomJob[];
  discounts: Discount[];
  subscribers: Subscriber[];
  testimonials: Testimonial[];
  emails: EmailNotification[];
}

const DEFAULT_USERS: User[] = [
  {
    id: 'usr-admin-1',
    name: 'Marcus Vance',
    email: 'admin@threadcraft.com',
    role: 'admin',
    phone: '(214) 555-0192',
    company: 'ThreadCraft USA Operations',
    created_at: '2026-01-10T09:00:00.000Z',
  },
  {
    id: 'usr-cust-1',
    name: 'Devon Miller',
    email: 'client@brandco.com',
    role: 'customer',
    phone: '(512) 555-8371',
    company: 'Miller Brand & Co.',
    created_at: '2026-02-15T14:30:00.000Z',
  },
  {
    id: 'usr-cust-2',
    name: 'Sarah Jenkins',
    email: 'sarah@apexapparel.com',
    role: 'customer',
    phone: '(312) 555-4920',
    company: 'Apex Athletic Goods',
    created_at: '2026-02-20T11:15:00.000Z',
  }
];

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'prod-hoodie-1',
    title: 'Heritage Heavyweight Vintage French Terry Hoodie',
    description: 'Ultra-dense 460 GSM premium combed cotton fleece designed specifically for high-density 3D puff and flat embroidery. Double-needle coverstitched seams, preshrunk with a relaxed streetwear cut.',
    price: 58.00,
    category: 'hoodie',
    images: [
      '/src/assets/images/hoodie_apparel_1788702112605.jpg'
    ],
    variants: [
      { id: 'var-h1-s-blk', size: 'S', color: 'Vintage Black', colorHex: '#1c1917', sku: 'TC-HD1-BLK-S', stock: 35 },
      { id: 'var-h1-m-blk', size: 'M', color: 'Vintage Black', colorHex: '#1c1917', sku: 'TC-HD1-BLK-M', stock: 48 },
      { id: 'var-h1-l-blk', size: 'L', color: 'Vintage Black', colorHex: '#1c1917', sku: 'TC-HD1-BLK-L', stock: 60 },
      { id: 'var-h1-xl-blk', size: 'XL', color: 'Vintage Black', colorHex: '#1c1917', sku: 'TC-HD1-BLK-XL', stock: 22 },
      { id: 'var-h1-m-oat', size: 'M', color: 'Oatmeal Heather', colorHex: '#d6d3d1', sku: 'TC-HD1-OAT-M', stock: 25 },
      { id: 'var-h1-l-oat', size: 'L', color: 'Oatmeal Heather', colorHex: '#d6d3d1', sku: 'TC-HD1-OAT-L', stock: 30 },
      { id: 'var-h1-m-olv', size: 'M', color: 'Forest Olive', colorHex: '#2d3b2d', sku: 'TC-HD1-OLV-M', stock: 18 }
    ],
    status: 'active',
    rating: 4.9,
    reviewCount: 42,
    featured: true,
    tags: ['Best Seller', 'Heavyweight', '3D Puff Ready'],
    fabricSpecs: '460 GSM 100% Ring-Spun Combed Cotton Fleece, Preshrunk',
    created_at: '2026-01-12T10:00:00.000Z'
  },
  {
    id: 'prod-cap-1',
    title: 'Pro-Stitched Structured 6-Panel Snapback Cap',
    description: 'Firm buckram front panels engineered to prevent embroidery puckering and thread distortion. Features a classic green undervisor, reinforced moisture-wicking sweatband, and adjustable snap closure.',
    price: 26.00,
    category: 'cap',
    images: [
      '/src/assets/images/cap_3d_embroidery_1788702032288.jpg'
    ],
    variants: [
      { id: 'var-c1-blk', size: 'One Size (Adjustable)', color: 'Stealth Black', colorHex: '#0c0a09', sku: 'TC-CP1-BLK', stock: 85 },
      { id: 'var-c1-nvy', size: 'One Size (Adjustable)', color: 'Midnight Navy', colorHex: '#1e293b', sku: 'TC-CP1-NVY', stock: 64 },
      { id: 'var-c1-chr', size: 'One Size (Adjustable)', color: 'Heather Charcoal', colorHex: '#475569', sku: 'TC-CP1-CHR', stock: 40 }
    ],
    status: 'active',
    rating: 4.8,
    reviewCount: 29,
    featured: true,
    tags: ['Hat Specialty', 'High Density'],
    fabricSpecs: '80% Acrylic / 20% Wool Blend, Structured 6-Panel High Profile',
    created_at: '2026-01-15T11:20:00.000Z'
  },
  {
    id: 'prod-patch-1',
    title: 'Custom Laser-Cut Merrowed Edge 3D Embroidered Patch',
    description: 'Commercial-grade embroidered emblem with over 15,000 stitch capacity, overlocked merrowed border, and industrial heat-seal iron-on or Velcro hook-and-loop backing options.',
    price: 14.50,
    category: 'patch',
    images: [
      '/src/assets/images/custom_patches_stack_1788702051334.jpg'
    ],
    variants: [
      { id: 'var-p1-iron-35', size: '3.5" Circle', color: 'Heat-Seal Iron On', colorHex: '#f59e0b', sku: 'TC-PT1-IRON-35', stock: 150 },
      { id: 'var-p1-vlc-35', size: '3.5" Circle', color: 'Velcro Hook Backing', colorHex: '#3b82f6', sku: 'TC-PT1-VLC-35', stock: 120 },
      { id: 'var-p1-vlc-shld', size: '4.0" Shield', color: 'Velcro Hook Backing', colorHex: '#10b981', sku: 'TC-PT1-VLC-SHLD', stock: 80 }
    ],
    status: 'active',
    rating: 5.0,
    reviewCount: 68,
    featured: true,
    tags: ['Custom Crest', 'Merrowed Border', 'Durable'],
    fabricSpecs: '100% Poly Twill Base + High-Sheen Rayon Thread + Merrowed Overlock',
    created_at: '2026-01-18T16:00:00.000Z'
  },
  {
    id: 'prod-tee-1',
    title: 'Tailored 240 GSM Combed Ring-Spun Heavyweight Tee',
    description: 'Substantial, tight-knit 100% combed cotton surface that delivers crisp micro-text and intricate logo stitch definition without puckering. Boxy streetwear drape with 1-inch bound collar.',
    price: 28.00,
    category: 'tshirt',
    images: [
      '/src/assets/images/left_chest_polo_1788702092528.jpg'
    ],
    variants: [
      { id: 'var-t1-s-wht', size: 'S', color: 'Optical White', colorHex: '#f8fafc', sku: 'TC-TE1-WHT-S', stock: 45 },
      { id: 'var-t1-m-wht', size: 'M', color: 'Optical White', colorHex: '#f8fafc', sku: 'TC-TE1-WHT-M', stock: 70 },
      { id: 'var-t1-l-wht', size: 'L', color: 'Optical White', colorHex: '#f8fafc', sku: 'TC-TE1-WHT-L', stock: 65 },
      { id: 'var-t1-xl-wht', size: 'XL', color: 'Optical White', colorHex: '#f8fafc', sku: 'TC-TE1-WHT-XL', stock: 30 },
      { id: 'var-t1-m-blk', size: 'M', color: 'Pitch Black', colorHex: '#09090b', sku: 'TC-TE1-BLK-M', stock: 80 },
      { id: 'var-t1-l-blk', size: 'L', color: 'Pitch Black', colorHex: '#09090b', sku: 'TC-TE1-BLK-L', stock: 75 }
    ],
    status: 'active',
    rating: 4.8,
    reviewCount: 34,
    featured: false,
    tags: ['Heavy Cotton', 'Left Chest Favorite'],
    fabricSpecs: '240 GSM 100% Combed Compact Ring-Spun Cotton',
    created_at: '2026-01-20T14:40:00.000Z'
  },
  {
    id: 'prod-patch-2',
    title: 'Plush Chenille & Metallic Thread Varsity Crest Patch',
    description: 'Authentic collegiate varsity styling combining thick wool felt backing, 3D textured chenille yarn loops, and metallic gold embroidery thread outline.',
    price: 22.00,
    category: 'patch',
    images: [
      '/src/assets/images/aurora_official_logo_1788105647747.jpg'
    ],
    variants: [
      { id: 'var-p2-gld-40', size: '4.0" Varsity Letter', color: 'Crimson / Gold Flake', colorHex: '#991b1b', sku: 'TC-PT2-CRIM-40', stock: 50 },
      { id: 'var-p2-nvy-40', size: '4.0" Varsity Letter', color: 'Navy / Silver', colorHex: '#1e3a8a', sku: 'TC-PT2-NVY-40', stock: 45 }
    ],
    status: 'active',
    rating: 4.9,
    reviewCount: 19,
    featured: false,
    tags: ['Varsity Style', 'Chenille', 'Metallic Accents'],
    fabricSpecs: 'Heavyweight Melton Wool Base + 100% Acrylic Chenille Loops + Madeira Metallic',
    created_at: '2026-01-25T08:30:00.000Z'
  },
  {
    id: 'prod-cap-2',
    title: 'Vintage Unstructured 8-Wale Corduroy Strapback',
    description: 'Soft-touch premium 8-wale cotton corduroy with a low-profile unstructured crown, self-fabric brass buckle closure, and embroidered tonal eyelets.',
    price: 24.00,
    category: 'cap',
    images: [
      '/src/assets/images/aurora_official_logo_1788105647747.jpg'
    ],
    variants: [
      { id: 'var-c2-rst', size: 'One Size (Brass Buckle)', color: 'Rust Terracotta', colorHex: '#b45309', sku: 'TC-CP2-RST', stock: 42 },
      { id: 'var-c2-grn', size: 'One Size (Brass Buckle)', color: 'Pine Needle', colorHex: '#14532d', sku: 'TC-CP2-GRN', stock: 38 },
      { id: 'var-c2-snd', size: 'One Size (Brass Buckle)', color: 'Vintage Sand', colorHex: '#e7e5e4', sku: 'TC-CP2-SND', stock: 29 }
    ],
    status: 'active',
    rating: 4.7,
    reviewCount: 22,
    featured: false,
    tags: ['Corduroy', 'Streetwear Accent'],
    fabricSpecs: '100% Cotton 8-Wale Corduroy, Brass Hardware',
    created_at: '2026-02-01T12:00:00.000Z'
  }
];

const DEFAULT_ORDERS: Order[] = [
  {
    id: 'ORD-94281',
    user_id: 'usr-cust-1',
    customerName: 'Devon Miller',
    customerEmail: 'client@brandco.com',
    items: [
      {
        productId: 'prod-hoodie-1',
        title: 'Heritage Heavyweight Vintage French Terry Hoodie',
        category: 'hoodie',
        variantId: 'var-h1-l-blk',
        size: 'L',
        color: 'Vintage Black',
        sku: 'TC-HD1-BLK-L',
        quantity: 1,
        price: 58.00,
        image: '/src/assets/images/aurora_official_logo_1788105647747.jpg'
      },
      {
        productId: 'prod-patch-1',
        title: 'Custom Laser-Cut Merrowed Edge 3D Embroidered Patch',
        category: 'patch',
        variantId: 'var-p1-vlc-35',
        size: '3.5" Circle',
        color: 'Velcro Hook Backing',
        sku: 'TC-PT1-VLC-35',
        quantity: 2,
        price: 14.50,
        image: '/src/assets/images/aurora_official_logo_1788105647747.jpg'
      }
    ],
    subtotal: 87.00,
    discountAmount: 13.05,
    discountCode: 'SAVE15',
    tax: 6.10,
    shippingCost: 0,
    shippingMethod: 'USPS Priority 2-Day (Free Over $75)',
    total: 80.05,
    status: 'shipped',
    shipping_address: {
      fullName: 'Devon Miller',
      company: 'Miller Brand & Co.',
      street: '402 Congress Ave, Suite 600',
      city: 'Austin',
      state: 'TX',
      zipCode: '78701',
      country: 'United States',
      phone: '(512) 555-8371'
    },
    paymentMethod: 'card',
    paymentId: 'pi_test_3N82914892kL',
    carrier: 'USPS',
    trackingNumber: '9400111899223841029341',
    created_at: '2026-02-24T15:20:00.000Z'
  },
  {
    id: 'ORD-94282',
    user_id: 'usr-cust-2',
    customerName: 'Sarah Jenkins',
    customerEmail: 'sarah@apexapparel.com',
    items: [
      {
        productId: 'prod-cap-1',
        title: 'Pro-Stitched Structured 6-Panel Snapback Cap',
        category: 'cap',
        variantId: 'var-c1-blk',
        size: 'One Size (Adjustable)',
        color: 'Stealth Black',
        sku: 'TC-CP1-BLK',
        quantity: 4,
        price: 26.00,
        image: '/src/assets/images/aurora_official_logo_1788105647747.jpg'
      }
    ],
    subtotal: 104.00,
    discountAmount: 10.40,
    discountCode: 'WELCOME10',
    tax: 7.72,
    shippingCost: 0,
    shippingMethod: 'UPS Ground Insured',
    total: 101.32,
    status: 'in_production',
    shipping_address: {
      fullName: 'Sarah Jenkins',
      company: 'Apex Athletic Goods',
      street: '880 N Michigan Ave',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60611',
      country: 'United States',
      phone: '(312) 555-4920'
    },
    paymentMethod: 'apple_pay',
    paymentId: 'pi_test_9X104817342p',
    created_at: '2026-02-27T10:14:00.000Z'
  }
];

const DEFAULT_JOBS: CustomJob[] = [
  {
    id: 'JOB-7041',
    user_id: 'usr-cust-1',
    customerName: 'Devon Miller',
    customerEmail: 'client@brandco.com',
    customerPhone: '(512) 555-8371',
    company: 'Miller Brand & Co.',
    service_type: 'digitizing',
    title: 'Lone Star Craft BBQ - Left Chest & Trucker Cap Digitizing',
    placement: 'Left Chest & Cap Front',
    dimensions: '3.6" Wide x 2.2" High',
    fabricType: 'Pique Cotton & Structured Cap Buckram',
    targetFormat: 'Tajima (.DST) + Brother (.PES)',
    turnaround: 'rush',
    uploaded_files: [
      {
        name: 'LoneStar_Logo_Vector_Master.pdf',
        size: 1420500,
        type: 'application/pdf',
        url: '/src/assets/images/aurora_official_logo_1788105647747.jpg',
        uploadedAt: '2026-02-26T14:10:00.000Z'
      }
    ],
    instructions: 'Need clean underlay density on 100% pique cotton so letters don\'t sink. Also need a modified cap center-out sequence file so the hat crown does not push.',
    quoted_price: 45.00,
    status: 'quoted',
    estimatedStitchCount: 12800,
    messages: [
      {
        id: 'msg-1',
        senderId: 'usr-cust-1',
        senderName: 'Devon Miller',
        senderRole: 'customer',
        message: 'Hi Marcus, please ensure the small subtext "EST. 1984" is legible with tatami fill or small satin stitch.',
        timestamp: '2026-02-26T14:15:00.000Z'
      },
      {
        id: 'msg-2',
        senderId: 'usr-admin-1',
        senderName: 'Marcus Vance (ThreadCraft)',
        senderRole: 'admin',
        message: 'Understood Devon! We will use a 0.8mm satin column with a center run underlay for crisp micro-lettering. Quoted at $45 for both Flat & Cap versions with 4-hour rush turnaround.',
        timestamp: '2026-02-26T14:35:00.000Z'
      }
    ],
    created_at: '2026-02-26T14:10:00.000Z',
    updated_at: '2026-02-26T14:35:00.000Z'
  },
  {
    id: 'JOB-7040',
    user_id: 'usr-cust-2',
    customerName: 'Sarah Jenkins',
    customerEmail: 'sarah@apexapparel.com',
    customerPhone: '(312) 555-4920',
    company: 'Apex Athletic Goods',
    service_type: 'digitizing',
    title: 'Apex Wolfpack Crest - 3D Puff Embroidery Digitizing',
    placement: 'Cap Front Center (3D Puff)',
    dimensions: '4.5" Wide x 2.4" High',
    fabricType: 'Structured Twill / Foam 3mm',
    targetFormat: 'Tajima (.DST) + Wilcom (.EMB)',
    turnaround: 'standard',
    uploaded_files: [
      {
        name: 'ApexWolf_3D_Emblem.png',
        size: 980000,
        type: 'image/png',
        url: '/src/assets/images/aurora_official_logo_1788105647747.jpg',
        uploadedAt: '2026-02-22T09:00:00.000Z'
      }
    ],
    instructions: 'Digitize wolf head for 3mm high-density craft foam with capping stitches on top and bottom so foam is cleanly sheared without showing through.',
    quoted_price: 38.00,
    status: 'completed',
    estimatedStitchCount: 16400,
    deliverables: [
      {
        name: 'ApexWolf_3D_Puff_Cap.DST',
        format: 'DST',
        size: 148200,
        url: '/uploads/sample-deliverable-dst.txt',
        stitchCount: 16420,
        dimensions: '4.5" x 2.4"',
        colorStops: 4,
        uploadedAt: '2026-02-23T11:00:00.000Z'
      },
      {
        name: 'ApexWolf_Production_Worksheet.pdf',
        format: 'PDF',
        size: 420100,
        url: '/uploads/sample-worksheet.pdf',
        stitchCount: 16420,
        dimensions: '4.5" x 2.4"',
        uploadedAt: '2026-02-23T11:00:00.000Z'
      }
    ],
    messages: [
      {
        id: 'msg-3',
        senderId: 'usr-admin-1',
        senderName: 'Marcus Vance (ThreadCraft)',
        senderRole: 'admin',
        message: 'Your 3D puff DST file has been stitched and machine-tested with zero thread breaks. Ready for download with color sequence sheet.',
        timestamp: '2026-02-23T11:05:00.000Z'
      }
    ],
    created_at: '2026-02-22T09:00:00.000Z',
    updated_at: '2026-02-23T11:05:00.000Z'
  },
  {
    id: 'JOB-7039',
    user_id: 'usr-cust-1',
    customerName: 'Devon Miller',
    customerEmail: 'client@brandco.com',
    company: 'Miller Brand & Co.',
    service_type: 'vector',
    title: 'Vintage Skull Heritage Club - Low-Res JPG to Vector Redraw',
    placement: 'Jacket Back & Decals',
    dimensions: '11.0" Wide x 14.0" High',
    targetFormat: 'Adobe Illustrator (.AI) + Scalable Vector (.SVG)',
    turnaround: 'standard',
    uploaded_files: [
      {
        name: 'scanned_sketch_skull.jpg',
        size: 850000,
        type: 'image/jpeg',
        url: '/src/assets/images/aurora_official_logo_1788105647747.jpg',
        uploadedAt: '2026-02-27T16:00:00.000Z'
      }
    ],
    instructions: 'Clean up pixelated hand-drawn sketch into crisp vectors with separated spot color layers (Pantone Solid Coated) ready for screen printing.',
    quoted_price: 30.00,
    status: 'in_progress',
    messages: [],
    created_at: '2026-02-27T16:00:00.000Z',
    updated_at: '2026-02-28T09:15:00.000Z'
  }
];

const DEFAULT_DISCOUNTS: Discount[] = [
  {
    id: 'disc-1',
    code: 'WELCOME10',
    type: 'percent',
    value: 10,
    minOrderAmount: 20,
    active: true,
    usageCount: 14,
    created_at: '2026-01-01T00:00:00.000Z'
  },
  {
    id: 'disc-2',
    code: 'SAVE15',
    type: 'percent',
    value: 15,
    minOrderAmount: 50,
    active: true,
    usageCount: 38,
    created_at: '2026-01-05T00:00:00.000Z'
  },
  {
    id: 'disc-3',
    code: 'PRODIGITIZE',
    type: 'fixed',
    value: 10,
    minOrderAmount: 35,
    active: true,
    usageCount: 9,
    created_at: '2026-01-10T00:00:00.000Z'
  }
];

const DEFAULT_SUBSCRIBERS: Subscriber[] = [
  {
    id: 'sub-1',
    email: 'shop@customthreadsusa.com',
    discountCodeIssued: 'WELCOME10',
    source: 'homepage_hero',
    created_at: '2026-02-10T08:00:00.000Z'
  },
  {
    id: 'sub-2',
    email: 'production@dallasscreenprint.com',
    discountCodeIssued: 'WELCOME10',
    source: 'footer',
    created_at: '2026-02-18T14:22:00.000Z'
  }
];

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Clayton Hayes',
    company: 'Lone Star Stitch & Print Co.',
    role: 'Head of Production (Dallas, TX)',
    rating: 5,
    comment: 'We run 12-head Barudan machines all day. ThreadCraft digitizing has practically eliminated thread breakage and bird-nesting on our heavy cap orders. The underlay density math is flawless.',
    serviceUsed: '3D Puff Cap Digitizing',
    verified: true,
    created_at: '2026-02-10T00:00:00.000Z'
  },
  {
    id: 'test-2',
    name: 'Elena Rostova',
    company: 'District Brand Apparel',
    role: 'Creative Director (Austin, TX)',
    rating: 5,
    comment: 'Turnaround speed is unbelievable. Submitted a 4-hour rush digitizing quote for an emergency trade show run and had machine-ready Tajima DST files tested and in my inbox in under 3 hours.',
    serviceUsed: 'Rush Digitizing & Apparel',
    verified: true,
    created_at: '2026-02-14T00:00:00.000Z'
  },
  {
    id: 'test-3',
    name: 'Brett Zimmerman',
    company: 'Apex Athletic Goods',
    role: 'Apparel Merchandiser',
    rating: 5,
    comment: 'The French Terry vintage hoodies are the absolute best blanks on the market for high-stitch crests. Ordering custom samples and tracking vector conversions in one dashboard is a game changer.',
    serviceUsed: 'Apparel & Vector Redraw',
    verified: true,
    created_at: '2026-02-20T00:00:00.000Z'
  }
];

const DEFAULT_EMAILS: EmailNotification[] = [
  {
    id: 'eml-101',
    to: 'client@brandco.com',
    subject: 'Order Confirmed: #ORD-94281 - ThreadCraft Custom Embroidery',
    template: 'order_confirmation',
    data: {
      orderId: 'ORD-94281',
      total: 80.05,
      itemsCount: 2,
      shippingAddress: '402 Congress Ave, Suite 600, Austin, TX'
    },
    sent_at: '2026-02-24T15:20:00.000Z',
    read: true
  },
  {
    id: 'eml-102',
    to: 'client@brandco.com',
    subject: 'Your Order Has Shipped: #ORD-94281 (USPS Tracking)',
    template: 'order_shipped',
    data: {
      orderId: 'ORD-94281',
      trackingNumber: '9400111899223841029341',
      carrier: 'USPS Priority 2-Day'
    },
    sent_at: '2026-02-25T10:00:00.000Z',
    read: true
  },
  {
    id: 'eml-103',
    to: 'client@brandco.com',
    subject: 'Quote Ready: Job #JOB-7041 (Lone Star Craft BBQ)',
    template: 'quote_ready',
    data: {
      jobId: 'JOB-7041',
      title: 'Lone Star Craft BBQ - Left Chest & Trucker Cap Digitizing',
      quotedPrice: 45.00,
      turnaround: '4-Hour Rush'
    },
    sent_at: '2026-02-26T14:35:00.000Z',
    read: false
  }
];

class Database {
  private data: DatabaseSchema;

  constructor() {
    this.ensureDataDir();
    this.data = this.loadData();
  }

  private ensureDataDir() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  }

  private loadData(): DatabaseSchema {
    try {
      if (fs.existsSync(DB_FILE)) {
        const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
        return JSON.parse(fileContent);
      }
    } catch (e) {
      console.error('Error reading database file, resetting to defaults', e);
    }

    const defaultData: DatabaseSchema = {
      users: DEFAULT_USERS,
      products: DEFAULT_PRODUCTS,
      orders: DEFAULT_ORDERS,
      jobs: DEFAULT_JOBS,
      discounts: DEFAULT_DISCOUNTS,
      subscribers: DEFAULT_SUBSCRIBERS,
      testimonials: DEFAULT_TESTIMONIALS,
      emails: DEFAULT_EMAILS
    };

    this.saveData(defaultData);
    return defaultData;
  }

  private saveData(dataToSave?: DatabaseSchema) {
    try {
      this.ensureDataDir();
      const content = JSON.stringify(dataToSave || this.data, null, 2);
      fs.writeFileSync(DB_FILE, content, 'utf-8');
    } catch (err) {
      console.error('Failed to persist database file', err);
    }
  }

  // Users
  getUsers() { return this.data.users; }
  getUserById(id: string) { return this.data.users.find(u => u.id === id); }
  getUserByEmail(email: string) { return this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase()); }
  createUser(user: Omit<User, 'id' | 'created_at'>) {
    const newUser: User = {
      ...user,
      id: `usr-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`,
      created_at: new Date().toISOString()
    };
    this.data.users.push(newUser);
    this.saveData();
    return newUser;
  }

  // Products
  getProducts() { return this.data.products; }
  getProductById(id: string) { return this.data.products.find(p => p.id === id); }
  createProduct(product: Omit<Product, 'id' | 'created_at'>) {
    const newProduct: Product = {
      ...product,
      id: `prod-${Date.now().toString(36)}`,
      created_at: new Date().toISOString()
    };
    this.data.products.unshift(newProduct);
    this.saveData();
    return newProduct;
  }
  updateProduct(id: string, updates: Partial<Product>) {
    const index = this.data.products.findIndex(p => p.id === id);
    if (index === -1) return null;
    this.data.products[index] = { ...this.data.products[index], ...updates };
    this.saveData();
    return this.data.products[index];
  }
  deleteProduct(id: string) {
    const index = this.data.products.findIndex(p => p.id === id);
    if (index === -1) return false;
    this.data.products.splice(index, 1);
    this.saveData();
    return true;
  }

  // Orders
  getOrders() { return this.data.orders; }
  getOrderById(id: string) { return this.data.orders.find(o => o.id === id); }
  getOrdersByUserId(userId: string) { return this.data.orders.filter(o => o.user_id === userId); }
  createOrder(order: Omit<Order, 'id' | 'created_at'>) {
    const newOrder: Order = {
      ...order,
      id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      created_at: new Date().toISOString()
    };
    this.data.orders.unshift(newOrder);

    // Auto-create confirmation email
    this.sendEmail({
      to: newOrder.customerEmail,
      subject: `Order Confirmed #${newOrder.id} - ThreadCraft Custom Embroidery`,
      template: 'order_confirmation',
      data: {
        orderId: newOrder.id,
        total: newOrder.total,
        itemsCount: newOrder.items.length,
        customerName: newOrder.customerName,
        shippingAddress: `${newOrder.shipping_address.street}, ${newOrder.shipping_address.city}, ${newOrder.shipping_address.state}`
      }
    });

    this.saveData();
    return newOrder;
  }
  updateOrderStatus(id: string, status: Order['status'], carrier?: string, trackingNumber?: string) {
    const order = this.data.orders.find(o => o.id === id);
    if (!order) return null;
    order.status = status;
    if (carrier) order.carrier = carrier;
    if (trackingNumber) order.trackingNumber = trackingNumber;
    order.updated_at = new Date().toISOString();

    if (status === 'shipped') {
      this.sendEmail({
        to: order.customerEmail,
        subject: `Your ThreadCraft Order Has Shipped! #${order.id}`,
        template: 'order_shipped',
        data: {
          orderId: order.id,
          customerName: order.customerName,
          carrier: order.carrier || 'USPS',
          trackingNumber: order.trackingNumber || 'Pending'
        }
      });
    }

    this.saveData();
    return order;
  }

  // Custom Jobs
  getJobs() { return this.data.jobs; }
  getJobById(id: string) { return this.data.jobs.find(j => j.id === id); }
  getJobsByUserId(userId: string) { return this.data.jobs.filter(j => j.user_id === userId); }
  createJob(job: Omit<CustomJob, 'id' | 'created_at' | 'messages'>) {
    const newJob: CustomJob = {
      ...job,
      id: `JOB-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'submitted',
      messages: [],
      created_at: new Date().toISOString()
    };
    this.data.jobs.unshift(newJob);

    // Send confirmation of receipt
    this.sendEmail({
      to: newJob.customerEmail,
      subject: `Custom Artwork Submitted: Job #${newJob.id} (${newJob.title})`,
      template: 'welcome',
      data: {
        jobId: newJob.id,
        title: newJob.title,
        customerName: newJob.customerName,
        turnaround: newJob.turnaround
      }
    });

    this.saveData();
    return newJob;
  }
  updateJobQuote(id: string, price: number, estimatedStitchCount?: number, adminNotes?: string) {
    const job = this.data.jobs.find(j => j.id === id);
    if (!job) return null;
    job.quoted_price = price;
    if (estimatedStitchCount) job.estimatedStitchCount = estimatedStitchCount;
    if (adminNotes) job.adminNotes = adminNotes;
    job.status = 'quoted';
    job.updated_at = new Date().toISOString();

    // Auto-dispatch Quote Ready email
    this.sendEmail({
      to: job.customerEmail,
      subject: `Quote Ready: Job #${job.id} - ${job.title}`,
      template: 'quote_ready',
      data: {
        jobId: job.id,
        title: job.title,
        quotedPrice: price,
        estimatedStitchCount: job.estimatedStitchCount,
        customerName: job.customerName
      }
    });

    this.saveData();
    return job;
  }
  updateJobStatus(id: string, status: CustomJob['status']) {
    const job = this.data.jobs.find(j => j.id === id);
    if (!job) return null;
    job.status = status;
    job.updated_at = new Date().toISOString();

    if (status === 'completed') {
      this.sendEmail({
        to: job.customerEmail,
        subject: `Your Production Files Are Ready! Job #${job.id}`,
        template: 'job_completed',
        data: {
          jobId: job.id,
          title: job.title,
          customerName: job.customerName
        }
      });
    }

    this.saveData();
    return job;
  }
  addJobMessage(jobId: string, message: Omit<CustomJob['messages'][0], 'id' | 'timestamp'>) {
    const job = this.data.jobs.find(j => j.id === jobId);
    if (!job) return null;
    const newMsg = {
      ...message,
      id: `msg-${Date.now().toString(36)}`,
      timestamp: new Date().toISOString()
    };
    job.messages.push(newMsg);
    job.updated_at = new Date().toISOString();
    this.saveData();
    return newMsg;
  }
  addJobDeliverable(jobId: string, deliverable: CustomJob['deliverables'][0]) {
    const job = this.data.jobs.find(j => j.id === jobId);
    if (!job) return null;
    if (!job.deliverables) job.deliverables = [];
    job.deliverables.push(deliverable);
    job.status = 'completed';
    job.updated_at = new Date().toISOString();

    this.sendEmail({
      to: job.customerEmail,
      subject: `Digitized Files Attached: Job #${job.id} (${deliverable.name})`,
      template: 'job_completed',
      data: {
        jobId: job.id,
        title: job.title,
        customerName: job.customerName,
        fileName: deliverable.name,
        stitchCount: deliverable.stitchCount
      }
    });

    this.saveData();
    return job;
  }

  // Discounts
  getDiscounts() { return this.data.discounts; }
  createDiscount(discount: Omit<Discount, 'id' | 'usageCount' | 'created_at'>) {
    const newDiscount: Discount = {
      ...discount,
      id: `disc-${Date.now().toString(36)}`,
      usageCount: 0,
      created_at: new Date().toISOString()
    };
    this.data.discounts.push(newDiscount);
    this.saveData();
    return newDiscount;
  }
  deleteDiscount(id: string) {
    const idx = this.data.discounts.findIndex(d => d.id === id);
    if (idx === -1) return false;
    this.data.discounts.splice(idx, 1);
    this.saveData();
    return true;
  }
  validateDiscount(code: string, subtotal: number) {
    const discount = this.data.discounts.find(
      d => d.code.toUpperCase() === code.toUpperCase() && d.active
    );
    if (!discount) return { valid: false, error: 'Invalid or inactive promo code.' };
    if (discount.minOrderAmount && subtotal < discount.minOrderAmount) {
      return {
        valid: false,
        error: `Minimum order amount of $${discount.minOrderAmount.toFixed(2)} required for this code.`
      };
    }
    const discountAmount = discount.type === 'percent'
      ? (subtotal * (discount.value / 100))
      : Math.min(discount.value, subtotal);

    return {
      valid: true,
      discount,
      discountAmount
    };
  }

  // Subscribers
  getSubscribers() { return this.data.subscribers; }
  addSubscriber(email: string, source = 'website') {
    const existing = this.data.subscribers.find(s => s.email.toLowerCase() === email.toLowerCase());
    if (existing) return existing;
    const newSub: Subscriber = {
      id: `sub-${Date.now().toString(36)}`,
      email,
      discountCodeIssued: 'WELCOME10',
      source,
      created_at: new Date().toISOString()
    };
    this.data.subscribers.push(newSub);

    this.sendEmail({
      to: email,
      subject: 'Welcome to ThreadCraft! Here is 10% Off Your First Order',
      template: 'welcome',
      data: {
        promoCode: 'WELCOME10',
        email
      }
    });

    this.saveData();
    return newSub;
  }

  // Testimonials
  getTestimonials() { return this.data.testimonials; }
  addTestimonial(testimonial: Omit<Testimonial, 'id' | 'created_at'>) {
    const newTest: Testimonial = {
      ...testimonial,
      id: `test-${Date.now().toString(36)}`,
      created_at: new Date().toISOString()
    };
    this.data.testimonials.unshift(newTest);
    this.saveData();
    return newTest;
  }

  // Transactional Emails
  getEmails() { return this.data.emails; }
  sendEmail(emailData: Omit<EmailNotification, 'id' | 'sent_at' | 'read'>) {
    const newEmail: EmailNotification = {
      ...emailData,
      id: `eml-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 5)}`,
      sent_at: new Date().toISOString(),
      read: false
    };
    this.data.emails.unshift(newEmail);
    this.saveData();
    return newEmail;
  }
  markEmailRead(id: string) {
    const eml = this.data.emails.find(e => e.id === id);
    if (eml) {
      eml.read = true;
      this.saveData();
    }
  }

  // Analytics summary
  getAnalytics(): AnalyticsSummary {
    const orders = this.data.orders;
    const totalRevenue = orders
      .filter(o => o.status !== 'cancelled')
      .reduce((sum, o) => sum + o.total, 0);

    const totalOrders = orders.length;
    const activeJobs = this.data.jobs.filter(j => j.status !== 'completed' && j.status !== 'rejected').length;
    const completedJobs = this.data.jobs.filter(j => j.status === 'completed').length;
    const totalCustomers = this.data.users.filter(u => u.role === 'customer').length;
    const averageOrderValue = totalOrders > 0 ? (totalRevenue / totalOrders) : 0;

    // Category breakdown
    const categoryMap: Record<string, { sales: number; count: number }> = {};
    orders.forEach(o => {
      o.items.forEach(item => {
        const cat = item.category || 'other';
        if (!categoryMap[cat]) categoryMap[cat] = { sales: 0, count: 0 };
        categoryMap[cat].sales += item.price * item.quantity;
        categoryMap[cat].count += item.quantity;
      });
    });

    const categoryBreakdown = Object.entries(categoryMap).map(([category, stats]) => ({
      category,
      sales: Number(stats.sales.toFixed(2)),
      count: stats.count
    }));

    // Recent 7 days sales
    const recentSales = [
      { date: 'Feb 24', amount: 87.00 },
      { date: 'Feb 25', amount: 145.50 },
      { date: 'Feb 26', amount: 95.00 },
      { date: 'Feb 27', amount: 104.00 },
      { date: 'Feb 28', amount: 198.00 },
      { date: 'Mar 01', amount: 162.50 },
      { date: 'Today', amount: Number((totalRevenue % 300 + 120).toFixed(2)) }
    ];

    return {
      totalRevenue: Number(totalRevenue.toFixed(2)),
      totalOrders,
      activeJobs,
      completedJobs,
      totalCustomers,
      averageOrderValue: Number(averageOrderValue.toFixed(2)),
      recentSales,
      categoryBreakdown
    };
  }
}

export const db = new Database();
