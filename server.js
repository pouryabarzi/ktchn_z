const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname);
const DATA_FILE = path.join(__dirname, 'server-data.json');
const UPLOAD_DIR = path.join(__dirname, 'uploads');

function ensureDirectory(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function loadData() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (error) {
    return { accounts: [], orders: [] };
  }
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function createApp(options = {}) {
  const dataFile = options.dataFile || DATA_FILE;
  const uploadDir = options.uploadDir || UPLOAD_DIR;
  ensureDirectory(uploadDir);
  ensureDirectory(path.dirname(dataFile));

  const storage = multer.diskStorage({
    destination: function (_, __, cb) {
      cb(null, uploadDir);
    },
    filename: function (_, file, cb) {
      const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
      cb(null, `${Date.now()}-${safeName}`);
    }
  });

  const upload = multer({ storage: storage });
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use('/uploads', express.static(uploadDir));
  app.use(express.static(PUBLIC_DIR));

  app.get('/api/status', (req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/auth/register', (req, res) => {
    const data = loadData();
    const email = normalizeEmail(req.body.email);
    const password = String(req.body.password || '');
    const role = req.body.role || 'customer';

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }
    if (data.accounts.some(acc => acc.email === email && acc.role === role)) {
      return res.status(409).json({ message: 'Account already exists.' });
    }

    const account = {
      email: email,
      password: password,
      role: role,
      username: String(req.body.username || ''),
      name: String(req.body.name || ''),
      profile: req.body.profile || {},
      createdAt: new Date().toISOString()
    };
    data.accounts.push(account);
    saveData(data);
    res.status(201).json({ user: account });
  });

  app.post('/api/auth/login', (req, res) => {
    const data = loadData();
    const email = normalizeEmail(req.body.email);
    const password = String(req.body.password || '');
    const account = data.accounts.find(acc => acc.email === email && acc.password === password);
    if (!account) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }
    res.json({ user: account });
  });

  app.post('/api/uploads', upload.single('file'), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded.' });
    }
    const url = `/uploads/${req.file.filename}`;
    res.json({ url: url, filename: req.file.filename, mimeType: req.file.mimetype });
  });

  app.get('/api/chefs/:chefEmail/menu', (req, res) => {
    const data = loadData();
    const chef = data.accounts.find(acc => acc.email === normalizeEmail(req.params.chefEmail) && acc.role === 'chef');
    if (!chef) {
      return res.status(404).json({ message: 'Chef not found.' });
    }
    res.json({ menu: chef.profile.menu || [] });
  });

  app.get('/api/orders', (req, res) => {
    const data = loadData();
    const customerEmail = req.query.customerEmail ? normalizeEmail(req.query.customerEmail) : null;
    const orders = customerEmail ? data.orders.filter(order => normalizeEmail(order.customerEmail) === customerEmail) : data.orders;
    res.json({ orders: orders });
  });

  app.post('/api/orders', (req, res) => {
    const data = loadData();
    const order = req.body;
    if (!order || !order.orderId || !order.customerEmail) {
      return res.status(400).json({ message: 'Order id and customer email are required.' });
    }
    data.orders.push(order);
    saveData(data);
    res.status(201).json({ order: order });
  });

  app.put('/api/orders/:orderId/status', (req, res) => {
    const data = loadData();
    const orderId = String(req.params.orderId);
    const order = data.orders.find(o => String(o.orderId) === orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }
    if (!req.body.status) {
      return res.status(400).json({ message: 'Status is required.' });
    }
    order.status = req.body.status;
    order.statusHistory = order.statusHistory || [];
    order.statusHistory.push({ status: req.body.status, note: req.body.note || '', createdAt: new Date().toISOString() });
    saveData(data);
    res.json({ order });
  });

  return app;
}

if (require.main === module) {
  ensureDirectory(UPLOAD_DIR);
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`ktchn-z API server listening on http://localhost:${PORT}`);
  });
}

module.exports = { createApp };
