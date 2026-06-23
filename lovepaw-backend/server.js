// server.js
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const DATA_DIR = path.join(__dirname, 'data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR);
}

// Helper to get filepath
const getFilePath = (key) => path.join(DATA_DIR, `${key}.json`);

// Mock Seed Data for Staff
const seeds = {
  adoptions: [
    {
      id: 'ad-001',
      name: '林志豪',
      phone: '0912345678',
      email: 'lin@example.com',
      age: 28,
      job: '軟體工程師',
      experience: 'past',
      reason: '我非常喜歡 Goldie 黑色且溫順的性格，我目前住在透天，家裡有大陽台，並且全家人都非常支持領養！',
      animalId: 'a458364',
      animalName: 'Goldie',
      animalBreed: '混種犬',
      status: '已聯絡',
      date: '2026-06-20 14:32'
    },
    {
      id: 'ad-002',
      name: '陳美玲',
      phone: '0923456789',
      email: 'mei@example.com',
      age: 32,
      job: '教師',
      experience: 'current',
      reason: '希望能給我們家的橘貓找一個可愛的伴侶，Mimi 看起來非常親人可愛，我們會一輩子對牠不離不棄！',
      animalId: 'a458365',
      animalName: 'Mimi',
      animalBreed: '混種犬',
      status: '待審核',
      date: '2026-06-24 09:15'
    }
  ],
  volunteers: [
    {
      id: 'vol-001',
      name: '王大同',
      phone: '0988123456',
      email: 'wang@example.com',
      jobTitle: '收容所照護與社會化志工',
      timeSlots: ['weekend-morning', 'weekend-afternoon'],
      intro: '我很喜歡小動物，假日有空，希望能陪伴浪浪散步與進行親人訓練。',
      status: '已錄取',
      date: '2026-06-21 11:20'
    },
    {
      id: 'vol-002',
      name: '張雅婷',
      phone: '0977654321',
      email: 'ya@example.com',
      jobTitle: '愛心認養會推廣與攝影志工',
      timeSlots: ['weekend-afternoon'],
      intro: '我平時的興趣是攝影，希望能用我的相機記錄下收容所毛孩最可愛的瞬間，並寫成感人的小故事，幫牠們早日找到溫暖的家。',
      status: '待處理',
      date: '2026-06-23 16:45'
    }
  ],
  donations: [
    {
      id: 'don-001',
      name: '李國強',
      email: 'lee@example.com',
      amount: 1000,
      method: 'credit',
      anonymous: false,
      status: '已入帳',
      date: '2026-06-22 10:05'
    },
    {
      id: 'don-002',
      name: '善心人士',
      email: 'anonymous@lovepaw.org',
      amount: 500,
      method: 'linepay',
      anonymous: true,
      status: '已入帳',
      date: '2026-06-23 18:12'
    }
  ]
};

// Initialize JSON files if they don't exist
Object.keys(seeds).forEach(key => {
  const filePath = getFilePath(key);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(seeds[key], null, 2), 'utf-8');
  }
});

// Helper functions to read/write JSON files
function readData(key) {
  try {
    const filePath = getFilePath(key);
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error(`Error reading ${key}:`, err);
    return [];
  }
}

function writeData(key, data) {
  try {
    const filePath = getFilePath(key);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error(`Error writing ${key}:`, err);
    return false;
  }
}

// Middleware
app.use(cors()); // Allow CORS from frontend (including file:// protocol)
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // Serve staff admin dashboard statically

// Health Check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', serverTime: new Date().toISOString() });
});

// =================================================================
// REST API Endpoints
// =================================================================

const registerCrud = (key) => {
  // GET all
  app.get(`/api/${key}`, (req, res) => {
    const data = readData(key);
    res.json(data);
  });

  // POST create
  app.post(`/api/${key}`, (req, res) => {
    const data = readData(key);
    const newItem = {
      id: req.body.id || `${key.substring(0, 3)}-${Date.now()}`,
      ...req.body,
      date: req.body.date || new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    data.push(newItem);
    writeData(key, data);
    res.status(201).json(newItem);
  });

  // PUT update
  app.put(`/api/${key}/:id`, (req, res) => {
    const { id } = req.params;
    let data = readData(key);
    let updated = false;

    data = data.map(item => {
      if (item.id === id) {
        updated = true;
        return { ...item, ...req.body };
      }
      return item;
    });

    if (updated) {
      writeData(key, data);
      res.json({ success: true });
    } else {
      res.status(404).json({ error: `${key} not found` });
    }
  });

  // DELETE
  app.delete(`/api/${key}/:id`, (req, res) => {
    const { id } = req.params;
    let data = readData(key);
    const originalLength = data.length;

    data = data.filter(item => item.id !== id);

    if (data.length < originalLength) {
      writeData(key, data);
      res.json({ success: true });
    } else {
      res.status(404).json({ error: `${key} not found` });
    }
  });
};

// Register routes
registerCrud('adoptions');
registerCrud('volunteers');
registerCrud('donations');

// Fallback to index.html for backend public site (SPA router fallback if needed)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`🐾 浪心 LovePaw 後端管理伺服器已成功啟動！`);
  console.log(`🔗 獨立工作人員後台網址: http://localhost:${PORT}`);
  console.log(`📁 資料庫儲存路徑: ${DATA_DIR}`);
  console.log(`==================================================`);
});
