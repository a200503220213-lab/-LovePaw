// js/components/education.js

window.App = window.App || {};

window.App.renderEducationPage = function(params = {}) {
  const educationManual = window.App.data.educationManual;
  const scienceArticles = window.App.data.scienceArticles;

  // Check if we need to render a specific article detail
  if (params.articleId) {
    return renderArticleDetail(params.articleId);
  }

  const container = document.createElement('div');
  container.className = 'container';
  container.style.padding = '40px 15px';

  // Title
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.innerText = '衛教知能與動保法規';

  const subtitle = document.createElement('p');
  subtitle.className = 'section-subtitle';
  subtitle.innerText = '建立正確的寵物照護觀念，並深入探討當前社會關注的動保政策與用藥法規，一起用知識改變毛孩的未來。';

  container.appendChild(title);
  container.appendChild(subtitle);

  // -------------------------------------------------------------
  // 1. PET CARE MANUAL (FLIP CARDS WITH TABS)
  // -------------------------------------------------------------
  const manualHeader = document.createElement('h3');
  manualHeader.style.marginBottom = '20px';
  manualHeader.style.fontSize = '1.6rem';
  manualHeader.style.textAlign = 'center';
  manualHeader.innerHTML = '📘 寵物飼養照護電子手冊 (點擊卡片翻頁)';
  container.appendChild(manualHeader);

  // Tabs for Dog / Cat
  const tabContainer = document.createElement('div');
  tabContainer.className = 'book-tabs';

  const dogTab = document.createElement('button');
  dogTab.className = 'filter-tag active';
  dogTab.innerText = '狗狗照護指南 🐶';

  const catTab = document.createElement('button');
  catTab.className = 'filter-tag';
  catTab.innerText = '貓咪照護指南 🐱';

  tabContainer.appendChild(dogTab);
  tabContainer.appendChild(catTab);
  container.appendChild(tabContainer);

  // Manual Cards Grid
  const manualGrid = document.createElement('div');
  manualGrid.className = 'manual-grid';
  container.appendChild(manualGrid);

  let activeTab = 'dog';

  function renderManualCards() {
    manualGrid.innerHTML = '';
    const items = educationManual[activeTab];

    items.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'flip-card';
      
      // Let's create an SVG icon based on the index or title
      let iconSVG = `
        <svg viewBox="0 0 24 24">
          <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"></path>
          <path d="M12 7v5l3 3"></path>
        </svg>
      `; // default clock/history-like icon

      if (item.title.includes('飲食') || item.title.includes('水')) {
        iconSVG = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
          </svg>
        `; 
      } else if (item.title.includes('活動') || item.title.includes('室內') || item.title.includes('環境')) {
        iconSVG = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
        `; 
      } else if (item.title.includes('醫') || item.title.includes('梳毛')) {
        iconSVG = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
          </svg>
        `; 
      } else if (item.title.includes('訓練') || item.title.includes('防護') || item.title.includes('社交')) {
        iconSVG = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        `; 
      }

      card.innerHTML = `
        <div class="flip-card-inner">
          <div class="flip-card-front">
            ${iconSVG}
            <h3>${item.title}</h3>
            <span>查看詳情 ➔</span>
          </div>
          <div class="flip-card-back">
            <p>${item.content}</p>
          </div>
        </div>
      `;

      card.addEventListener('click', () => {
        card.classList.toggle('flipped');
      });

      manualGrid.appendChild(card);
    });
  }

  // Tab switching
  dogTab.addEventListener('click', () => {
    dogTab.classList.add('active');
    catTab.classList.remove('active');
    activeTab = 'dog';
    renderManualCards();
  });

  catTab.addEventListener('click', () => {
    catTab.classList.add('active');
    dogTab.classList.remove('active');
    activeTab = 'cat';
    renderManualCards();
  });

  // Render initial manual
  renderManualCards();

  // Divider
  const hr = document.createElement('hr');
  hr.style.border = 'none';
  hr.style.borderTop = '1px solid var(--border)';
  hr.style.margin = '60px 0';
  container.appendChild(hr);

  // -------------------------------------------------------------
  // 2. SCIENCE ARTICLES GRID
  // -------------------------------------------------------------
  const artHeader = document.createElement('h3');
  artHeader.style.marginBottom = '25px';
  artHeader.style.fontSize = '1.6rem';
  artHeader.style.textAlign = 'center';
  artHeader.innerHTML = '📰 動保科普與法規專欄';
  container.appendChild(artHeader);

  const articleGrid = document.createElement('div');
  articleGrid.className = 'article-grid';

  scienceArticles.forEach(art => {
    const card = document.createElement('div');
    card.className = 'article-card';
    card.innerHTML = `
      <div class="art-header"></div>
      <div class="art-info">
        <span class="art-category">${art.category}</span>
        <h4 class="art-title">${art.title}</h4>
        <p class="art-summary">${art.summary}</p>
        <div class="art-footer">
          <span style="color: var(--text-muted);">${art.date}</span>
          <span class="read-more-btn">閱讀全文 ➔</span>
        </div>
      </div>
    `;

    card.querySelector('.read-more-btn').addEventListener('click', () => {
      window.location.hash = `#laws?articleId=${art.id}`;
    });

    articleGrid.appendChild(card);
  });

  container.appendChild(articleGrid);

  // Sub-renderer for detail view
  function renderArticleDetail(articleId) {
    const detailContainer = document.createElement('div');
    detailContainer.className = 'container';
    detailContainer.style.padding = '40px 15px';

    const article = scienceArticles.find(a => a.id === articleId);

    if (!article) {
      detailContainer.innerHTML = `
        <div style="text-align: center; padding: 80px 0;">
          <h2>找不到該文章 🐾</h2>
          <a href="#laws" class="btn btn-primary" style="margin-top: 20px;">返回科普專欄</a>
        </div>
      `;
      return detailContainer;
    }

    const reader = document.createElement('div');
    reader.className = 'article-reader-container';
    reader.innerHTML = `
      <div class="reader-header">
        <div class="reader-back" id="article-back-btn">⬅ 返回法規科普列表</div>
        <span class="art-category" style="display: block; margin-top: 10px; font-weight: 800; color: var(--primary);">${article.category}</span>
        <h1 class="reader-title">${article.title}</h1>
        <div class="reader-meta">
          <span>發布日期：${article.date}</span> &nbsp;&nbsp;|&nbsp;&nbsp; <span>分類：${article.category}</span>
        </div>
      </div>
      <div class="reader-content">
        ${article.content}
      </div>
      <div style="margin-top: 40px; text-align: center; border-top: 1px solid var(--border); padding-top: 30px;">
        <button class="btn btn-outline" id="article-footer-back-btn">返回列表</button>
      </div>
    `;

    const goBack = () => {
      window.location.hash = '#laws';
    };

    reader.querySelector('#article-back-btn').addEventListener('click', goBack);
    reader.querySelector('#article-footer-back-btn').addEventListener('click', goBack);

    detailContainer.appendChild(reader);
    return detailContainer;
  }

  return container;
};
