// js/api.js

window.App = window.App || {};

(function() {
  const API_BASE = 'http://localhost:3001/api';

  // Seed mock data for local storage
  const mockAdoptions = [
    {
      id: 'ad-001',
      name: '林志豪',
      phone: '0912345678',
      email: 'lin@example.com',
      age: 28,
      job: '軟體工程師',
      experience: 'past', // 以前養過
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
      experience: 'current', // 飼養中
      reason: '希望能給我們家的橘貓找一個可愛的伴侶，Mimi 看起來非常親人可愛，我們會一輩子對牠不離不棄！',
      animalId: 'a458365',
      animalName: 'Mimi',
      animalBreed: '混種犬',
      status: '待審核',
      date: '2026-06-24 09:15'
    }
  ];

  const mockVolunteers = [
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
  ];

  const mockDonations = [
    {
      id: 'don-001',
      name: '李國強',
      email: 'lee@example.com',
      amount: 1000,
      method: 'credit', // 信用卡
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
  ];

  // Initialize LocalStorage with seeds if empty
  function initLocalStorage() {
    if (!localStorage.getItem('adoptions')) {
      localStorage.setItem('adoptions', JSON.stringify(mockAdoptions));
    }
    if (!localStorage.getItem('volunteers')) {
      localStorage.setItem('volunteers', JSON.stringify(mockVolunteers));
    }
    if (!localStorage.getItem('donations')) {
      localStorage.setItem('donations', JSON.stringify(mockDonations));
    }
  }
  initLocalStorage();

  // Helper to make API requests with fallback
  async function makeRequest(method, endpoint, body = null) {
    try {
      const options = {
        method,
        headers: {
          'Content-Type': 'application/json'
        }
      };
      if (body) {
        options.body = JSON.stringify(body);
      }
      
      const response = await fetch(`${API_BASE}${endpoint}`, options);
      if (!response.ok) {
        throw new Error('API server returned error');
      }
      return await response.json();
    } catch (err) {
      // Fallback to LocalStorage
      console.warn(`Backend API failed: ${err.message}. Falling back to LocalStorage.`);
      return handleLocalStorageFallback(method, endpoint, body);
    }
  }

  // Handle operations on LocalStorage
  function handleLocalStorageFallback(method, endpoint, body) {
    const key = endpoint.split('/')[1]; // 'adoptions', 'volunteers', 'donations'
    const id = endpoint.split('/')[2];
    
    let items = JSON.parse(localStorage.getItem(key)) || [];

    if (method === 'GET') {
      return items;
    }

    if (method === 'POST') {
      const newItem = {
        id: body.id || `${key.substring(0, 3)}-${Date.now()}`,
        ...body,
        date: body.date || new Date().toISOString().replace('T', ' ').substring(0, 16)
      };
      items.push(newItem);
      localStorage.setItem(key, JSON.stringify(items));
      return newItem;
    }

    if (method === 'PUT') {
      items = items.map(item => {
        if (item.id === id) {
          return { ...item, ...body };
        }
        return item;
      });
      localStorage.setItem(key, JSON.stringify(items));
      return { success: true };
    }

    if (method === 'DELETE') {
      items = items.filter(item => item.id !== id);
      localStorage.setItem(key, JSON.stringify(items));
      return { success: true };
    }
  }

  // Expose Global API Helper
  window.App.api = {
    // Adoptions
    getAdoptions: () => makeRequest('GET', '/adoptions'),
    submitAdoption: (data) => makeRequest('POST', '/adoptions', data),
    updateAdoption: (id, data) => makeRequest('PUT', `/adoptions/${id}`, data),
    deleteAdoption: (id) => makeRequest('DELETE', `/adoptions/${id}`),

    // Volunteers
    getVolunteers: () => makeRequest('GET', '/volunteers'),
    submitVolunteer: (data) => makeRequest('POST', '/volunteers', data),
    updateVolunteer: (id, data) => makeRequest('PUT', `/volunteers/${id}`, data),
    deleteVolunteer: (id) => makeRequest('DELETE', `/volunteers/${id}`),

    // Donations
    getDonations: () => makeRequest('GET', '/donations'),
    submitDonation: (data) => makeRequest('POST', '/donations', data),
    updateDonation: (id, data) => makeRequest('PUT', `/donations/${id}`, data),
    deleteDonation: (id) => makeRequest('DELETE', `/donations/${id}`)
  };
})();
