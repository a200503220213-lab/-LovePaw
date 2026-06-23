// js/components/home.js

window.App = window.App || {};

window.App.renderHomePage = function() {
  const container = document.createElement('div');
  container.className = 'home-container';

  // 1. Hero Section
  const hero = document.createElement('section');
  hero.className = 'hero-section';
  hero.style.paddingTop = '60px';
  hero.innerHTML = `
    <div class="container hero-grid">
      <div class="hero-text">
        <h1>讓每一個流浪的生命<br>都能找到<span>溫暖的家</span> 🐾</h1>
        <p>台灣目前有超過十萬隻遊蕩犬貓面臨生存困境。我們致力於推動源頭絕育、宣導飼主責任、輔助公立收容認養，攜手建立人與動物和諧共處的友善社會。</p>
        <div class="hero-btns">
          <a href="#adoption" class="btn btn-primary">🐶 尋找認養夥伴</a>
          <a href="#match-game" class="btn btn-outline" id="hero-match-game-btn" style="border-color: var(--primary); color: var(--primary);">🔮 命定毛孩配對</a>
          <a href="#volunteer" class="btn btn-secondary">❤️ 支持我們的行動</a>
        </div>
      </div>
      <div class="hero-image">
        <img src="assets/hero.png" alt="可愛狗貓插圖">
      </div>
    </div>
  `;
  container.appendChild(hero);

  // Smooth scroll event listener for matching game
  setTimeout(() => {
    const heroMatchBtn = hero.querySelector('#hero-match-game-btn');
    if (heroMatchBtn) {
      heroMatchBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById('match-game');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    }
  }, 100);

  // 2. Statistics Section
  const stats = document.createElement('section');
  stats.className = 'stats-section';
  stats.innerHTML = `
    <div class="container">
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-number" data-target="15420">0</div>
          <div class="stat-label">年均收容與協尋犬貓</div>
          <div class="stat-desc">公立與民間合作收容及通報處理數量</div>
        </div>
        <div class="stat-card">
          <div class="stat-number" data-target="82">0</div>
          <div class="stat-label">絕育控制與回置比例 (%)</div>
          <div class="stat-desc">區域遊蕩犬貓 TNVR 執行覆蓋率</div>
        </div>
        <div class="stat-card">
          <div class="stat-number" data-target="6390">0</div>
          <div class="stat-label">成功找到家的毛孩</div>
          <div class="stat-desc">歷年來透過本平台與收容所成功媒合認養數</div>
        </div>
      </div>
    </div>
  `;
  container.appendChild(stats);

  // Trigger counters after elements are in DOM
  setTimeout(() => {
    const counterElements = stats.querySelectorAll('.stat-number');
    counterElements.forEach(el => {
      const target = parseInt(el.getAttribute('data-target'));
      const duration = 1200; // ms
      const startTime = performance.now();
      
      const updateCounter = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Easing function outQuad
        const easeProgress = progress * (2 - progress);
        const currentValue = Math.floor(easeProgress * target);
        
        if (target === 82) {
          el.innerText = `${currentValue}%`;
        } else {
          el.innerText = currentValue.toLocaleString();
        }

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      };
      
      requestAnimationFrame(updateCounter);
    });
  }, 200);

  // 3. Core Concept/Values
  const concept = document.createElement('section');
  concept.style.background = 'var(--bg)';
  concept.innerHTML = `
    <div class="container">
      <h2 class="section-title">我們的核心訴求</h2>
      <p class="section-subtitle">解決流浪動物問題不能只靠末端收容，我們必須透過科學化的管理與宣導，從源頭根本解決。</p>
      
      <div class="concept-grid">
        <div class="concept-card">
          <div class="concept-icon">
            <span style="font-size: 2rem;">🧬</span>
          </div>
          <h3>源頭減量 (TNVR)</h3>
          <p>透過「誘捕、絕育、疫苗、回置」，理性且人道地控制野外遊蕩動物的繁殖速度，減少人犬衝突與生態危害。</p>
        </div>
        <div class="concept-card">
          <div class="concept-icon">
            <span style="font-size: 2rem;">🏡</span>
          </div>
          <h3>落實飼主責任</h3>
          <p>推動強制寵物晶片登記、強制絕育、不棄養。教育飼主建立「終身陪伴」與「公共防護」觀念。</p>
        </div>
        <div class="concept-card">
          <div class="concept-icon">
            <span style="font-size: 2rem;">🩺</span>
          </div>
          <h3>改善醫療與法規</h3>
          <p>倡議解決人用藥物於動物使用的法律衝突，保障基層獸醫診療權益與用藥安全，守護動物福利。</p>
        </div>
      </div>
    </div>
  `;
  container.appendChild(concept);

  // 3.5. Match Game Section
  const matchGameSec = document.createElement('section');
  matchGameSec.className = 'match-game-section';
  matchGameSec.id = 'match-game';
  matchGameSec.innerHTML = `
    <div class="container" style="text-align: center;">
      <h2 class="section-title">🔮 尋找你的命定毛孩配對</h2>
      <p class="section-subtitle" style="margin-bottom: 40px;">簡單回答三個問題，我們將在收容所中幫您挑選那隻與您有緣的孩子！</p>
      
      <div class="match-game-card" style="text-align: left;">
        <!-- Question 1 -->
        <div class="game-question">
          <label class="game-question-label">1. 我的偏好毛孩</label>
          <div class="game-btn-group" id="q1-group">
            <button class="game-opt-btn active" data-val="cat">喵星人 🐱</button>
            <button class="game-opt-btn" data-val="dog">汪星人 🐶</button>
            <button class="game-opt-btn" data-val="other">其他 🐾</button>
          </div>
          <!-- Dynamic Text Input for "Other" -->
          <div id="other-text-container" style="display: none; margin-top: 15px;">
            <input type="text" id="other-species-name" class="form-control" placeholder="請輸入您偏好的其他動物 (例如: 兔子、鸚鵡)">
          </div>
        </div>
        
        <!-- Question 2 -->
        <div class="game-question">
          <label class="game-question-label">2. 希望牠是</label>
          <div class="game-btn-group" id="q2-group">
            <button class="game-opt-btn active" data-val="公">男孩子 ♂</button>
            <button class="game-opt-btn" data-val="母">女孩子 ♀</button>
            <button class="game-opt-btn" data-val="all">我都愛 ❤️</button>
          </div>
        </div>
        
        <!-- Question 3 -->
        <div class="game-question">
          <label class="game-question-label">3. 我喜歡</label>
          <div class="game-btn-group-2" id="q3-group">
            <button class="game-opt-btn active" data-val="active">活潑的孩子 ⚡</button>
            <button class="game-opt-btn" data-val="quiet">文靜的孩子 🌙</button>
          </div>
        </div>
        
        <div style="text-align: center;">
          <button id="start-matching-btn" class="game-submit-btn">開始命定配對</button>
        </div>
      </div>
    </div>
  `;

  // Toggle selection classes
  const q1Buttons = matchGameSec.querySelectorAll('#q1-group .game-opt-btn');
  const otherContainer = matchGameSec.querySelector('#other-text-container');
  const otherInput = matchGameSec.querySelector('#other-species-name');
  let selectedSpecies = 'cat';
  
  q1Buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      q1Buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSpecies = btn.getAttribute('data-val');
      if (selectedSpecies === 'other') {
        otherContainer.style.display = 'block';
        otherInput.focus();
      } else {
        otherContainer.style.display = 'none';
        otherInput.value = '';
      }
    });
  });

  const q2Buttons = matchGameSec.querySelectorAll('#q2-group .game-opt-btn');
  let selectedGender = '公';
  q2Buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      q2Buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedGender = btn.getAttribute('data-val');
    });
  });

  const q3Buttons = matchGameSec.querySelectorAll('#q3-group .game-opt-btn');
  let selectedPersonality = 'active';
  q3Buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      q3Buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedPersonality = btn.getAttribute('data-val');
    });
  });

  // Matching game handler
  const matchBtn = matchGameSec.querySelector('#start-matching-btn');
  matchBtn.addEventListener('click', () => {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    
    const modal = document.createElement('div');
    modal.className = 'modal-content';
    modal.style.maxWidth = '550px';
    modal.style.padding = '30px';
    
    modal.innerHTML = `
      <div class="matching-loader">
        <div class="spinner"></div>
        <p style="font-size: 1.1rem; font-weight: 700; color: var(--primary);">🔮 正在尋找您與毛孩的緣分線...</p>
      </div>
    `;
    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    setTimeout(() => {
      const adoptionAnimals = window.App.data.adoptionAnimals;
      
      // A. Filter by species
      let matchAnimals = adoptionAnimals;
      if (selectedSpecies === 'other') {
        const otherVal = otherInput.value.trim().toLowerCase();
        if (otherVal) {
          matchAnimals = adoptionAnimals.filter(a => 
            a.species === 'other' || 
            a.breed.toLowerCase().includes(otherVal) || 
            a.species.toLowerCase().includes(otherVal)
          );
        } else {
          matchAnimals = adoptionAnimals.filter(a => a.species === 'other');
        }
      } else {
        matchAnimals = adoptionAnimals.filter(a => a.species === selectedSpecies);
      }

      // B. Filter by gender
      if (selectedGender !== 'all') {
        matchAnimals = matchAnimals.filter(a => a.gender.startsWith(selectedGender));
      }

      // C. Filter by personality
      matchAnimals = matchAnimals.filter(a => {
        const desc = a.description || '';
        const isQuiet = desc.includes('安靜') || desc.includes('文靜') || desc.includes('害羞') || desc.includes('慢') || desc.includes('瘦') || desc.includes('乖') || (a.id.charCodeAt(a.id.length - 1) % 2 === 1);
        return selectedPersonality === 'active' ? !isQuiet : isQuiet;
      });

      let matchedAnimal = null;
      let isFallback = false;

      if (matchAnimals.length > 0) {
        const randIdx = Math.floor(Math.random() * matchAnimals.length);
        matchedAnimal = matchAnimals[randIdx];
      } else {
        isFallback = true;
        const randIdx = Math.floor(Math.random() * adoptionAnimals.length);
        matchedAnimal = adoptionAnimals[randIdx];
      }

      showMatchResult(modal, overlay, matchedAnimal, isFallback);
    }, 1200);
  });

  function showMatchResult(modal, overlay, animal, isFallback) {
    const titleText = isFallback 
      ? '暫時沒合適的孩子呢，你可能會喜歡......' 
      : '🎉 太好了！為您尋找到最合適的命定夥伴！';
      
    modal.innerHTML = `
      <button class="modal-close" aria-label="Close modal">✕</button>
      <div class="match-result-container">
        <h3 class="match-result-title" style="font-size: 1.3rem; margin-bottom: 20px; line-height: 1.4;">${titleText}</h3>
        
        <div class="match-result-card">
          <div class="match-result-img-wrapper">
            <img src="${animal.image}" alt="${animal.name}">
          </div>
          <div class="match-result-details">
            <span class="animal-breed" style="color: var(--primary); font-weight: 700; font-size: 0.85rem; text-transform: uppercase;">${animal.breed}</span>
            <h2 style="font-size: 1.8rem; margin: 5px 0;">${animal.name}</h2>
            <div class="match-result-meta">
              <span>📍 ${animal.location}</span>
              <span>📅 ${animal.age}</span>
              <span>📏 ${animal.size}</span>
            </div>
            <p class="match-result-desc">${animal.description.substring(0, 90)}${animal.description.length > 90 ? '...' : ''}</p>
          </div>
        </div>
        
        <div style="display: flex; gap: 15px; justify-content: center;">
          <button class="btn btn-primary" id="go-detail-btn" style="flex: 1;">🐾 查看牠的詳細資料</button>
          <button class="btn btn-outline" id="play-again-btn" style="flex: 1;">🔄 再配對一次</button>
        </div>
      </div>
    `;

    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.remove();
    });

    const detailBtn = modal.querySelector('#go-detail-btn');
    detailBtn.addEventListener('click', () => {
      overlay.remove();
      window.App.autoOpenAnimalId = animal.id;
      window.location.hash = '#adoption';
    });

    const playAgainBtn = modal.querySelector('#play-again-btn');
    playAgainBtn.addEventListener('click', () => {
      overlay.remove();
    });
  }

  container.appendChild(matchGameSec);

  // 4. Quick Navigation Blocks (CTA to columns)
  const navBlocks = document.createElement('section');
  navBlocks.style.background = 'var(--surface)';
  navBlocks.innerHTML = `
    <div class="container" style="text-align: center;">
      <h2 class="section-title">想為牠們做點什麼嗎？</h2>
      <p class="section-subtitle" style="margin-bottom: 40px;">每一個簡單的動作，都是翻轉毛孩命運的關鍵。立即加入我們的行動！</p>
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 30px; text-align: left; max-width: 900px; margin: 0 auto;">
        <div style="background: var(--bg); padding: 35px; border-radius: var(--radius-md); border: 1px solid var(--border);">
          <h3 style="margin-bottom: 12px; color: var(--primary);">🐾 我想帶一隻毛孩回家</h3>
          <p style="color: var(--text-muted); margin-bottom: 20px; font-size: 0.95rem;">我們有許多可愛、乖巧的狗狗與貓咪正在等待牠們的終身伴侶。所有動物均已完成基本驅蟲與疫苗接種。</p>
          <a href="#adoption" class="btn btn-primary" style="font-size: 0.9rem; padding: 10px 20px;">前往待領養清單</a>
        </div>
        <div style="background: var(--bg); padding: 35px; border-radius: var(--radius-md); border: 1px solid var(--border);">
          <h3 style="margin-bottom: 12px; color: var(--secondary);">📢 我想通報受困或流浪動物</h3>
          <p style="color: var(--text-muted); margin-bottom: 20px; font-size: 0.95rem;">如果您發現走失寵物、受傷浪浪，請立即使用我們的線上通報系統。我們會將資訊同步發送給周邊動保團隊與志工。</p>
          <a href="#shelter" class="btn btn-secondary" style="font-size: 0.9rem; padding: 10px 20px;">前往通報專區</a>
        </div>
      </div>
    </div>
  `;
  container.appendChild(navBlocks);

  return container;
};
