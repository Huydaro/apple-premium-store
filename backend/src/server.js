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
app.use(express.json({ limit: '25mb' }));
app.use(express.static(path.join(__dirname, '../../frontend')));

// Auth Middleware
const auth = async (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'Please sign in first.' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await prisma.user.findUnique({ where: { id: decoded.id }, select: { id: true, fullName: true, email: true, phone: true, role: true } });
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

// Admin Image Upload & Gallery Routes
app.use('/api/admin', auth, adminOnly, uploadRoutes);

// --- AUTH ---
app.post('/api/auth/register', async (req, res) => {
  try {
    const { fullName, email, password, phone } = req.body;
    if (!fullName || !email || !password || password.length < 6) return res.status(400).json({ message: 'Valid name, email, and password (min 6 chars) required.' });
    if (await prisma.user.findUnique({ where: { email: email.toLowerCase() } })) return res.status(409).json({ message: 'Email already registered.' });
    const user = await prisma.user.create({
      data: { fullName, email: email.toLowerCase(), phone: phone || null, passwordHash: await bcrypt.hash(password, 10), role: 'CUSTOMER' },
      select: { id: true, fullName: true, email: true, phone: true, role: true }
    });
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ user, token });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email: (email || '').toLowerCase() } });
    if (!user || !(await bcrypt.compare(password || '', user.passwordHash))) return res.status(401).json({ message: 'Invalid email or password.' });
    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ user: { id: user.id, fullName: user.fullName, email: user.email, phone: user.phone, role: user.role }, token });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

app.get('/api/auth/me', auth, (req, res) => res.json({ user: req.user }));

// --- SETTINGS ---
app.get('/api/settings', async (_req, res) => {
  const rows = await prisma.setting.findMany();
  res.json(Object.fromEntries(rows.map((r) => [r.key, r.value])));
});

app.put('/api/settings', auth, adminOnly, async (req, res) => {
  for (const [key, value] of Object.entries(req.body)) {
    await prisma.setting.upsert({ where: { key }, update: { value: String(value) }, create: { key, value: String(value) } });
  }
  const rows = await prisma.setting.findMany();
  res.json(Object.fromEntries(rows.map((r) => [r.key, r.value])));
});

// --- PRODUCTS ---
app.get('/api/products', async (req, res) => {
  const { category, search, condition } = req.query;
  const where = {};
  if (category) where.category = category;
  if (condition) where.condition = condition;
  if (search) where.OR = [{ name: { contains: search } }, { series: { contains: search } }, { color: { contains: search } }];
  res.json(await prisma.product.findMany({ where, orderBy: { createdAt: 'desc' } }));
});

app.post('/api/products', auth, adminOnly, async (req, res) => {
  try {
    const d = req.body;
    const product = await prisma.product.create({
      data: {
        name: d.name, category: d.category, series: d.series || d.category,
        descriptionEn: d.descriptionEn || d.name, descriptionKm: d.descriptionKm || d.name,
        storage: d.storage || '128GB', ram: d.ram || '8GB', color: d.color || 'Black',
        condition: d.condition || 'NEW', status: d.status || 'ACTIVE',
        priceUsd: d.status === 'COMING_SOON' || d.priceUsd === null || d.priceUsd === '' ? null : Number(d.priceUsd),
        discountPct: Number(d.discountPct || 0),
        stock: d.status === 'COMING_SOON' ? 0 : Number(d.stock || 0)
      }
    });
    res.status(201).json(product);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

app.put('/api/products/:id', auth, adminOnly, async (req, res) => {
  try {
    const d = req.body;
    const updated = await prisma.product.update({
      where: { id: req.params.id },
      data: {
        ...(d.stock !== undefined ? { stock: Number(d.stock) } : {}),
        ...(d.priceUsd !== undefined ? { priceUsd: d.priceUsd === null ? null : Number(d.priceUsd) } : {}),
        ...(d.discountPct !== undefined ? { discountPct: Number(d.discountPct) } : {}),
        ...(d.status !== undefined ? { status: d.status } : {})
      }
    });
    res.json(updated);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

app.delete('/api/products/:id', auth, adminOnly, async (req, res) => {
  await prisma.product.delete({ where: { id: req.params.id } });
  res.json({ message: 'Deleted' });
});

// --- ORDERS (Transactional Stock Update + Verified Payment Rule) ---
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
        orderItems.push({ productId: p.id, productName: p.name, unitPriceUsd: unit, quantity: it.quantity, lineTotalUsd: line });
      }

      const deliveryFeeUsd = subtotalUsd >= freeAt ? 0 : fee;
      const totalUsd = Math.round((subtotalUsd + deliveryFeeUsd) * 100) / 100;
      const orderNumber = `APS-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;

      return tx.order.create({
        data: {
          orderNumber, userId: req.user.id, status: 'PENDING',
          paymentMethod, paymentStatus: paymentMethod === 'BANK_TRANSFER' ? 'PENDING_VERIFICATION' : 'UNPAID',
          paymentRef: paymentRef || null, subtotalUsd, deliveryFeeUsd, totalUsd,
          exchangeRateKhr: rate, totalKhr: Math.round(totalUsd * rate),
          shippingName, shippingPhone, shippingAddress,
          items: { create: orderItems }
        },
        include: { items: true }
      });
    });

    res.status(201).json(order);
  } catch (e) { res.status(400).json({ message: e.message }); }
});

app.get('/api/orders', auth, async (req, res) => {
  const where = req.user.role === 'ADMIN' ? {} : { userId: req.user.id };
  res.json(await prisma.order.findMany({ where, include: { items: true, user: { select: { fullName: true, email: true } } }, orderBy: { createdAt: 'desc' } }));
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

app.listen(PORT, () => console.log(`Apple Premium Store running at http://localhost:${PORT}`));