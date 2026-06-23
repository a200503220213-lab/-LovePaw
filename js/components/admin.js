// js/components/admin.js

window.App = window.App || {};

window.App.renderAdminPage = function() {
  const container = document.createElement('div');
  container.className = 'container';
  container.style.padding = '50px 15px';
  container.style.maxWidth = '800px';

  // Section Header
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.innerText = '⚙️ 後台管理引導與控制';

  const subtitle = document.createElement('p');
  subtitle.className = 'section-subtitle';
  subtitle.innerText = '為提升安全性與效能，管理後台已分離並移至獨立的後端管理伺服器。';

  container.appendChild(title);
  container.appendChild(subtitle);

  // Connection status indicator
  const connectionCard = document.createElement('div');
  connectionCard.style.background = 'var(--surface)';
  connectionCard.style.border = '1px solid var(--border)';
  connectionCard.style.borderRadius = 'var(--radius-md)';
  connectionCard.style.padding = '30px';
  connectionCard.style.boxShadow = 'var(--shadow-sm)';
  connectionCard.style.marginBottom = '30px';
  connectionCard.style.textAlign = 'center';

  connectionCard.innerHTML = `
    <div style="display: inline-flex; align-items: center; justify-content: center; width: 60px; height: 60px; border-radius: 50%; background: rgba(132, 94, 247, 0.1); margin-bottom: 20px;">
      <span style="font-size: 2rem;">🛡️</span>
    </div>
    <h3 style="font-size: 1.4rem; margin-bottom: 12px; font-weight: 700;">獨立後端管理系統 (lovepaw-backend)</h3>
    <p style="font-size: 0.95rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 25px;">
      請確保您已經在終端機中進入 <code>lovepaw-backend</code> 資料夾並執行 <code>node server.js</code> 啟動服務。
    </p>
    
    <div style="display: flex; justify-content: center; gap: 15px; flex-wrap: wrap;">
      <a href="http://localhost:3001" target="_blank" class="btn btn-primary" style="text-decoration: none; padding: 12px 30px;">
        🔗 開啟獨立管理後台 (Port 3001)
      </a>
      <button id="check-status-btn" class="btn btn-secondary">
        🔍 偵測後端狀態
      </button>
    </div>
    
    <div id="status-result" style="margin-top: 20px; font-size: 0.9rem; font-weight: 500; min-height: 24px;">
      <span style="color: var(--text-muted);">尚未偵測狀態</span>
    </div>
  `;

  container.appendChild(connectionCard);

  // LocalStorage Snapshot Section
  const backupCard = document.createElement('div');
  backupCard.style.background = 'var(--surface)';
  backupCard.style.border = '1px solid var(--border)';
  backupCard.style.borderRadius = 'var(--radius-md)';
  backupCard.style.padding = '30px';
  backupCard.style.boxShadow = 'var(--shadow-sm)';

  backupCard.innerHTML = `
    <h4 style="font-size: 1.15rem; margin-bottom: 10px; font-weight: 700; display: flex; align-items: center; gap: 8px;">
      🗄️ LocalStorage 本地數據快照 (離線備用)
    </h4>
    <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 20px; line-height: 1.5;">
      當後端伺服器未啟動時，前台網站提交的申請與捐款將暫存於您的瀏覽器 LocalStorage 中。您可以在此查看或清除這些暫存資料。
    </p>
    
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin-bottom: 25px;">
      <div style="background: var(--bg); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 15px; text-align: center;">
        <div id="local-count-adoptions" style="font-size: 1.6rem; font-weight: 700; color: var(--primary);">0</div>
        <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 5px;">本地領養申請暫存</div>
      </div>
      <div style="background: var(--bg); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 15px; text-align: center;">
        <div id="local-count-volunteers" style="font-size: 1.6rem; font-weight: 700; color: var(--secondary);">0</div>
        <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 5px;">本地志工報名暫存</div>
      </div>
      <div style="background: var(--bg); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 15px; text-align: center;">
        <div id="local-count-donations" style="font-size: 1.6rem; font-weight: 700; color: var(--success);">0</div>
        <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 5px;">本地捐款資料暫存</div>
      </div>
    </div>
    
    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
      <button id="clear-local-btn" class="btn btn-secondary" style="border-color: var(--danger); color: var(--danger); font-size: 0.85rem; padding: 8px 16px;">
        ⚠️ 清除瀏覽器暫存數據
      </button>
    </div>
  `;

  container.appendChild(backupCard);

  // Logic: Detect server health
  async function checkServerStatus() {
    const statusDiv = container.querySelector('#status-result');
    statusDiv.innerHTML = '<span style="color: var(--warning);">正在檢測後端連線...</span>';
    
    try {
      const response = await fetch('http://localhost:3001/api/health');
      if (response.ok) {
        const data = await response.json();
        statusDiv.innerHTML = `
          <span style="color: var(--success); font-weight: 700;">🟢 後端伺服器已正常啟動！</span>
          <span style="color: var(--text-muted); font-size: 0.8rem; margin-left: 10px;">伺服器時間: ${data.serverTime.replace('T', ' ').substring(0, 19)}</span>
        `;
      } else {
        throw new Error('Healthy status check failed');
      }
    } catch (err) {
      statusDiv.innerHTML = '<span style="color: var(--danger); font-weight: 700;">🔴 偵測失敗。後端伺服器尚未啟動，目前前台將自動回退至 LocalStorage 儲存機制。</span>';
    }
  }

  // Logic: Load LocalStorage Counts
  function loadLocalStorageCounts() {
    const adoptions = JSON.parse(localStorage.getItem('adoptions')) || [];
    const volunteers = JSON.parse(localStorage.getItem('volunteers')) || [];
    const donations = JSON.parse(localStorage.getItem('donations')) || [];

    container.querySelector('#local-count-adoptions').innerText = adoptions.length;
    container.querySelector('#local-count-volunteers').innerText = volunteers.length;
    container.querySelector('#local-count-donations').innerText = donations.length;
  }

  // Event Listeners
  setTimeout(() => {
    // Check on render
    checkServerStatus();
    loadLocalStorageCounts();

    const checkBtn = container.querySelector('#check-status-btn');
    checkBtn.addEventListener('click', checkServerStatus);

    const clearBtn = container.querySelector('#clear-local-btn');
    clearBtn.addEventListener('click', () => {
      if (confirm('確定要清除瀏覽器中的本地暫存數據嗎？這會清除所有尚未同步至後端的離線申請記錄！')) {
        localStorage.removeItem('adoptions');
        localStorage.removeItem('volunteers');
        localStorage.removeItem('donations');
        // Re-initialize with empty seeds or blank
        localStorage.setItem('adoptions', JSON.stringify([]));
        localStorage.setItem('volunteers', JSON.stringify([]));
        localStorage.setItem('donations', JSON.stringify([]));
        
        loadLocalStorageCounts();
        alert('本地暫存數據已清除。');
      }
    });
  }, 50);

  return container;
};
