import dotenv from 'dotenv';
import express from 'express';
import path from 'path';
import fs from 'fs';
import multer from 'multer';
import { db } from './server/db.js';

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

const APP_ROOT = resolveAppRoot();
dotenv.config({ path: path.join(APP_ROOT, '.env') });
dotenv.config();
const app = express();
app.set('trust proxy', 1);
const PORT = process.env.PORT || 3000;

// Resolve directories
const UPLOADS_DIR = path.join(APP_ROOT, 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Create sample deliverable files for demonstration
const sampleDstPath = path.join(UPLOADS_DIR, 'sample-deliverable-dst.txt');
if (!fs.existsSync(sampleDstPath)) {
  fs.writeFileSync(sampleDstPath, 'TAJIMA EMBROIDERY FORMAT FILE [DST DATA]\nStitch Count: 16,420\nColor Sequence:\n1. Madeira Classic Rayon #1000 (Black Underlay)\n2. Madeira Rayon #1147 (Crimson Satin)\n3. Madeira Metallic #40 (Gold Border)\nDensity: 0.40mm | Center-Out Cap Sequence Ready');
}

const samplePdfPath = path.join(UPLOADS_DIR, 'sample-worksheet.pdf');
if (!fs.existsSync(samplePdfPath)) {
  fs.writeFileSync(samplePdfPath, 'THREADCRAFT USA PRODUCTION WORKSHEET\nJob: Apex Wolfpack Crest 3D Puff\nMachine: Tajima 8-Head\nNeedle: 75/11 Ballpoint\nBacking: 3.0oz Heavyweight Cutaway + 3mm High Density Puff Foam');
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const sanitizedName = file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_');
    cb(null, `${Date.now()}-${sanitizedName}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB
});

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use('/uploads', express.static(UPLOADS_DIR));

// Simple session/auth middleware helper
const getSessionUser = (req: express.Request) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    return db.getUserById(token);
  }
  return null;
};

// ==========================================
// API ROUTES
// ==========================================

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), platform: 'The Aurora Custom Digitizers' });
});

// ---------------- AUTH ----------------
app.post('/api/auth/register', (req, res) => {
  const { name, email, role = 'customer', company, phone } = req.body;
  if (!email || !name) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  const existing = db.getUserByEmail(email);
  if (existing) {
    return res.status(400).json({ error: 'User with this email already exists' });
  }
  const user = db.createUser({
    name,
    email,
    role: role === 'admin' ? 'admin' : 'customer',
    company,
    phone
  });
  res.json({ user, token: user.id });
});

app.post('/api/auth/login', (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }
  const user = db.getUserByEmail(email);
  if (!user) {
    return res.status(404).json({ error: 'Account not found with this email' });
  }
  res.json({ user, token: user.id });
});

app.post('/api/auth/demo-login', (req, res) => {
  const { role = 'customer' } = req.body;
  const users = db.getUsers();
  const targetUser = users.find(u => u.role === role) || users[0];
  res.json({ user: targetUser, token: targetUser.id });
});

app.get('/api/auth/me', (req, res) => {
  const user = getSessionUser(req);
  if (!user) {
    // Return default first customer if no token provided
    return res.json({ user: db.getUsers().find(u => u.role === 'customer') });
  }
  res.json({ user });
});

// ---------------- PRODUCTS ----------------
app.get('/api/products', (req, res) => {
  let products = db.getProducts();
  const { category, search, featured, status } = req.query;

  if (status) {
    products = products.filter(p => p.status === status);
  } else if (!req.query.includeDrafts) {
    // default to active for storefront
    products = products.filter(p => p.status === 'active');
  }

  if (category && category !== 'all') {
    products = products.filter(p => p.category === category);
  }

  if (featured === 'true') {
    products = products.filter(p => p.featured);
  }

  if (search) {
    const q = String(search).toLowerCase();
    products = products.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags?.some(t => t.toLowerCase().includes(q))
    );
  }

  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = db.getProductById(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

app.post('/api/products', (req, res) => {
  const productData = req.body;
  if (!productData.title || !productData.price || !productData.category) {
    return res.status(400).json({ error: 'Title, price, and category are required' });
  }
  const newProduct = db.createProduct(productData);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
  const updated = db.updateProduct(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Product not found' });
  res.json(updated);
});

app.delete('/api/products/:id', (req, res) => {
  const success = db.deleteProduct(req.params.id);
  if (!success) return res.status(404).json({ error: 'Product not found' });
  res.json({ success: true, id: req.params.id });
});

// ---------------- ORDERS ----------------
app.get('/api/orders', (req, res) => {
  const { userId } = req.query;
  if (userId) {
    return res.json(db.getOrdersByUserId(String(userId)));
  }
  res.json(db.getOrders());
});

app.get('/api/orders/:id', (req, res) => {
  const order = db.getOrderById(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

app.post('/api/orders', (req, res) => {
  const orderPayload = req.body;
  if (!orderPayload.items || orderPayload.items.length === 0 || !orderPayload.shipping_address) {
    return res.status(400).json({ error: 'Invalid order payload' });
  }
  const newOrder = db.createOrder(orderPayload);
  res.status(201).json(newOrder);
});

app.patch('/api/orders/:id/status', (req, res) => {
  const { status, carrier, trackingNumber } = req.body;
  const updated = db.updateOrderStatus(req.params.id, status, carrier, trackingNumber);
  if (!updated) return res.status(404).json({ error: 'Order not found' });
  res.json(updated);
});

// ---------------- CUSTOM JOBS (DIGITIZING / VECTOR / SEPARATION) ----------------
app.get('/api/jobs', (req, res) => {
  const { userId } = req.query;
  if (userId) {
    return res.json(db.getJobsByUserId(String(userId)));
  }
  res.json(db.getJobs());
});

app.get('/api/jobs/:id', (req, res) => {
  const job = db.getJobById(req.params.id);
  if (!job) return res.status(404).json({ error: 'Job not found' });
  res.json(job);
});

app.post('/api/jobs', (req, res) => {
  const jobPayload = req.body;
  if (!jobPayload.title || !jobPayload.service_type || !jobPayload.customerEmail) {
    return res.status(400).json({ error: 'Job title, service type, and email are required' });
  }
  const newJob = db.createJob(jobPayload);
  res.status(201).json(newJob);
});

app.patch('/api/jobs/:id/quote', (req, res) => {
  const { price, estimatedStitchCount, adminNotes } = req.body;
  if (price === undefined) {
    return res.status(400).json({ error: 'Price is required' });
  }
  const updated = db.updateJobQuote(req.params.id, Number(price), estimatedStitchCount ? Number(estimatedStitchCount) : undefined, adminNotes);
  if (!updated) return res.status(404).json({ error: 'Job not found' });
  res.json(updated);
});

app.patch('/api/jobs/:id/status', (req, res) => {
  const { status } = req.body;
  const updated = db.updateJobStatus(req.params.id, status);
  if (!updated) return res.status(404).json({ error: 'Job not found' });
  res.json(updated);
});

app.post('/api/jobs/:id/messages', (req, res) => {
  const { senderId, senderName, senderRole, message, attachmentUrl } = req.body;
  if (!message) return res.status(400).json({ error: 'Message cannot be empty' });
  const newMsg = db.addJobMessage(req.params.id, {
    senderId: senderId || 'usr-anon',
    senderName: senderName || 'Customer',
    senderRole: senderRole || 'customer',
    message,
    attachmentUrl
  });
  if (!newMsg) return res.status(404).json({ error: 'Job not found' });
  res.json(newMsg);
});

app.post('/api/jobs/:id/deliverable', (req, res) => {
  const { name, format, size, url, stitchCount, dimensions, colorStops } = req.body;
  const deliverable = {
    name: name || 'Production_Design_File.DST',
    format: format || 'DST',
    size: size || 124000,
    url: url || '/uploads/sample-deliverable-dst.txt',
    stitchCount: stitchCount ? Number(stitchCount) : undefined,
    dimensions: dimensions || '3.5" x 2.2"',
    colorStops: colorStops ? Number(colorStops) : undefined,
    uploadedAt: new Date().toISOString()
  };
  const updated = db.addJobDeliverable(req.params.id, deliverable);
  if (!updated) return res.status(404).json({ error: 'Job not found' });
  res.json(updated);
});

// ---------------- FILE UPLOADS ----------------
app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  const fileUrl = `/uploads/${req.file.filename}`;
  res.json({
    url: fileUrl,
    filename: req.file.filename,
    originalName: req.file.originalname,
    size: req.file.size,
    mimeType: req.file.mimetype
  });
});

// Multiple files upload
app.post('/api/upload-multiple', upload.array('files', 10), (req, res) => {
  const files = (req.files as Express.Multer.File[]) || [];
  const uploadedList = files.map(f => ({
    name: f.originalname,
    size: f.size,
    type: f.mimetype,
    url: `/uploads/${f.filename}`,
    uploadedAt: new Date().toISOString()
  }));
  res.json({ files: uploadedList });
});

// ---------------- DISCOUNTS ----------------
app.get('/api/discounts', (req, res) => {
  res.json(db.getDiscounts());
});

app.post('/api/discounts', (req, res) => {
  const { code, type, value, minOrderAmount, expires_at, active = true } = req.body;
  if (!code || !value || !type) {
    return res.status(400).json({ error: 'Code, type, and value are required' });
  }
  const discount = db.createDiscount({
    code: code.toUpperCase().trim(),
    type,
    value: Number(value),
    minOrderAmount: minOrderAmount ? Number(minOrderAmount) : undefined,
    expires_at,
    active
  });
  res.status(201).json(discount);
});

app.delete('/api/discounts/:id', (req, res) => {
  const success = db.deleteDiscount(req.params.id);
  if (!success) return res.status(404).json({ error: 'Discount not found' });
  res.json({ success: true, id: req.params.id });
});

app.post('/api/discounts/validate', (req, res) => {
  const { code, subtotal = 0 } = req.body;
  if (!code) return res.status(400).json({ valid: false, error: 'Promo code required' });
  const result = db.validateDiscount(code, Number(subtotal));
  res.json(result);
});

// ---------------- CUSTOMERS & SUBSCRIBERS ----------------
app.get('/api/customers', (req, res) => {
  const users = db.getUsers().filter(u => u.role === 'customer');
  const orders = db.getOrders();
  const jobs = db.getJobs();

  const customerStats = users.map(u => {
    const userOrders = orders.filter(o => o.user_id === u.id);
    const userJobs = jobs.filter(j => j.user_id === u.id);
    const totalSpent = userOrders.reduce((sum, o) => sum + o.total, 0);

    return {
      ...u,
      ordersCount: userOrders.length,
      jobsCount: userJobs.length,
      totalSpent: Number(totalSpent.toFixed(2)),
      latestOrder: userOrders[0] || null
    };
  });

  res.json(customerStats);
});

app.get('/api/subscribers', (req, res) => {
  res.json(db.getSubscribers());
});

app.post('/api/subscribers', (req, res) => {
  const { email, source } = req.body;
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email required' });
  }
  const sub = db.addSubscriber(email, source);
  res.status(201).json({ success: true, subscriber: sub, promoCode: 'WELCOME10' });
});

// ---------------- TESTIMONIALS ----------------
app.get('/api/testimonials', (req, res) => {
  res.json(db.getTestimonials());
});

app.post('/api/testimonials', (req, res) => {
  const { name, company, role, rating, comment, serviceUsed } = req.body;
  if (!name || !comment) {
    return res.status(400).json({ error: 'Name and comment are required' });
  }
  const test = db.addTestimonial({
    name,
    company: company || 'Custom Apparel Decorator',
    role: role || 'Verified Customer',
    rating: rating || 5,
    comment,
    serviceUsed: serviceUsed || 'Custom Digitizing & Blanks',
    verified: true
  });
  res.status(201).json(test);
});

// ---------------- ANALYTICS ----------------
app.get('/api/analytics', (req, res) => {
  res.json(db.getAnalytics());
});

// ---------------- TRANSACTIONAL EMAILS AUDIT ----------------
app.get('/api/emails', (req, res) => {
  res.json(db.getEmails());
});

app.patch('/api/emails/:id/read', (req, res) => {
  db.markEmailRead(req.params.id);
  res.json({ success: true });
});

// ---------------- STRIPE CHECKOUT SIMULATOR ----------------
app.post('/api/stripe/create-payment-intent', (req, res) => {
  const { amount, currency = 'usd' } = req.body;
  res.json({
    clientSecret: `pi_test_${Date.now()}_secret_${Math.random().toString(36).substring(2, 10)}`,
    amount,
    currency,
    status: 'succeeded'
  });
});

// ==========================================
// VITE MIDDLEWARE & STATIC SERVING
// ==========================================
async function startServer() {
  const canUseViteDev =
    process.env.NODE_ENV !== 'production' &&
    fs.existsSync(path.join(APP_ROOT, 'vite.config.ts')) &&
    fs.existsSync(path.join(APP_ROOT, 'node_modules', 'vite'));

  if (canUseViteDev) {
    app.get('/download/cpanel-release.zip', (req, res) => {
      const zipPath = path.join(APP_ROOT, 'aurora-cpanel-release.zip');
      if (!fs.existsSync(zipPath)) {
        return res.status(404).json({ error: 'Release zip not found' });
      }
      res.download(zipPath, 'aurora-cpanel-release.zip');
    });

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const assetsImagesPath = path.join(APP_ROOT, 'src', 'assets', 'images');
    if (fs.existsSync(assetsImagesPath)) {
      app.use('/src/assets/images', express.static(assetsImagesPath));
    }

    const distPath = fs.existsSync(path.join(APP_ROOT, 'dist', 'index.html'))
      ? path.join(APP_ROOT, 'dist')
      : typeof __dirname !== 'undefined' && fs.existsSync(path.join(__dirname, 'index.html'))
      ? __dirname
      : APP_ROOT;
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      if (req.path.startsWith('/api/')) {
        return res.status(404).json({ error: 'API endpoint not found' });
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const numericPort = Number(PORT);
  if (!Number.isNaN(numericPort)) {
    app.listen(numericPort, '0.0.0.0', () => {
      console.log(`The Aurora Custom Digitizers Server running at http://0.0.0.0:${numericPort}`);
    });
  } else {
    app.listen(PORT, () => {
      console.log(`The Aurora Custom Digitizers Server running on ${PORT}`);
    });
  }
}

startServer();
