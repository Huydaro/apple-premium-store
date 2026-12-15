require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const uploadRoutes = require('./uploadRoutes');

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'aps_secret_key';

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(express.static(path.join(__dirname, '../../frontend')));

// Auth Middleware
const auth = async (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'Please sign in first.' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, fullName: true, email: true, phone: true, role: true }
    });
    if (!user) return res.status(401).json({ message: 'User not found.' });
    req.user = user;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token.' });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user?.role !== 'ADMIN') return res.status(403).json({ message: 'Admin access required.' });
  next();
};

// Admin Image Upload & ProductImage (DataGrip) Routes
app.use('/api/admin', auth, adminOnly, uploadRoutes);

// --- AUTH ---
app.post('/api/auth/register', async (req, res) => {
  try {
    const { fullName, email, password, phone } = req.body;
    if (!fullName || !email || !password || password.length < 6) {
      return res.status(400).json({ message: 'Valid name, email, and password (min 6 chars) required.' });
    }
    if (await prisma.user.findUnique({ where: { email: email.toLowerCase() } })) {
      return res.status(409).json({ message: 'Email already registered.' });
    }
    const user = await prisma.user.create({
      data: {
        fullName,
        email: email.toLowerCase(),
        phone: phone || null,
        passwordHash: await bcrypt.hash(password, 10),
        role: 'CUSTOMER'
      },
      select: { id: true, fullName: true, email: true, phone: true, role: true }
    });
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ user, token });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email: (email || '').toLowerCase() } });
    if (!user || !(await bcrypt.compare(password || '', user.passwordHash))) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({
      user: { id: user.id, fullName: user.fullName, email: user.email, phone: user.phone, role: user.role },
      token
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

app.get('/api/auth/me', auth, (req, res) => res.json({ user: req.user }));

// --- SETTINGS ---
app.get('/api/settings', async (_req, res) => {
  const rows = await prisma.setting.findMany();
  res.json(Object.fromEntries(rows.map((r) => [r.key, r.value])));
});

app.put('/api/settings', auth, adminOnly, async (req, res) => {
  for (const [key, value] of Object.entries(req.body)) {
    await prisma.setting.upsert({
      where: { key },
      update: { value: String(value) },
      create: { key, value: String(value) }
    });
  }
  const rows = await prisma.setting.findMany();
  res.json(Object.fromEntries(rows.map((r) => [r.key, r.value])));
});

// --- PRODUCTS (Includes DataGrip ProductImage + Pinned First) ---
app.get('/api/products', async (req, res) => {
  const { category, search, condition } = req.query;
  const where = {};
  if (category) where.category = category;
  if (condition) where.condition = condition;
  if (search) {
    where.OR = [
      { name: { contains: search } },
      { series: { contains: search } },
      { color: { contains: search } }
    ];
  }
  const products = await prisma.product.findMany({
    where,
    include: { images: { orderBy: { sortOrder: 'asc' } } },
    orderBy: [{ isPinned: 'desc' }, { createdAt: 'desc' }]
  });
  res.json(products);
});

app.post('/api/products', auth, adminOnly, async (req, res) => {
  try {
    const d = req.body;
    if (!d.name || !d.category) {
      return res.status(400).json({ message: 'សូមបញ្ចូលឈ្មោះម៉ូដែល និងប្រភេទផលិតផល' });
    }
    const product = await prisma.product.create({
      data: {
        name: String(d.name).trim(),
        category: String(d.category).trim(),
        series: String(d.series || d.category).trim(),
        descriptionEn: String(d.descriptionEn || d.name).trim(),
        descriptionKm: String(d.descriptionKm || d.name).trim(),
        storage: String(d.storage || '256GB').trim(),
        ram: String(d.ram || '8GB').trim(),
        color: String(d.color || 'Black, Silver').trim(),
        condition: String(d.condition || 'NEW').trim(),
        status: String(d.status || 'ACTIVE').trim(),
        isPinned: Boolean(d.isPinned),
        priceUsd: d.status === 'COMING_SOON' || d.priceUsd === null || d.priceUsd === '' ? null : Number(d.priceUsd),
        discountPct: Number(d.discountPct || 0),
        stock: d.status === 'COMING_SOON' ? 0 : Number(d.stock || 0)
      },
      include: { images: true }
    });
    res.status(201).json(product);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

// Full Edit Product + Quick Stock/Pin Update
app.put('/api/products/:id', auth, adminOnly, async (req, res) => {
  try {
    const d = req.body;
    const isComingSoon = d.status === 'COMING_SOON';
    const updated = await prisma.product.update({
      where: { id: req.params.id },
      data: {
        ...(d.name !== undefined ? { name: String(d.name).trim() } : {}),
        ...(d.category !== undefined ? { category: String(d.category).trim() } : {}),
        ...(d.series !== undefined ? { series: String(d.series).trim() } : {}),
        ...(d.storage !== undefined ? { storage: String(d.storage).trim() } : {}),
        ...(d.ram !== undefined ? { ram: String(d.ram).trim() } : {}),
        ...(d.color !== undefined ? { color: String(d.color).trim() } : {}),
        ...(d.condition !== undefined ? { condition: String(d.condition).trim() } : {}),
        ...(d.descriptionEn !== undefined ? { descriptionEn: String(d.descriptionEn).trim() } : {}),
        ...(d.descriptionKm !== undefined ? { descriptionKm: String(d.descriptionKm).trim() } : {}),
        ...(d.isPinned !== undefined ? { isPinned: Boolean(d.isPinned) } : {}),
        ...(d.status !== undefined ? { status: String(d.status).trim() } : {}),
        ...(d.stock !== undefined ? { stock: isComingSoon ? 0 : Number(d.stock) } : {}),
        ...(d.priceUsd !== undefined
          ? { priceUsd: isComingSoon || d.priceUsd === null || d.priceUsd === '' ? null : Number(d.priceUsd) }
          : {}),
        ...(d.discountPct !== undefined ? { discountPct: Number(d.discountPct) } : {})
      },
      include: { images: { orderBy: { sortOrder: 'asc' } } }
    });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

// Toggle Pin Endpoint
app.patch('/api/products/:id/pin', auth, adminOnly, async (req, res) => {
  try {
    const current = await prisma.product.findUnique({ where: { id: req.params.id } });
    if (!current) return res.status(404).json({ message: 'រកមិនឃើញផលិតផលនេះទេ' });
    const nextPinned = req.body?.isPinned !== undefined ? Boolean(req.body.isPinned) : !current.isPinned;
    const updated = await prisma.product.update({
      where: { id: req.params.id },
      data: { isPinned: nextPinned }
    });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

app.delete('/api/products/:id', auth, adminOnly, async (req, res) => {
  try {
    await prisma.product.delete({ where: { id: req.params.id } });
    res.json({ message: 'Deleted' });
  } catch (e) {
    res.status(400).json({ message: 'មិនអាចលុបផលិតផលដែលមានក្នុង Order រួចហើយបានទេ' });
  }
});

// --- ORDERS ---
app.post('/api/orders', auth, async (req, res) => {
  try {
    const { items, shippingName, shippingPhone, shippingAddress, paymentMethod, paymentRef } = req.body;
    if (!items?.length) return res.status(400).json({ message: 'Cart is empty.' });

    const order = await prisma.$transaction(async (tx) => {
      const sRows = await tx.setting.findMany();
      const s = Object.fromEntries(sRows.map((r) => [r.key, r.value]));
      const rate = Number(s.exchange_rate_khr || 4100);
      const fee = Number(s.delivery_fee_usd || 2.5);
      const freeAt = Number(s.free_delivery_usd || 500);

      let subtotalUsd = 0;
      const orderItems = [];

      for (const it of items) {
        const p = await tx.product.findUnique({ where: { id: it.productId } });
        if (!p || p.status !== 'ACTIVE' || p.priceUsd === null) throw new Error('Product unavailable.');
        if (p.stock < it.quantity) throw new Error(`Insufficient stock for ${p.name}`);

        await tx.product.update({ where: { id: p.id }, data: { stock: { decrement: it.quantity } } });
        const unit = Math.round(p.priceUsd * (1 - (p.discountPct || 0) / 100) * 100) / 100;
        const line = Math.round(unit * it.quantity * 100) / 100;
        subtotalUsd = Math.round((subtotalUsd + line) * 100) / 100;
        orderItems.push({
          productId: p.id,
          productName: p.name,
          unitPriceUsd: unit,
          quantity: it.quantity,
          lineTotalUsd: line
        });
      }

      const deliveryFeeUsd = subtotalUsd >= freeAt ? 0 : fee;
      const totalUsd = Math.round((subtotalUsd + deliveryFeeUsd) * 100) / 100;
      const orderNumber = `APS-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;

      return tx.order.create({
        data: {
          orderNumber,
          userId: req.user.id,
          status: 'PENDING',
          paymentMethod,
          paymentStatus: paymentMethod === 'BANK_TRANSFER' ? 'PENDING_VERIFICATION' : 'UNPAID',
          paymentRef: paymentRef || null,
          subtotalUsd,
          deliveryFeeUsd,
          totalUsd,
          exchangeRateKhr: rate,
          totalKhr: Math.round(totalUsd * rate),
          shippingName,
          shippingPhone,
          shippingAddress,
          items: { create: orderItems }
        },
        include: { items: true }
      });
    });

    res.status(201).json(order);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

app.get('/api/orders', auth, async (req, res) => {
  const where = req.user.role === 'ADMIN' ? {} : { userId: req.user.id };
  res.json(
    await prisma.order.findMany({
      where,
      include: { items: true, user: { select: { fullName: true, email: true } } },
      orderBy: { createdAt: 'desc' }
    })
  );
});

app.get('/api/orders/track/:orderNumber', async (req, res) => {
  const order = await prisma.order.findUnique({ where: { orderNumber: req.params.orderNumber }, include: { items: true } });
  if (!order) return res.status(404).json({ message: 'Order number not found.' });
  res.json(order);
});

app.patch('/api/orders/:id', auth, adminOnly, async (req, res) => {
  const { status, paymentStatus } = req.body;
  const updated = await prisma.order.update({
    where: { id: req.params.id },
    data: { ...(status ? { status } : {}), ...(paymentStatus ? { paymentStatus } : {}) },
    include: { items: true }
  });
  res.json(updated);
});

// --- ADMIN STATS ---
app.get('/api/admin/stats', auth, adminOnly, async (_req, res) => {
  const [orders, customers, products] = await Promise.all([
    prisma.order.findMany(),
    prisma.user.count({ where: { role: 'CUSTOMER' } }),
    prisma.product.findMany()
  ]);
  const paidRevenueUsd = orders.filter((o) => o.paymentStatus === 'PAID').reduce((s, o) => s + o.totalUsd, 0);
  const lowStock = products.filter((p) => p.status === 'ACTIVE' && p.stock <= 5).length;
  res.json({ paidRevenueUsd, totalOrders: orders.length, totalCustomers: customers, totalProducts: products.length, lowStock });
});

// Ensure iPhone Duo exists in MySQL / DataGrip automatically
async function ensureIphoneDuo() {
  try {
    const exists = await prisma.product.findFirst({ where: { name: 'iPhone Duo' } });
    if (!exists) {
      await prisma.product.create({
        data: {
          name: 'iPhone Duo',
          category: 'iphone',
          series: 'iPhone 18 Series',
          storage: '512GB',
          ram: '12GB',
          color: 'Titanium Black, Silver, Desert Gold, Glacier Blue',
          condition: 'NEW',
          priceUsd: 1499,
          discountPct: 0,
          stock: 8,
          status: 'ACTIVE',
          isPinned: true,
          descriptionEn: 'Dual-display foldable 7.8-inch inner & 6.3-inch outer 120Hz LTPO OLED, Apple A20 Pro chip, 12GB RAM.',
          descriptionKm: 'អេក្រង់បត់បានពីរជាន់ 7.8 អ៊ីញខាងក្នុង និង 6.3 អ៊ីញខាងក្រៅ 120Hz OLED ឈីប Apple A20 Pro RAM 12GB។'
        }
      });
      console.log('Added iPhone Duo to MySQL database.');
    }
  } catch (err) {
    console.warn('ensureIphoneDuo skipped:', err.message);
  }
}

app.listen(PORT, async () => {
  await ensureIphoneDuo();
  console.log(`Apple Premium Store running at http://localhost:${PORT}`);
});