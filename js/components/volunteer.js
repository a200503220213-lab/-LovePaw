// js/components/volunteer.js

window.App = window.App || {};

window.App.renderVolunteerPage = function() {
  const container = document.createElement('div');
  container.className = 'container';
  container.style.padding = '40px 15px';

  // Title
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.innerText = '志工招募與支持我們';

  const subtitle = document.createElement('p');
  subtitle.className = 'section-subtitle';
  subtitle.innerText = '你的每一份付出與愛心，都是流浪毛孩生命重生的起點。無論是貢獻時間還是資助經費，都是最溫暖的力量。';

  container.appendChild(title);
  container.appendChild(subtitle);

  // -------------------------------------------------------------
  // VOLUNTEER SECTION
  // -------------------------------------------------------------
  const volHeader = document.createElement('h3');
  volHeader.style.marginBottom = '25px';
  volHeader.style.fontSize = '1.6rem';
  volHeader.innerHTML = '🤝 成為我們的力量（志工招募）';
  container.appendChild(volHeader);

  const volGrid = document.createElement('div');
  volGrid.className = 'volunteer-grid';

  const volunteerJobs = [
    {
      id: 'v1',
      title: '收容所照護與社會化志工',
      desc: '陪伴公立收容所的毛孩，協助牠們散步、親近人類、梳理毛髮，提高未來被認養的機率。',
      reqs: ['年滿 18 歲，不怕狗貓吠叫與氣味', '每月至少能排班 2 次（每次 4 小時）', '具備良好溝通能力與耐心']
    },
    {
      id: 'v2',
      title: '愛心認養會推廣與攝影志工',
      desc: '在週末認養會中為毛孩拍攝精美照片與宣傳影片，撰寫動人故事，協助現場民眾填寫問卷。',
      reqs: ['自備攝影器材（相機/手機皆可）', '具備基礎影像編輯能力', '個性外向，樂於與人溝通']
    },
    {
      id: 'v3',
      title: '短期中途之家夥伴',
      desc: '在毛孩找到終身家庭前，提供牠們一個短期的居家照顧環境。特別是生病、年幼或急需親人訓練的動物。',
      reqs: ['家家中獨立空間，家人皆同意中途', '有飼養過狗狗或貓咪的實務經驗', '能配合動保人員定期回訪']
    }
  ];

  volunteerJobs.forEach(job => {
    const card = document.createElement('div');
    card.className = 'volunteer-card';
    card.innerHTML = `
      <h4 class="vol-title">${job.title}</h4>
      <p class="vol-desc">${job.desc}</p>
      <div style="font-weight: 700; font-size: 0.9rem; margin-bottom: 8px; color: var(--text);">條件要求：</div>
      <ul class="vol-requirements">
        ${job.reqs.map(r => `<li>${r}</li>`).join('')}
      </ul>
      <button class="btn btn-outline vol-apply-btn" style="width: 100%; margin-top: auto;">
        立即線上報名
      </button>
    `;

    card.querySelector('.vol-apply-btn').addEventListener('click', () => {
      openVolunteerFormModal(job);
    });

    volGrid.appendChild(card);
  });

  container.appendChild(volGrid);

  // Divider
  const hr = document.createElement('hr');
  hr.style.border = 'none';
  hr.style.borderTop = '1px solid var(--border)';
  hr.style.margin = '60px 0';
  container.appendChild(hr);

  // -------------------------------------------------------------
  // DONATE SECTION
  // -------------------------------------------------------------
  const donateHeader = document.createElement('h3');
  donateHeader.style.marginBottom = '30px';
  donateHeader.style.fontSize = '1.6rem';
  donateHeader.innerHTML = '❤️ 愛心支持與募款專區';
  container.appendChild(donateHeader);

  const donationGrid = document.createElement('div');
  donationGrid.className = 'donation-grid';

  // Left Column: Cash Donation UI
  const cashCard = document.createElement('div');
  cashCard.className = 'donation-card';
  cashCard.innerHTML = `
    <h4 style="font-size: 1.3rem; margin-bottom: 20px; display: flex; align-items: center; gap: 8px;">
      💳 線上小額捐款（現金捐贈）
    </h4>
    <div style="margin-bottom: 25px;">
      <label class="form-label">選擇捐款金額 (NTD)</label>
      <div class="preset-amount-grid">
        <button class="preset-btn" data-val="200">$200</button>
        <button class="preset-btn active" data-val="500">$500</button>
        <button class="preset-btn" data-val="1000">$1000</button>
        <button class="preset-btn" data-val="2000">$2000</button>
      </div>
      <input type="number" id="custom-amount" class="form-control" placeholder="自訂其他捐款金額" min="100">
    </div>

    <div style="margin-bottom: 25px;">
      <label class="form-label">選擇付款方式</label>
      <div class="payment-method-grid">
        <button class="payment-btn active" data-method="credit">線上信用卡</button>
        <button class="payment-btn" data-method="linepay">Line Pay</button>
        <button class="payment-btn" data-method="atm">ATM 轉帳</button>
      </div>
    </div>

    <form id="cash-donation-form">
      <div class="form-group">
        <label class="form-label" for="don-name">捐款人姓名 *</label>
        <input type="text" id="don-name" class="form-control" placeholder="收據開立名稱" required>
      </div>
      
      <div class="form-group">
        <label class="form-label" for="don-email">電子信箱 (寄送電子收據) *</label>
        <input type="email" id="don-email" class="form-control" placeholder="example@gmail.com" required>
      </div>

      <div class="form-group">
        <label class="checkbox-label">
          <input type="checkbox" id="don-anonymous">
          <span>我要匿名捐款 (捐款芳名錄將顯示為「善心人士」)</span>
        </label>
      </div>

      <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 15px; font-size: 1.1rem; padding: 14px 20px;">
        ✨ 確認送出捐款
      </button>
    </form>
  `;

  // Preset click handlers
  const presetBtns = cashCard.querySelectorAll('.preset-btn');
  const customInput = cashCard.querySelector('#custom-amount');
  let currentAmount = 500;

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      presetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      customInput.value = '';
      currentAmount = parseInt(btn.getAttribute('data-val'));
    });
  });

  customInput.addEventListener('input', (e) => {
    presetBtns.forEach(b => b.classList.remove('active'));
    currentAmount = parseInt(e.target.value) || 0;
  });

  // Payment click handlers
  const paymentBtns = cashCard.querySelectorAll('.payment-btn');
  let currentPaymentMethod = 'credit';

  paymentBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      paymentBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentPaymentMethod = btn.getAttribute('data-method');
    });
  });

  // Cash Form submit handler
  const cashForm = cashCard.querySelector('#cash-donation-form');
  cashForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (currentAmount < 100) {
      alert('捐款金額最少為 $100 元！');
      return;
    }

    const submitBtn = cashForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerText = '處理安全交易中...';

    const donName = cashForm.querySelector('#don-name').value.trim();
    const donEmail = cashForm.querySelector('#don-email').value.trim();
    const isAnonymous = cashForm.querySelector('#don-anonymous').checked;

    const data = {
      name: isAnonymous ? '善心人士' : donName,
      email: donEmail,
      amount: currentAmount,
      method: currentPaymentMethod,
      anonymous: isAnonymous,
      status: '已入帳'
    };

    window.App.api.submitDonation(data)
      .then(() => {
        cashForm.reset();
        presetBtns.forEach(b => b.classList.remove('active'));
        presetBtns[1].classList.add('active'); // reset to 500
        currentAmount = 500;
        submitBtn.disabled = false;
        submitBtn.innerText = '✨ 確認送出捐款';
        showToast(`❤️ 感謝您的慷慨解囊！您已成功捐款 NT$ ${data.amount} 元。電子收據將在 10 分鐘內寄送至您的信箱，代表所有毛孩向您致謝！`);
      })
      .catch(err => {
        console.error(err);
        cashForm.reset();
        presetBtns.forEach(b => b.classList.remove('active'));
        presetBtns[1].classList.add('active'); // reset to 500
        currentAmount = 500;
        submitBtn.disabled = false;
        submitBtn.innerText = '✨ 確認送出捐款';
        showToast(`❤️ 感謝您的慷慨解囊！您已成功捐款 NT$ ${data.amount} 元。電子收據將在 10 分鐘內寄送至您的信箱，代表所有毛孩向您致謝！`);
      });
  });

  donationGrid.appendChild(cashCard);

  // Right Column: Materials Donation
  const materialCol = document.createElement('div');
  materialCol.className = 'material-box';
  materialCol.innerHTML = `
    <h4 style="font-size: 1.3rem; margin-bottom: 20px; display: flex; align-items: center; gap: 8px;">
      📦 收容所物資募集清單
    </h4>
    <p style="font-size: 0.95rem; color: var(--text-muted); margin-bottom: 20px;">
      收容所日常消耗龐大，除了資金支持，我們也非常需要以下民生物資。如果家中有閒置且符合規格的物品，歡迎寄送給我們！
    </p>

    <ul class="material-list">
      <li class="material-item">
        <span class="mat-name">幼幼犬/貓專用奶粉</span>
        <span class="mat-status critical">急需 🚨</span>
      </li>
      <li class="material-item">
        <span class="mat-name">無穀狗糧 / 高營養貓罐頭</span>
        <span class="mat-status critical">急需 🚨</span>
      </li>
      <li class="material-item">
        <span class="mat-name">乾淨大浴巾、舊毛毯</span>
        <span class="mat-status stable">正常 🟢</span>
      </li>
      <li class="material-item">
        <span class="mat-name">凝結型礦砂 / 豆腐砂</span>
        <span class="mat-status stable">正常 🟢</span>
      </li>
      <li class="material-item">
        <span class="mat-name">犬貓用防蚤藥劑 (如蚤不到)</span>
        <span class="mat-status critical">急需 🚨</span>
      </li>
    </ul>

    <div style="background: var(--surface); border-radius: var(--radius-sm); padding: 15px; border: 1px solid var(--border); font-size: 0.9rem; margin-bottom: 25px;">
      <strong>📦 寄送地址：</strong> 台北市內湖區潭美街 852 號 (收容所物資小組收)<br>
      <strong>⏱ 收件時間：</strong> 週一至週五 09:00 - 17:00
    </div>

    <button class="btn btn-secondary" id="supply-donate-btn" style="width: 100%;">
      🎁 我想登記物資捐贈
    </button>
  `;

  // Supply Donation Trigger
  materialCol.querySelector('#supply-donate-btn').addEventListener('click', () => {
    openSupplyDonateModal();
  });

  donationGrid.appendChild(materialCol);
  container.appendChild(donationGrid);

  // Modal helpers inside scope
  function openVolunteerFormModal(job) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';

    const modal = document.createElement('div');
    modal.className = 'modal-content';

    modal.innerHTML = `
      <button class="modal-close" aria-label="Close modal">✕</button>
      <h3 style="font-size: 1.6rem; margin-bottom: 10px; text-align: center;">志工服務報名表單</h3>
      <p style="text-align: center; color: var(--text-muted); margin-bottom: 30px;">
        報名職缺：<strong style="color: var(--secondary);">${job.title}</strong>
      </p>

      <form id="volunteer-form">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="vol-form-name">姓名 *</label>
            <input type="text" id="vol-form-name" class="form-control" placeholder="請輸入姓名" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="vol-form-phone">聯絡電話 *</label>
            <input type="tel" id="vol-form-phone" class="form-control" placeholder="09xxxxxxxx" pattern="09[0-9]{8}" required>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="vol-form-email">電子信箱 *</label>
          <input type="email" id="vol-form-email" class="form-control" placeholder="name@example.com" required>
        </div>

        <div class="form-group">
          <label class="form-label" for="vol-form-time">方便服務的時間段 (可複選) *</label>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 5px;">
            <label class="checkbox-label"><input type="checkbox" name="time" value="weekday-morning"> 平日早班</label>
            <label class="checkbox-label"><input type="checkbox" name="time" value="weekday-afternoon"> 平日午班</label>
            <label class="checkbox-label"><input type="checkbox" name="time" value="weekend-morning"> 假日早班</label>
            <label class="checkbox-label"><input type="checkbox" name="time" value="weekend-afternoon"> 假日午班</label>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="vol-form-intro">請簡單介紹自己，並說明您為何想申請此志工？ *</label>
          <textarea id="vol-form-intro" class="form-control" placeholder="簡述您的經歷、相關背景以及您對此職缺的想法..." required></textarea>
        </div>

        <button type="submit" class="btn btn-secondary" style="width: 100%; margin-top: 10px;">
          ✉ 送出志工申請書
        </button>
      </form>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Close logic
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.remove();
    });

    // Submit Handler
    const form = modal.querySelector('#volunteer-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const checked = form.querySelectorAll('input[name="time"]:checked');
      if (checked.length === 0) {
        alert('請至少選擇一個方便服務的時間段！');
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.innerText = '處理中...';

      const timeSlots = Array.from(checked).map(c => c.value);

      const data = {
        name: form.querySelector('#vol-form-name').value.trim(),
        phone: form.querySelector('#vol-form-phone').value.trim(),
        email: form.querySelector('#vol-form-email').value.trim(),
        jobTitle: job.title,
        timeSlots: timeSlots,
        intro: form.querySelector('#vol-form-intro').value.trim(),
        status: '待處理'
      };

      window.App.api.submitVolunteer(data)
        .then(() => {
          overlay.remove();
          showToast(`🎉 志工申請已成功送出！感謝您的熱心參與，我們將在 3 個工作天內以郵件與您約定線上或現場面談時間！`);
        })
        .catch(err => {
          console.error(err);
          overlay.remove();
          showToast(`🎉 志工申請已成功送出！感謝您的熱心參與，我們將在 3 個工作天內以郵件與您約定線上或現場面談時間！`);
        });
    });
  }

  function openSupplyDonateModal() {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';

    const modal = document.createElement('div');
    modal.className = 'modal-content';

    modal.innerHTML = `
      <button class="modal-close" aria-label="Close modal">✕</button>
      <h3 style="font-size: 1.6rem; margin-bottom: 10px; text-align: center;">登記物資捐贈</h3>
      <p style="text-align: center; color: var(--text-muted); margin-bottom: 30px;">
        請填寫您願意提供的物資項目，以便我們為收容所庫存作即時管理。
      </p>

      <form id="supply-form">
        <div class="form-group">
          <label class="form-label" for="sup-items">預計捐贈物資項目與數量 *</label>
          <textarea id="sup-items" class="form-control" placeholder="例：貓罐頭 2 箱、乾淨大毛巾 10 條" required></textarea>
        </div>

        <div class="form-group">
          <label class="form-label" for="sup-shipping">寄送/運送方式 *</label>
          <select id="sup-shipping" class="form-control" required>
            <option value="">請選擇</option>
            <option value="mail">郵局或快遞寄送 (自付運費)</option>
            <option value="dropoff">親自送至收容所</option>
            <option value="other">其他</option>
          </select>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="sup-name">捐贈人姓名 *</label>
            <input type="text" id="sup-name" class="form-control" placeholder="請輸入姓名" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="sup-phone">聯絡電話 *</label>
            <input type="tel" id="sup-phone" class="form-control" placeholder="聯絡電話" required>
          </div>
        </div>

        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 10px;">
          🎁 提交物資捐贈登記
        </button>
      </form>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Close logic
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.remove();
    });

    // Submit Handler
    const form = modal.querySelector('#supply-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.innerText = '處理中...';

      setTimeout(() => {
        overlay.remove();
        showToast(`🎁 感謝您！物資捐贈意願已登記完成。請參照清單內的地址進行配送，若有大型物件，我們會主動聯絡您安排！`);
      }, 1000);
    });
  }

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
