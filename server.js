const express = require('express');
const multer = require('multer');
const session = require('express-session');
const fs = require('fs');
const path = require('path');

const config = JSON.parse(fs.readFileSync('./config.json', 'utf8'));

const app = express();
const PORT = config.port || 3000;
const BASE_PATH = '/fileweber';
const SESSION_MAX_AGE = Number(config.sessionMaxAge) || 7 * 24 * 60 * 60 * 1000;
const RESOURCE_DIR = path.join(__dirname, 'resource');
const IGNORED_FILE = path.join(__dirname, 'ignored.json');

if (!fs.existsSync(RESOURCE_DIR)) {
  fs.mkdirSync(RESOURCE_DIR, { recursive: true });
}

function loadIgnored() {
  try {
    if (!fs.existsSync(IGNORED_FILE)) return [];
    return JSON.parse(fs.readFileSync(IGNORED_FILE, 'utf8'));
  } catch {
    return [];
  }
}

function saveIgnored(list) {
  fs.writeFileSync(IGNORED_FILE, JSON.stringify(list, null, 2), 'utf8');
}

function filterIgnored(items, ignoredSet) {
  return items
    .map(item => {
      if (item.type === 'directory') {
        const children = filterIgnored(item.children, ignoredSet);
        return { ...item, children };
      }
      return item;
    })
    .filter(item => {
      if (item.type === 'file') return !ignoredSet.has(item.path);
      return item.children && item.children.length > 0;
    });
}

app.use(session({
  secret: config.sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: SESSION_MAX_AGE,
    httpOnly: true,
    sameSite: 'lax'
  }
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let targetDir = req.body.targetDir || '';
    targetDir = targetDir.replace(/\.\./g, '');
    const fullPath = path.join(RESOURCE_DIR, targetDir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
    }
    cb(null, fullPath);
  },
  filename: (req, file, cb) => {
    const originalName = Buffer.from(file.originalname, 'latin1').toString('utf8');
    cb(null, originalName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: config.maxFileSize }
});

function requireAuth(req, res, next) {
  if (req.session && req.session.authenticated) {
    return next();
  }
  if (req.path.startsWith('/api/')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  return res.redirect(`${BASE_PATH}/login.html`);
}

app.use('/login.html', (req, res, next) => {
  if (req.session && req.session.authenticated && req.method === 'GET') {
    return res.redirect(`${BASE_PATH}/`);
  }
  next();
});
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/login', (req, res) => {
  const { password } = req.body;
  if (password === config.password) {
    req.session.authenticated = true;
    return res.json({ success: true });
  }
  return res.status(401).json({ error: 'Wrong password' });
});

app.post('/api/logout', (req, res) => {
  req.session.destroy();
  return res.json({ success: true });
});

app.get('/api/check-auth', (req, res) => {
  return res.json({ authenticated: !!(req.session && req.session.authenticated) });
});

function scanDir(dirPath, relativePath = '') {
  const items = [];
  try {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dirPath, entry.name);
      const relPath = relativePath ? `${relativePath}/${entry.name}` : entry.name;
      if (entry.isDirectory()) {
        items.push({
          name: entry.name,
          type: 'directory',
          path: relPath,
          children: scanDir(fullPath, relPath)
        });
      } else {
        const ext = path.extname(entry.name).toLowerCase();
        items.push({
          name: entry.name,
          type: 'file',
          path: relPath,
          ext: ext
        });
      }
    }
  } catch (err) {}
  return items;
}

app.get('/api/catalog', requireAuth, (req, res) => {
  const catalog = scanDir(RESOURCE_DIR);
  const ignored = new Set(loadIgnored());
  return res.json(filterIgnored(catalog, ignored));
});

app.get('/api/ignored', requireAuth, (req, res) => {
  return res.json(loadIgnored());
});

app.post('/api/ignore', requireAuth, (req, res) => {
  const { filePath } = req.body;
  if (!filePath) return res.status(400).json({ error: 'No file specified' });
  const list = loadIgnored();
  if (!list.includes(filePath)) {
    list.push(filePath);
    saveIgnored(list);
  }
  return res.json({ success: true });
});

app.post('/api/unignore', requireAuth, (req, res) => {
  const { filePath } = req.body;
  if (!filePath) return res.status(400).json({ error: 'No file specified' });
  const list = loadIgnored().filter(p => p !== filePath);
  saveIgnored(list);
  return res.json({ success: true });
});

app.post('/api/upload', requireAuth, upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  const originalName = Buffer.from(req.file.originalname, 'latin1').toString('utf8');
  return res.json({
    success: true,
    filename: originalName,
    path: req.body.targetDir ? `${req.body.targetDir}/${originalName}` : originalName
  });
});

app.post('/api/move', requireAuth, (req, res) => {
  const { filePath, targetDir } = req.body;
  if (!filePath) {
    return res.status(400).json({ error: 'No file specified' });
  }

  const sanitizedPath = filePath.replace(/\.\./g, '');
  const sanitizedTarget = (targetDir || '').replace(/\.\./g, '');

  const sourcePath = path.join(RESOURCE_DIR, sanitizedPath);
  const resolvedSource = path.resolve(sourcePath);

  if (!resolvedSource.startsWith(path.resolve(RESOURCE_DIR))) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  if (!fs.existsSync(resolvedSource)) {
    return res.status(404).json({ error: 'Source file not found' });
  }

  const fileName = path.basename(resolvedSource);
  const targetPath = sanitizedTarget
    ? path.join(RESOURCE_DIR, sanitizedTarget, fileName)
    : path.join(RESOURCE_DIR, fileName);
  const resolvedTarget = path.resolve(targetPath);

  if (!resolvedTarget.startsWith(path.resolve(RESOURCE_DIR))) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  const targetDirFull = path.dirname(resolvedTarget);
  if (!fs.existsSync(targetDirFull)) {
    fs.mkdirSync(targetDirFull, { recursive: true });
  }

  try {
    fs.renameSync(resolvedSource, resolvedTarget);
    return res.json({ success: true, newPath: sanitizedTarget ? `${sanitizedTarget}/${fileName}` : fileName });
  } catch (err) {
    return res.status(500).json({ error: 'Move failed: ' + err.message });
  }
});

app.post('/api/delete', requireAuth, (req, res) => {
  const { filePath } = req.body;
  if (!filePath) {
    return res.status(400).json({ error: 'No file specified' });
  }

  const sanitizedPath = filePath.replace(/\.\./g, '');
  const targetPath = path.join(RESOURCE_DIR, sanitizedPath);
  const resolvedPath = path.resolve(targetPath);

  if (!resolvedPath.startsWith(path.resolve(RESOURCE_DIR))) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  if (!fs.existsSync(resolvedPath)) {
    return res.status(404).json({ error: 'File not found' });
  }

  try {
    const stat = fs.statSync(resolvedPath);
    if (stat.isDirectory()) {
      fs.rmSync(resolvedPath, { recursive: true });
    } else {
      fs.unlinkSync(resolvedPath);
    }
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: 'Delete failed: ' + err.message });
  }
});

app.get('/resource/*path', requireAuth, (req, res) => {
  const requestedPath = Array.isArray(req.params.path) ? req.params.path.join('/') : (req.params.path || '');
  const filePath = path.join(RESOURCE_DIR, requestedPath);
  const resolvedPath = path.resolve(filePath);
  if (!resolvedPath.startsWith(path.resolve(RESOURCE_DIR))) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  if (!fs.existsSync(resolvedPath)) {
    return res.status(404).json({ error: 'Not found' });
  }
  const stat = fs.statSync(resolvedPath);
  if (stat.isDirectory()) {
    return res.status(400).json({ error: 'Cannot view directory directly' });
  }
  if (req.query.download === 'true') {
    return res.download(resolvedPath, path.basename(resolvedPath));
  }
  return res.sendFile(resolvedPath);
});

app.get('/', requireAuth, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`fileWeber running at http://localhost:${PORT}`);
  console.log(`Default password: ${config.password}`);
});
