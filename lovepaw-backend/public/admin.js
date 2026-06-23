// lovepaw-backend/public/admin.js

document.addEventListener('DOMContentLoaded', () => {
  // Application State
  let currentTab = 'adoptions';
  let searchQuery = '';
  
  let adoptions = [];
  let volunteers = [];
  let donations = [];

  // DOM Elements
  const navItems = document.querySelectorAll('.nav-item');
  const pageTitle = document.getElementById('page-title');
  const pageSubtitle = document.getElementById('page-subtitle');
  const searchInput = document.getElementById('search-input');
  const dataTable = document.getElementById('data-table');
  const loadingOverlay = document.getElementById('loading-overlay');
  
  const statPendingAdoptions = document.getElementById('stat-pending-adoptions');
  const statPendingVolunteers = document.getElementById('stat-pending-volunteers');
  const statTotalDonations = document.getElementById('stat-total-donations');
  
  const exportCsvBtn = document.getElementById('export-csv-btn');
  const refreshBtn = document.getElementById('refresh-btn');
  const toastContainer = document.getElementById('toast-container');

  // Tab configurations
  const tabConfigs = {
    adoptions: {
      title: '🐾 領養申請管理',
      subtitle: '審核收容所領養申請名單、核對申請人背景資訊。',
      placeholder: '搜尋申請人姓名、電話、信箱、職業...'
    },
    volunteers: {
      title: '🙋 志工申請管理',
      subtitle: '評估愛心志工服務報名表，查看方便時段與自我介紹。',
      placeholder: '搜尋志工姓名、電話、服務職缺、信箱...'
    },
    donations: {
      title: '💰 捐款資料管理',
      subtitle: '追蹤線上小額捐款明細與ATM轉帳入帳狀態。',
      placeholder: '搜尋捐款人/收據名稱、Email、付款方式...'
    }
  };

  // Helper: Show/Hide Loading Overlay
  function showLoading(show) {
    if (show) {
      loadingOverlay.classList.add('active');
    } else {
      loadingOverlay.classList.remove('active');
    }
  }

  // Helper: Show Toast Notification
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'toastIn 0.35s reverse forwards';
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

  // Fetch Data from Server API
  async function refreshData() {
    showLoading(true);
    try {
      const [adOptionsRes, volunteersRes, donationsRes] = await Promise.all([
        fetch('/api/adoptions'),
        fetch('/api/volunteers'),
        fetch('/api/donations')
      ]);

      if (!adOptionsRes.ok || !volunteersRes.ok || !donationsRes.ok) {
        throw new Error('Server returned an error status');
      }

      adoptions = await adOptionsRes.json();
      volunteers = await volunteersRes.json();
      donations = await donationsRes.json();

      updateStats();
      renderTable();
    } catch (err) {
      console.error('Error fetching admin data:', err);
      showToast('讀取伺服器資料失敗！請檢查後端服務是否正常。', 'danger');
    } finally {
      showLoading(false);
    }
  }

  // Update Stats Count UI
  function updateStats() {
    const pendingAdoptionsCount = adoptions.filter(a => a.status === '待審核' || a.status === '已聯絡').length;
    const pendingVolunteersCount = volunteers.filter(v => v.status === '待處理').length;
    const totalDonationsSum = donations.reduce((sum, d) => sum + parseInt(d.amount || 0), 0);

    statPendingAdoptions.innerText = pendingAdoptionsCount;
    statPendingVolunteers.innerText = pendingVolunteersCount;
    statTotalDonations.innerText = `$${totalDonationsSum.toLocaleString()}`;
  }

  // Render Table content dynamically based on current tab & search
  function renderTable() {
    dataTable.innerHTML = '';
    const query = searchQuery.toLowerCase().trim();

    if (currentTab === 'adoptions') {
      // Filter adoptions
      const filteredAdoptions = adoptions.filter(item => {
        return (
          item.name.toLowerCase().includes(query) ||
          item.phone.toLowerCase().includes(query) ||
          item.email.toLowerCase().includes(query) ||
          item.job.toLowerCase().includes(query) ||
          item.animalName.toLowerCase().includes(query) ||
          item.animalBreed.toLowerCase().includes(query)
        );
      });

      // Headers
      dataTable.innerHTML = `
        <thead>
          <tr>
            <th>申請日期</th>
            <th>申請人</th>
            <th>聯絡資訊</th>
            <th>基本背景</th>
            <th>認養對象</th>
            <th>申請理由</th>
            <th>審核狀態</th>
            <th style="text-align: center;">操作</th>
          </tr>
        </thead>
        <tbody></tbody>
      `;

      const tbody = dataTable.querySelector('tbody');

      if (filteredAdoptions.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--text-muted); padding: 40px 0;">目前無符合搜尋條件的領養申請 🐾</td></tr>`;
        return;
      }

      filteredAdoptions.forEach(item => {
        const tr = document.createElement('tr');
        
        let expText = '未知';
        if (item.experience === 'none') expText = '無經驗';
        if (item.experience === 'past') expText = '以前養過';
        if (item.experience === 'current') expText = '正在飼養';

        tr.innerHTML = `
          <td style="white-space: nowrap;">${item.date}</td>
          <td class="user-info"><strong>${item.name}</strong><br><span>${item.age}歲</span></td>
          <td class="contact-info">${item.phone}<br><span style="color: var(--text-muted);">${item.email}</span></td>
          <td>職業: ${item.job}<br><span style="color: var(--text-muted); font-size: 0.8rem;">養寵經驗: ${expText}</span></td>
          <td style="white-space: nowrap;"><strong class="breed-badge">${item.animalName}</strong><br><span style="color: var(--text-muted); font-size: 0.8rem;">${item.animalBreed}</span></td>
          <td style="max-width: 280px; font-size: 0.85rem;" title="${item.reason}">${item.reason}</td>
          <td>
            <select class="form-control-select" data-id="${item.id}">
              <option value="待審核" ${item.status === '待審核' ? 'selected' : ''}>待審核</option>
              <option value="已聯絡" ${item.status === '已聯絡' ? 'selected' : ''}>已聯絡</option>
              <option value="已核准" ${item.status === '已核准' ? 'selected' : ''}>已核准</option>
              <option value="已拒絕" ${item.status === '已拒絕' ? 'selected' : ''}>已拒絕</option>
            </select>
          </td>
          <td style="text-align: center;">
            <button class="btn-outline delete-btn" data-id="${item.id}" style="border-color: var(--danger); color: var(--danger);">🗑 刪除</button>
          </td>
        `;

        // Event listener: status update
        tr.querySelector('select').addEventListener('change', async (e) => {
          await updateRecordStatus('adoptions', item.id, e.target.value);
        });

        // Event listener: delete
        tr.querySelector('.delete-btn').addEventListener('click', async () => {
          if (confirm(`確定要刪除 ${item.name} 申請領養 ${item.animalName} 的這筆記錄嗎？`)) {
            await deleteRecord('adoptions', item.id);
          }
        });

        tbody.appendChild(tr);
      });

    } else if (currentTab === 'volunteers') {
      // Filter volunteers
      const filteredVolunteers = volunteers.filter(item => {
        return (
          item.name.toLowerCase().includes(query) ||
          item.phone.toLowerCase().includes(query) ||
          item.email.toLowerCase().includes(query) ||
          item.jobTitle.toLowerCase().includes(query) ||
          item.intro.toLowerCase().includes(query)
        );
      });

      // Headers
      dataTable.innerHTML = `
        <thead>
          <tr>
            <th>報名日期</th>
            <th>志工姓名</th>
            <th>聯絡資訊</th>
            <th>申請服務職缺</th>
            <th>方便服務時段</th>
            <th>自我介紹與契機</th>
            <th>審核狀態</th>
            <th style="text-align: center;">操作</th>
          </tr>
        </thead>
        <tbody></tbody>
      `;

      const tbody = dataTable.querySelector('tbody');

      if (filteredVolunteers.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--text-muted); padding: 40px 0;">目前無符合搜尋條件的志工報名 🙋</td></tr>`;
        return;
      }

      filteredVolunteers.forEach(item => {
        const tr = document.createElement('tr');
        
        const timesMap = {
          'weekday-morning': '平日早班',
          'weekday-afternoon': '平日午班',
          'weekend-morning': '假日早班',
          'weekend-afternoon': '假日午班'
        };
        const formattedTimes = item.timeSlots ? item.timeSlots.map(t => timesMap[t] || t).join(', ') : '無填寫';

        tr.innerHTML = `
          <td style="white-space: nowrap;">${item.date}</td>
          <td class="user-info"><strong>${item.name}</strong></td>
          <td class="contact-info">${item.phone}<br><span style="color: var(--text-muted);">${item.email}</span></td>
          <td style="font-weight: 600; color: var(--primary);">${item.jobTitle}</td>
          <td style="font-size: 0.85rem; color: var(--text-muted);">${formattedTimes}</td>
          <td style="max-width: 280px; font-size: 0.85rem;" title="${item.intro}">${item.intro}</td>
          <td>
            <select class="form-control-select" data-id="${item.id}">
              <option value="待處理" ${item.status === '待處理' ? 'selected' : ''}>待處理</option>
              <option value="已聯絡" ${item.status === '已聯絡' ? 'selected' : ''}>已聯絡</option>
              <option value="已錄取" ${item.status === '已錄取' ? 'selected' : ''}>已錄取</option>
              <option value="不錄取" ${item.status === '不錄取' ? 'selected' : ''}>不錄取</option>
            </select>
          </td>
          <td style="text-align: center;">
            <button class="btn-outline delete-btn" data-id="${item.id}" style="border-color: var(--danger); color: var(--danger);">🗑 刪除</button>
          </td>
        `;

        // Event listener: status update
        tr.querySelector('select').addEventListener('change', async (e) => {
          await updateRecordStatus('volunteers', item.id, e.target.value);
        });

        // Event listener: delete
        tr.querySelector('.delete-btn').addEventListener('click', async () => {
          if (confirm(`確定要刪除志工 ${item.name} 的報名記錄嗎？`)) {
            await deleteRecord('volunteers', item.id);
          }
        });

        tbody.appendChild(tr);
      });

    } else if (currentTab === 'donations') {
      // Filter donations
      const filteredDonations = donations.filter(item => {
        return (
          item.name.toLowerCase().includes(query) ||
          item.email.toLowerCase().includes(query) ||
          item.method.toLowerCase().includes(query)
        );
      });

      // Headers
      dataTable.innerHTML = `
        <thead>
          <tr>
            <th>捐款時間</th>
            <th>捐款收據名稱</th>
            <th>電子信箱</th>
            <th>付款方式</th>
            <th>是否匿名</th>
            <th>捐款金額</th>
            <th>狀態</th>
            <th style="text-align: center;">操作</th>
          </tr>
        </thead>
        <tbody></tbody>
      `;

      const tbody = dataTable.querySelector('tbody');

      if (filteredDonations.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: var(--text-muted); padding: 40px 0;">目前無符合搜尋條件的捐款資料 💰</td></tr>`;
        return;
      }

      filteredDonations.forEach(item => {
        const tr = document.createElement('tr');
        
        const methodsMap = {
          'credit': '線上信用卡',
          'linepay': 'Line Pay',
          'atm': 'ATM 轉帳'
        };
        const formattedMethod = methodsMap[item.method] || item.method;

        tr.innerHTML = `
          <td style="white-space: nowrap;">${item.date}</td>
          <td class="user-info"><strong>${item.name}</strong></td>
          <td class="contact-info"><a href="mailto:${item.email}">${item.email}</a></td>
          <td>${formattedMethod}</td>
          <td>${item.anonymous ? '<span class="badge" style="background-color: rgba(81, 207, 102, 0.15); color: var(--success);">是</span>' : '<span class="badge" style="background-color: rgba(255, 255, 255, 0.05); color: var(--text-muted);">否</span>'}</td>
          <td style="font-weight: 700; color: var(--primary); font-size: 1rem;">$${parseInt(item.amount || 0).toLocaleString()}</td>
          <td>
            <select class="form-control-select" data-id="${item.id}">
              <option value="已入帳" ${item.status === '已入帳' ? 'selected' : ''}>已入帳</option>
              <option value="處理中" ${item.status === '處理中' ? 'selected' : ''}>處理中</option>
            </select>
          </td>
          <td style="text-align: center;">
            <button class="btn-outline delete-btn" data-id="${item.id}" style="border-color: var(--danger); color: var(--danger);">🗑 刪除</button>
          </td>
        `;

        // Event listener: status update
        tr.querySelector('select').addEventListener('change', async (e) => {
          await updateRecordStatus('donations', item.id, e.target.value);
        });

        // Event listener: delete
        tr.querySelector('.delete-btn').addEventListener('click', async () => {
          if (confirm(`確定要刪除這筆來自 ${item.name} 的 $${item.amount} 元捐款記錄嗎？`)) {
            await deleteRecord('donations', item.id);
          }
        });

        tbody.appendChild(tr);
      });
    }
  }

  // Update Status in Backend API
  async function updateRecordStatus(key, id, newStatus) {
    showLoading(true);
    try {
      const response = await fetch(`/api/${key}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (!response.ok) {
        throw new Error('Failed to update status');
      }

      showToast('狀態更新成功！');
      
      // Update local state without full reload for faster feel
      if (key === 'adoptions') {
        adoptions = adoptions.map(item => item.id === id ? { ...item, status: newStatus } : item);
      } else if (key === 'volunteers') {
        volunteers = volunteers.map(item => item.id === id ? { ...item, status: newStatus } : item);
      } else if (key === 'donations') {
        donations = donations.map(item => item.id === id ? { ...item, status: newStatus } : item);
      }

      updateStats();
      renderTable();
    } catch (err) {
      console.error(err);
      showToast('變更狀態失敗，請重試！', 'danger');
    } finally {
      showLoading(false);
    }
  }

  // Delete Record in Backend API
  async function deleteRecord(key, id) {
    showLoading(true);
    try {
      const response = await fetch(`/api/${key}/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Failed to delete item');
      }

      showToast('記錄已成功刪除！');
      
      // Remove from local state
      if (key === 'adoptions') {
        adoptions = adoptions.filter(item => item.id !== id);
      } else if (key === 'volunteers') {
        volunteers = volunteers.filter(item => item.id !== id);
      } else if (key === 'donations') {
        donations = donations.filter(item => item.id !== id);
      }

      updateStats();
      renderTable();
    } catch (err) {
      console.error(err);
      showToast('刪除記錄失敗，請重試！', 'danger');
    } finally {
      showLoading(false);
    }
  }

  // Export to CSV with UTF-8 BOM encoding for Excel Traditional Chinese support
  function exportToCSV() {
    let headers = [];
    let rows = [];
    let filename = `LovePaw_${currentTab}_export.csv`;
    const query = searchQuery.toLowerCase().trim();

    if (currentTab === 'adoptions') {
      const filtered = adoptions.filter(item => {
        return (
          item.name.toLowerCase().includes(query) ||
          item.phone.toLowerCase().includes(query) ||
          item.email.toLowerCase().includes(query)
        );
      });

      headers = ['申請日期', '申請人姓名', '年齡', '職業', '電話', 'Email', '養寵經驗', '申請領養動物', '領養理由', '狀態'];
      rows = filtered.map(item => [
        item.date,
        item.name,
        item.age,
        item.job,
        `="${item.phone}"`, // Excel force string to keep leading 0
        item.email,
        item.experience === 'none' ? '無經驗' : item.experience === 'past' ? '以前養過' : '目前飼養中',
        item.animalName,
        item.reason.replace(/"/g, '""'),
        item.status
      ]);
    } else if (currentTab === 'volunteers') {
      const filtered = volunteers.filter(item => {
        return (
          item.name.toLowerCase().includes(query) ||
          item.phone.toLowerCase().includes(query) ||
          item.email.toLowerCase().includes(query)
        );
      });

      headers = ['報名日期', '志工姓名', '電話', 'Email', '申請服務職缺', '方便時段', '自我介紹與契機', '狀態'];
      rows = filtered.map(item => [
        item.date,
        item.name,
        `="${item.phone}"`,
        item.email,
        item.jobTitle,
        item.timeSlots ? item.timeSlots.join('/') : '',
        item.intro.replace(/"/g, '""'),
        item.status
      ]);
    } else if (currentTab === 'donations') {
      const filtered = donations.filter(item => {
        return (
          item.name.toLowerCase().includes(query) ||
          item.email.toLowerCase().includes(query)
        );
      });

      headers = ['捐款時間', '捐款人/收據名稱', '信箱', '付款方式', '是否匿名', '捐款金額', '狀態'];
      rows = filtered.map(item => [
        item.date,
        item.name,
        item.email,
        item.method,
        item.anonymous ? '是' : '否',
        item.amount,
        item.status
      ]);
    }

    if (rows.length === 0) {
      showToast('目前無可匯出的數據！', 'danger');
      return;
    }

    // Excel Traditional Chinese Compatibility: Prefix string with BOM character \uFEFF
    const csvContent = "\uFEFF" + [
      headers.join(','),
      ...rows.map(r => r.map(val => `"${val}"`).join(','))
    ].join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", filename);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast(`已成功下載 CSV 報表 (${rows.length} 筆資料)`);
    }
  }

  // Event Bindings
  
  // Tab change
  navItems.forEach(btn => {
    btn.addEventListener('click', () => {
      navItems.forEach(item => item.classList.remove('active'));
      btn.classList.add('active');
      
      currentTab = btn.getAttribute('data-tab');
      
      // Update titles
      pageTitle.innerHTML = tabConfigs[currentTab].title;
      pageSubtitle.innerText = tabConfigs[currentTab].subtitle;
      searchInput.placeholder = tabConfigs[currentTab].placeholder;
      
      // Clear search
      searchInput.value = '';
      searchQuery = '';
      
      renderTable();
    });
  });

  // Search input
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderTable(); // instant render on type
  });

  // Refresh button
  refreshBtn.addEventListener('click', () => {
    refreshData();
    showToast('數據刷新成功！');
  });

  // Export CSV button
  exportCsvBtn.addEventListener('click', () => {
    exportToCSV();
  });

  // Initial Data Load
  refreshData();
});
