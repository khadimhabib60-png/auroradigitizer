import {
  User,
  Product,
  Order,
  CustomJob,
  Discount,
  Subscriber,
  Testimonial,
  EmailNotification,
  AnalyticsSummary,
  JobMessage
} from '../types';

const API_BASE = '/api';

export const api = {
  // Auth
  async login(email: string): Promise<{ user: User; token: string }> {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to login');
    }
    return res.json();
  },

  async register(data: { name: string; email: string; role?: 'customer' | 'admin'; company?: string; phone?: string }): Promise<{ user: User; token: string }> {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to register');
    }
    return res.json();
  },

  async demoLogin(role: 'customer' | 'admin'): Promise<{ user: User; token: string }> {
    const res = await fetch(`${API_BASE}/auth/demo-login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role })
    });
    return res.json();
  },

  // Products
  async getProducts(params?: { category?: string; search?: string; featured?: boolean; includeDrafts?: boolean }): Promise<Product[]> {
    const query = new URLSearchParams();
    if (params?.category) query.set('category', params.category);
    if (params?.search) query.set('search', params.search);
    if (params?.featured) query.set('featured', 'true');
    if (params?.includeDrafts) query.set('includeDrafts', 'true');

    const res = await fetch(`${API_BASE}/products?${query.toString()}`);
    return res.json();
  },

  async getProductById(id: string): Promise<Product> {
    const res = await fetch(`${API_BASE}/products/${id}`);
    if (!res.ok) throw new Error('Product not found');
    return res.json();
  },

  async createProduct(product: Partial<Product>): Promise<Product> {
    const res = await fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    });
    if (!res.ok) throw new Error('Failed to create product');
    return res.json();
  },

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product> {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    if (!res.ok) throw new Error('Failed to update product');
    return res.json();
  },

  async deleteProduct(id: string): Promise<boolean> {
    const res = await fetch(`${API_BASE}/products/${id}`, { method: 'DELETE' });
    return res.ok;
  },

  // Orders
  async getOrders(param?: string | { user_id?: string; userId?: string }): Promise<Order[]> {
    let userId = typeof param === 'string' ? param : (param?.user_id || param?.userId);
    const query = userId ? `?userId=${userId}` : '';
    const res = await fetch(`${API_BASE}/orders${query}`);
    return res.json();
  },

  async getOrderById(id: string): Promise<Order> {
    const res = await fetch(`${API_BASE}/orders/${id}`);
    if (!res.ok) throw new Error('Order not found');
    return res.json();
  },

  async createOrder(order: Partial<Order>): Promise<Order> {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to submit order');
    }
    return res.json();
  },

  async updateOrderStatus(id: string, fulfillmentStatus: Order['fulfillmentStatus'] | Order['status'], trackingNumber?: string, carrier?: string): Promise<Order> {
    const res = await fetch(`${API_BASE}/orders/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: fulfillmentStatus, fulfillmentStatus, carrier, trackingNumber })
    });
    return res.json();
  },

  // Custom Jobs
  async getJobs(param?: string | { user_id?: string; userId?: string }): Promise<CustomJob[]> {
    let userId = typeof param === 'string' ? param : (param?.user_id || param?.userId);
    const query = userId ? `?userId=${userId}` : '';
    const res = await fetch(`${API_BASE}/jobs${query}`);
    return res.json();
  },

  async getJobById(id: string): Promise<CustomJob> {
    const res = await fetch(`${API_BASE}/jobs/${id}`);
    if (!res.ok) throw new Error('Job not found');
    return res.json();
  },

  async createJob(jobData: Partial<CustomJob>): Promise<CustomJob> {
    const res = await fetch(`${API_BASE}/jobs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(jobData)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Failed to submit custom quote');
    }
    return res.json();
  },

  async provideJobQuote(id: string, quoteAmount: number, estimatedStitches?: number, digitizerNotes?: string): Promise<CustomJob> {
    const res = await fetch(`${API_BASE}/jobs/${id}/quote`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        price: quoteAmount,
        quoteAmount,
        estimatedStitches,
        estimatedStitchCount: estimatedStitches,
        digitizerNotes,
        adminNotes: digitizerNotes
      })
    });
    return res.json();
  },

  async updateJobQuote(id: string, price: number, estimatedStitchCount?: number, adminNotes?: string): Promise<CustomJob> {
    return this.provideJobQuote(id, price, estimatedStitchCount, adminNotes);
  },

  async updateJobStatus(id: string, status: CustomJob['status']): Promise<CustomJob> {
    const res = await fetch(`${API_BASE}/jobs/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    return res.json();
  },

  async completeJob(id: string, deliverables: any[], finalStitchCount?: number): Promise<CustomJob> {
    const res = await fetch(`${API_BASE}/jobs/${id}/deliverable`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ deliverables, finalStitchCount })
    });
    return res.json();
  },

  async addJobDeliverable(jobId: string, deliverable: any): Promise<CustomJob> {
    const res = await fetch(`${API_BASE}/jobs/${jobId}/deliverable`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(deliverable)
    });
    return res.json();
  },

  async addJobMessage(
    jobId: string,
    senderNameOrObj: string | { senderId?: string; senderName: string; senderRole: 'customer' | 'admin'; message: string; attachmentUrl?: string },
    senderRole?: 'customer' | 'admin',
    messageText?: string
  ): Promise<CustomJob> {
    let payload: any;
    if (typeof senderNameOrObj === 'object') {
      payload = senderNameOrObj;
    } else {
      payload = {
        senderId: 'user',
        senderName: senderNameOrObj,
        senderRole: senderRole || 'customer',
        message: messageText || ''
      };
    }

    const res = await fetch(`${API_BASE}/jobs/${jobId}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return res.json();
  },

  // Discounts
  async getDiscounts(): Promise<Discount[]> {
    const res = await fetch(`${API_BASE}/discounts`);
    return res.json();
  },

  async createDiscount(discount: Partial<Discount>): Promise<Discount> {
    const res = await fetch(`${API_BASE}/discounts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(discount)
    });
    return res.json();
  },

  async deleteDiscount(id: string): Promise<boolean> {
    const res = await fetch(`${API_BASE}/discounts/${id}`, { method: 'DELETE' });
    return res.ok;
  },

  async validateDiscount(code: string, subtotal: number): Promise<{ valid: boolean; discount?: Discount; discountAmount?: number; error?: string }> {
    const res = await fetch(`${API_BASE}/discounts/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, subtotal })
    });
    return res.json();
  },

  // Customers
  async getCustomers(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/customers`);
    return res.json();
  },

  // Marketing & Subscribers
  async addSubscriber(email: string, source = 'homepage'): Promise<{ success: boolean; promoCode?: string }> {
    const res = await fetch(`${API_BASE}/subscribers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, source })
    });
    return res.json();
  },

  async getSubscribers(): Promise<Subscriber[]> {
    const res = await fetch(`${API_BASE}/subscribers`);
    return res.json();
  },

  // Testimonials
  async getTestimonials(): Promise<Testimonial[]> {
    const res = await fetch(`${API_BASE}/testimonials`);
    return res.json();
  },

  async addTestimonial(testimonial: Partial<Testimonial>): Promise<Testimonial> {
    const res = await fetch(`${API_BASE}/testimonials`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testimonial)
    });
    return res.json();
  },

  // Analytics
  async getAnalytics(): Promise<AnalyticsSummary> {
    const res = await fetch(`${API_BASE}/analytics`);
    return res.json();
  },

  // Emails
  async getEmails(): Promise<EmailNotification[]> {
    const res = await fetch(`${API_BASE}/emails`);
    return res.json();
  },

  async markEmailRead(id: string): Promise<void> {
    await fetch(`${API_BASE}/emails/${id}/read`, { method: 'PATCH' });
  },

  // File Upload
  async uploadFile(file: File): Promise<{ url: string; originalName: string; size: number; mimeType: string }> {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(`${API_BASE}/upload`, {
      method: 'POST',
      body: formData
    });
    if (!res.ok) throw new Error('Upload failed');
    return res.json();
  }
};
