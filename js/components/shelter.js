// js/components/shelter.js

window.App = window.App || {};

window.App.renderShelterPage = function() {
  const shelterAnnouncements = window.App.data.shelterAnnouncements;

  const container = document.createElement('div');
  container.className = 'container';
  container.style.padding = '40px 15px';

  // Title
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.innerText = '收容公告與流浪通報';

  const subtitle = document.createElement('p');
  subtitle.className = 'section-subtitle';
  subtitle.innerText = '整合公立收容所的即時協尋資訊，並提供簡易的流浪動物通報管道，攜手守護毛孩的回家之路。';

  container.appendChild(title);
  container.appendChild(subtitle);

  // Two Column Layout
  const layout = document.createElement('div');
  layout.className = 'shelter-layout';

  // -------------------------------------------------------------
  // LEFT COLUMN: Announcements
  // -------------------------------------------------------------
  const leftCol = document.createElement('div');
  
  const annTitle = document.createElement('h3');
  annTitle.style.marginBottom = '25px';
  annTitle.style.display = 'flex';
  annTitle.style.alignItems = 'center';
  annTitle.style.gap = '10px';
  annTitle.innerHTML = '📢 公立收容協尋公告';
  leftCol.appendChild(annTitle);

  const annList = document.createElement('div');
  annList.className = 'announcements-list';

  shelterAnnouncements.forEach(ann => {
    const card = document.createElement('div');
    card.className = 'announcement-card';

    // Different icon for different alert types
    let iconHTML = '📌';
    let iconClass = '';
    if (ann.type === 'injured') {
      iconHTML = '🩹';
      iconClass = 'injured';
    } else if (ann.type === 'lost') {
      iconHTML = '🔍';
      iconClass = 'lost';
    }

    card.innerHTML = `
      <div class="ann-icon ${iconClass}">
        <span style="font-size: 1.5rem;">${iconHTML}</span>
      </div>
      <div class="ann-content">
        <h3>${ann.title}</h3>
        <p style="font-size: 0.95rem; color: var(--text-muted); margin-bottom: 10px;">${ann.description}</p>
        <div class="ann-meta">
          <span>📅 公告日期: ${ann.date}</span>
          <span>📍 拾獲地點: ${ann.location}</span>
        </div>
        <div class="ann-meta" style="margin-top: 5px;">
          <span style="color: var(--primary); font-weight: 700;">📞 聯絡管道: ${ann.contact}</span>
        </div>
      </div>
    `;
    annList.appendChild(card);
  });

  leftCol.appendChild(annList);
  layout.appendChild(leftCol);

  // -------------------------------------------------------------
  // RIGHT COLUMN: Reporting Flow & Form
  // -------------------------------------------------------------
  const rightCol = document.createElement('div');
  rightCol.style.display = 'flex';
  rightCol.style.flexDirection = 'column';
  rightCol.style.gap = '30px';

  // Reporting Guide
  const guideCard = document.createElement('div');
  guideCard.className = 'reporting-guide';
  guideCard.innerHTML = `
    <h3 style="margin-bottom: 20px;">🚨 發現流浪動物通報指南</h3>
    <div class="guide-step">
      <div class="step-num">1</div>
      <div class="step-content">
        <h4>觀察與安全評估</h4>
        <p>確認自身與動物的安全。如果動物具有攻擊性或極度緊繃，請保持安全距離，切勿強行捕捉。</p>
      </div>
    </div>
    <div class="guide-step">
      <div class="step-num">2</div>
      <div class="step-content">
        <h4>拍照並記錄地點</h4>
        <p>拍下動物的清晰照片（包含特徵與傷勢），並記錄精確的地理位置、街道名稱或明顯地標。</p>
      </div>
    </div>
    <div class="guide-step">
      <div class="step-num">3</div>
      <div class="step-content">
        <h4>填寫下方表單</h4>
        <p>填寫流浪動物通報表單，我們會將資訊即時發布至協尋地圖並通知附近志工與動保救援小組。</p>
      </div>
    </div>
  `;
  rightCol.appendChild(guideCard);

  // Reporting Form Card
  const formCard = document.createElement('div');
  formCard.style.background = 'var(--surface)';
  formCard.style.borderRadius = 'var(--radius-md)';
  formCard.style.padding = '35px';
  formCard.style.border = '1px solid var(--border)';
  formCard.style.boxShadow = 'var(--shadow-sm)';

  formCard.innerHTML = `
    <h3 style="margin-bottom: 20px; display: flex; align-items: center; gap: 10px;">📋 線上流浪動物通報表單</h3>
    <form id="reporting-form">
      <div class="form-group">
        <label class="form-label" for="rep-animal">動物種類 *</label>
        <select id="rep-animal" class="form-control" required>
          <option value="">請選擇種類</option>
          <option value="dog">狗 (Dog)</option>
          <option value="cat">貓 (Cat)</option>
          <option value="other">其他動物 (Other)</option>
        </select>
      </div>

      <div class="form-group">
        <label class="form-label" for="rep-status">動物健康狀態 *</label>
        <select id="rep-status" class="form-control" required>
          <option value="">請選擇狀態</option>
          <option value="normal">健康良好，無外傷</option>
          <option value="sick">生病中（消瘦、皮膚病、無活力）</option>
          <option value="injured">受傷流血/骨折（需緊急救援）</option>
        </select>
      </div>

      <div class="form-group">
        <label class="form-label" for="rep-location">拾獲/發現詳細地址 *</label>
        <input type="text" id="rep-location" class="form-control" placeholder="請輸入縣市、街道、地標等資訊" required>
      </div>

      <div class="form-group">
        <label class="form-label" for="rep-desc">動物特徵描述 *</label>
        <textarea id="rep-desc" class="form-control" placeholder="請描述毛色、品種、體型、是否戴有項圈或任何特殊特徵..." required></textarea>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label class="form-label" for="rep-name">通報人姓名 *</label>
          <input type="text" id="rep-name" class="form-control" placeholder="您的姓名" required>
        </div>
        <div class="form-group">
          <label class="form-label" for="rep-phone">聯絡電話 *</label>
          <input type="tel" id="rep-phone" class="form-control" placeholder="聯絡電話" pattern="[0-9-]{9,11}" required>
        </div>
      </div>

      <button type="submit" class="btn btn-secondary" style="width: 100%; margin-top: 10px;">
        📢 送出緊急通報
      </button>
    </form>
  `;

  // Submit Handler
  const form = formCard.querySelector('#reporting-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerText = '通報提交中...';

    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerText = '📢 送出緊急通報';
      showToast('🚨 通報成功！通報資料已同步至救援網絡，感謝您的善心協助！若有緊急狀況，可直接撥打 1959 全國動保專線。');
    }, 1000);
  });

  rightCol.appendChild(formCard);
  layout.appendChild(rightCol);

  container.appendChild(layout);

  function showToast(message) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast success';
    toast.innerHTML = `
      <span>${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'toastIn 0.35s reverse forwards';
      setTimeout(() => toast.remove(), 400);
    }, 6000);
  }

  return container;
};
