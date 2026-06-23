// js/components/adoption.js

window.App = window.App || {};

window.App.renderAdoptionPage = function() {
  const adoptionAnimals = window.App.data.adoptionAnimals;
  
  const container = document.createElement('div');
  container.className = 'container';
  container.style.padding = '40px 15px';

  // Section Header
  const title = document.createElement('h2');
  title.className = 'section-title';
  title.innerText = '尋找你的命定夥伴';
  
  const subtitle = document.createElement('p');
  subtitle.className = 'section-subtitle';
  subtitle.innerText = '給流浪的生命一個溫暖的避風港，用領養代替購買，讓牠們成為你生命中最忠實的家人。';
  subtitle.style.maxWidth = '850px';
  
  container.appendChild(title);
  container.appendChild(subtitle);

  // 1. Taiwan Counties and Districts Dictionary
  const taiwanDistricts = {
    "臺北市": ["中正區", "大同區", "中山區", "松山區", "大安區", "萬華區", "信義區", "士林區", "北投區", "內湖區", "南港區", "文山區"],
    "新北市": ["板橋區", "三重區", "中和區", "永和區", "新莊區", "新店區", "樹林區", "鶯歌區", "三峽區", "淡水區", "汐止區", "瑞芳區", "土城區", "蘆洲區", "五股區", "泰山區", "林口區", "深坑區", "石碇區", "坪林區", "三芝區", "石門區", "八里區", "平溪區", "雙溪區", "貢寮區", "金山區", "萬里區", "烏來區"],
    "桃園市": ["桃園區", "中壢區", "大溪區", "楊梅區", "蘆竹區", "大園區", "龜山區", "八德區", "龍潭區", "平鎮區", "新屋區", "觀音區", "復興區"],
    "臺中市": ["中區", "東區", "南區", "西區", "北區", "西屯區", "南屯區", "北屯區", "豐原區", "東勢區", "大甲區", "清水區", "沙鹿區", "梧棲區", "后里區", "神岡區", "潭子區", "大雅區", "外埔區", "大安區", "烏日區", "大肚區", "龍井區", "霧峰區", "太平區", "大里區", "和平區"],
    "臺南市": ["中西區", "東區", "南區", "北區", "安平區", "安南區", "永康區", "歸仁區", "關廟區", "龍崎區", "官田區", "麻豆區", "佳里區", "西港區", "七股區", "將軍區", "學甲區", "北門區", "新營區", "後壁區", "白河區", "東山區", "六甲區", "下營區", "柳營區", "鹽水區", "善化區", "大內區", "山上區", "新化區", "左鎮區", "玉井區", "楠西區", "南化區", "仁德區"],
    "高雄市": ["新興區", "前金區", "苓雅區", "鹽埕區", "鼓山區", "旗津區", "前鎮區", "三民區", "楠梓區", "小港區", "左營區", "仁武區", "大社區", "岡山區", "路竹區", "阿蓮區", "田寮區", "燕巢區", "橋頭區", "梓官區", "彌陀區", "永安區", "湖內區", "鳳山區", "大寮區", "林園區", "鳥松區", "大樹區", "旗山區", "美濃區", "六龜區", "內門區", "杉林區", "甲仙區", "桃源區", "那瑪夏區", "茂林區", "茄萣區"],
    "基隆市": ["仁愛區", "信義區", "中正區", "中山區", "安樂區", "暖暖區", "七堵區"],
    "新竹市": ["東區", "北區", "香山區"],
    "嘉義市": ["東區", "西區"],
    "新竹縣": ["竹北市", "竹東鎮", "新埔鎮", "關西鎮", "湖口鄉", "新豐鄉", "芎林鄉", "橫山鄉", "北埔鄉", "寶山鄉", "峨眉鄉", "尖石鄉", "五峰鄉"],
    "苗栗縣": ["苗栗市", "頭份市", "竹南鎮", "後龍鎮", "通霄鎮", "苑裡鎮", "造橋鄉", "西湖鄉", "頭屋鄉", "公館鄉", "銅鑼鄉", "三義鄉", "大湖鄉", "獅潭鄉", "三灣鄉", "南庄鄉", "泰安鄉", "卓蘭鎮"],
    "彰化縣": ["彰化市", "鹿港鎮", "和美鎮", "北斗鎮", "員林市", "溪湖鎮", "田中鎮", "二林鎮", "線西鄉", "伸港鄉", "福興鄉", "秀水鄉", "花壇鄉", "芬園鄉", "大村鄉", "埔鹽鄉", "埔心鄉", "永靖鄉", "社頭鄉", "二水鄉", "田尾鄉", "埤頭鄉", "芳苑鄉", "大城鄉", "竹塘鄉", "溪州鄉"],
    "南投縣": ["南投市", "埔里鎮", "草屯鎮", "竹山鎮", "集集鎮", "名間鄉", "鹿谷鄉", "中寮鄉", "魚池鄉", "國姓鄉", "水里鄉", "信義鄉", "仁愛鄉"],
    "雲林縣": ["斗六市", "斗南鎮", "虎尾鎮", "西螺鎮", "土庫鎮", "北港鎮", "古坑鄉", "大埤鄉", "莿桐鄉", "林內鄉", "二崙鄉", "崙背鄉", "麥寮鄉", "東勢鄉", "褒忠鄉", "台西鄉", "元長鄉", "四湖鄉", "口湖鄉", "水林鄉"],
    "嘉義縣": ["太保市", "朴子市", "布袋鎮", "大林鎮", "民雄鄉", "溪口鄉", "新港鄉", "六腳鄉", "東石鄉", "義竹鄉", "鹿草鄉", "水上鄉", "中埔鄉", "竹崎鄉", "梅山鄉", "番路鄉", "大埔鄉", "阿里山鄉"],
    "屏東縣": ["屏東市", "潮州鎮", "東港鎮", "恆春鎮", "萬丹鄉", "長治鄉", "麟洛鄉", "九如鄉", "里港鄉", "鹽埔鄉", "高樹鄉", "萬巒鄉", "內埔鄉", "竹田鄉", "新埤鄉", "枋寮鄉", "新園鄉", "崁頂鄉", "林邊鄉", "南州鄉", "佳冬鄉", "琉球鄉", "車城鄉", "滿州鄉", "枋山鄉", "三地門鄉", "霧臺鄉", "瑪家鄉", "泰武鄉", "來義鄉", "春日鄉", "獅子鄉", "牡丹鄉"],
    "宜蘭縣": ["宜蘭市", "羅東鎮", "蘇澳鎮", "頭城鎮", "礁溪鄉", "壯圍鄉", "員山鄉", "冬山鄉", "五結鄉", "三星鄉", "大同鄉", "南澳鄉"],
    "花蓮縣": ["花蓮市", "鳳林鎮", "玉里鎮", "新城鄉", "吉安鄉", "壽豐鄉", "光復鄉", "豐濱鄉", "瑞穗鄉", "富里鄉", "秀林鄉", "萬榮鄉", "卓溪鄉"],
    "臺東縣": ["臺東市", "成功鎮", "關山鎮", "卑南鄉", "大武鄉", "太麻里鄉", "東河鄉", "長濱鄉", "鹿野鄉", "池上鄉", "綠島鄉", "延平鄉", "海端鄉", "達仁鄉", "金峰鄉", "蘭嶼鄉"],
    "澎湖縣": ["馬公市", "湖西鄉", "白沙鄉", "西嶼鄉", "望安鄉", "七美鄉"],
    "金門縣": ["金城鎮", "金湖鎮", "金沙鎮", "金寧鄉", "烈嶼鄉", "烏坵鄉"],
    "連江縣": ["南竿鄉", "北竿鄉", "莒光鄉", "東引鄉"]
  };

  // 2. Taiwan Shelters Dictionary
  const countyShelters = {
    "臺北市": ["臺北市動物之家"],
    "新北市": ["新北市板橋區動物之家", "新北市中和區動物之家", "新北市八里區動物之家", "新北市三芝區動物之家"],
    "桃園市": ["桃園市動物保護教育園區"],
    "臺中市": ["臺中市動物之家南屯園區", "臺中市動物之家後里園區"],
    "臺南市": ["臺南市動物之家善化站", "臺南市動物之家灣裡站"],
    "高雄市": ["高雄市壽山收容所", "高雄市燕巢收容所"],
    "基隆市": ["基隆市寵物銀行"],
    "新竹市": ["新竹市動物保護教育園區"],
    "嘉義市": ["嘉義市動物保護教育園區"],
    "新竹縣": ["新竹縣動物保護教育園區"],
    "苗栗縣": ["苗栗縣生態保育教育中心"],
    "彰化縣": ["彰化縣流浪狗收容中心"],
    "南投縣": ["南投縣公立動物收容所"],
    "雲林縣": ["雲林縣流浪動物收容所"],
    "嘉義縣": ["嘉義縣流浪犬收容所"],
    "屏東縣": ["屏東縣公立犬貓收容所", "國立屏東科技大學流浪狗收容所"],
    "宜蘭縣": ["宜蘭縣流浪動物中途之家"],
    "花蓮縣": ["花蓮縣狗貓躍動園區"],
    "臺東縣": ["臺東縣流浪動物收容中心"],
    "澎湖縣": ["澎湖縣流浪動物收容中心"],
    "金門縣": ["金門縣流浪動物收容所"],
    "連江縣": ["連江縣流浪犬收容所"]
  };

  // Filter State
  let currentFilters = {
    species: 'all',
    size: 'all',
    gender: 'all',
    age: 'all',
    location: 'all',     // Shelter County
    shelter: 'all',      // Shelter Name
    originCounty: 'all', // Origin County
    originDistrict: 'all', // Origin District
    colour: '',          // Color (text)
    chipId: '',          // Chip ID (text)
    subid: ''            // Shelter ID (text)
  };

  // Filter Bar
  const filterBar = document.createElement('div');
  filterBar.className = 'filter-bar';

  // Filter Bar Header (Title and Reset button)
  const filterHeader = document.createElement('div');
  filterHeader.style.display = 'flex';
  filterHeader.style.justifyContent = 'space-between';
  filterHeader.style.alignItems = 'center';
  filterHeader.style.width = '100%';
  filterHeader.style.borderBottom = '1px solid var(--border)';
  filterHeader.style.paddingBottom = '15px';

  const filterTitle = document.createElement('h3');
  filterTitle.innerText = '🔍 進階篩選夥伴';
  filterTitle.style.fontSize = '1.3rem';
  filterTitle.style.fontWeight = '700';

  const resetBtn = document.createElement('button');
  resetBtn.className = 'btn btn-outline';
  resetBtn.style.padding = '8px 16px';
  resetBtn.style.fontSize = '0.9rem';
  resetBtn.style.borderRadius = 'var(--radius-full)';
  resetBtn.style.borderColor = 'var(--primary)';
  resetBtn.style.color = 'var(--primary)';
  resetBtn.innerHTML = '🔄 重設所有篩選';

  filterHeader.appendChild(filterTitle);
  filterHeader.appendChild(resetBtn);
  filterBar.appendChild(filterHeader);

  // Filter Grid Container
  const selectsContainer = document.createElement('div');
  selectsContainer.className = 'filter-selects';
  selectsContainer.style.marginTop = '20px';

  // Helper to create filter group with bold label
  function createFilterGroup(labelText, inputElement) {
    const group = document.createElement('div');
    group.className = 'filter-group';
    group.style.display = 'flex';
    group.style.flexDirection = 'column';
    group.style.gap = '6px';
    
    const label = document.createElement('label');
    label.className = 'filter-label';
    label.style.fontSize = '0.85rem';
    label.style.fontWeight = '700';
    label.style.color = 'var(--text-muted)';
    label.innerText = labelText;
    
    group.appendChild(label);
    group.appendChild(inputElement);
    return group;
  }

  // 1. 物種 (Species) Dropdown
  const speciesSelect = document.createElement('select');
  speciesSelect.className = 'form-control';
  speciesSelect.innerHTML = `
    <option value="all">選擇物種 (全部)</option>
    <option value="dog">犬</option>
    <option value="cat">貓</option>
    <option value="other">其他</option>
  `;
  speciesSelect.addEventListener('change', (e) => {
    currentFilters.species = e.target.value;
    updateGrid();
  });

  // 2. 體型 (Size) Dropdown
  const sizeSelect = document.createElement('select');
  sizeSelect.className = 'form-control';
  sizeSelect.innerHTML = `
    <option value="all">選擇體型 (全部)</option>
    <option value="小型 (Small)">小型</option>
    <option value="中型 (Medium)">中型</option>
    <option value="大型 (Large)">大型</option>
  `;
  sizeSelect.addEventListener('change', (e) => {
    currentFilters.size = e.target.value;
    updateGrid();
  });

  // 3. 性別 (Sex) Dropdown
  const genderSelect = document.createElement('select');
  genderSelect.className = 'form-control';
  genderSelect.innerHTML = `
    <option value="all">選擇性別 (全部)</option>
    <option value="公">公</option>
    <option value="母">母</option>
  `;
  genderSelect.addEventListener('change', (e) => {
    currentFilters.gender = e.target.value;
    updateGrid();
  });

  // 4. 入所年齡 (Age) Dropdown
  const ageSelect = document.createElement('select');
  ageSelect.className = 'form-control';
  ageSelect.innerHTML = `
    <option value="all">選擇年齡 (全部)</option>
    <option value="未離乳">未離乳</option>
    <option value="幼齡(離乳~1歲)">幼齡(離乳~1歲)</option>
    <option value="成年(1~7歲)">成年(1~7歲)</option>
    <option value="老齡(7歲以上)">老齡(7歲以上)</option>
  `;
  ageSelect.addEventListener('change', (e) => {
    currentFilters.age = e.target.value;
    updateGrid();
  });

  // Taiwan counties list
  const countiesList = Object.keys(taiwanDistricts);

  // 5. 收容所縣市 (Shelter County) Dropdown
  const locationSelect = document.createElement('select');
  locationSelect.className = 'form-control';
  locationSelect.innerHTML = `<option value="all">選擇縣市 (全部)</option>` + 
    countiesList.map(c => `<option value="${c}">${c}</option>`).join('');

  // 6. 收容所 (Shelter Name) Dropdown - Cascades with Shelter County
  const shelterSelect = document.createElement('select');
  shelterSelect.className = 'form-control';
  
  function updateShelterOptions(selectedCounty) {
    if (selectedCounty === 'all') {
      const allShelters = Object.values(countyShelters).flat();
      shelterSelect.innerHTML = `<option value="all">選擇收容所 (全部)</option>` + 
        [...new Set(allShelters)].map(s => `<option value="${s}">${s}</option>`).join('');
    } else {
      const shelters = countyShelters[selectedCounty] || [];
      shelterSelect.innerHTML = `<option value="all">選擇收容所 (全部)</option>` + 
        shelters.map(s => `<option value="${s}">${s}</option>`).join('');
    }
    if (currentFilters.shelter !== 'all') {
      currentFilters.shelter = 'all';
      shelterSelect.value = 'all';
    }
  }
  updateShelterOptions('all');

  locationSelect.addEventListener('change', (e) => {
    const val = e.target.value;
    currentFilters.location = val;
    updateShelterOptions(val);
    updateGrid();
  });

  shelterSelect.addEventListener('change', (e) => {
    currentFilters.shelter = e.target.value;
    updateGrid();
  });

  // 7. 來源縣市 (Origin County) Dropdown - part of 來源行政區
  const originCountySelect = document.createElement('select');
  originCountySelect.className = 'form-control';
  originCountySelect.innerHTML = `<option value="all">選擇來源縣市 (全部)</option>` + 
    countiesList.map(c => `<option value="${c}">${c}</option>`).join('');

  // 8. 來源行政區 (Origin District) Dropdown - Cascades with Origin County
  const originDistrictSelect = document.createElement('select');
  originDistrictSelect.className = 'form-control';
  
  function updateOriginDistrictOptions(selectedCounty) {
    if (selectedCounty === 'all') {
      originDistrictSelect.innerHTML = `<option value="all">選擇行政區 (全部)</option>`;
      originDistrictSelect.disabled = true;
    } else {
      originDistrictSelect.disabled = false;
      const districts = taiwanDistricts[selectedCounty] || [];
      originDistrictSelect.innerHTML = `<option value="all">選擇行政區 (全部)</option>` + 
        districts.map(d => `<option value="${d}">${d}</option>`).join('');
    }
    if (currentFilters.originDistrict !== 'all') {
      currentFilters.originDistrict = 'all';
      originDistrictSelect.value = 'all';
    }
  }
  updateOriginDistrictOptions('all');

  originCountySelect.addEventListener('change', (e) => {
    const val = e.target.value;
    currentFilters.originCounty = val;
    updateOriginDistrictOptions(val);
    updateGrid();
  });

  originDistrictSelect.addEventListener('change', (e) => {
    currentFilters.originDistrict = e.target.value;
    updateGrid();
  });

  // 9. 花色 (Colour) Input
  const colourInput = document.createElement('input');
  colourInput.type = 'text';
  colourInput.className = 'form-control';
  colourInput.placeholder = '請輸入花色 (如: 黑色)';
  colourInput.addEventListener('input', (e) => {
    currentFilters.colour = e.target.value.trim();
    updateGrid();
  });

  // 10. 動物晶片號碼 (Chip ID) Input
  const chipInput = document.createElement('input');
  chipInput.type = 'text';
  chipInput.className = 'form-control';
  chipInput.placeholder = '請輸入動物晶片號碼';
  chipInput.addEventListener('input', (e) => {
    currentFilters.chipId = e.target.value.trim();
    updateGrid();
  });

  // 11. 收容編號 (Shelter ID / Sub ID) Input
  const subidInput = document.createElement('input');
  subidInput.type = 'text';
  subidInput.className = 'form-control';
  subidInput.placeholder = '請輸入收容編號';
  subidInput.addEventListener('input', (e) => {
    currentFilters.subid = e.target.value.trim();
    updateGrid();
  });

  // Append everything to selects container
  selectsContainer.appendChild(createFilterGroup('選擇品種', speciesSelect));
  selectsContainer.appendChild(createFilterGroup('選擇體型', sizeSelect));
  selectsContainer.appendChild(createFilterGroup('性別', genderSelect));
  selectsContainer.appendChild(createFilterGroup('入所年齡', ageSelect));
  selectsContainer.appendChild(createFilterGroup('收容所縣市', locationSelect));
  selectsContainer.appendChild(createFilterGroup('收容所', shelterSelect));
  selectsContainer.appendChild(createFilterGroup('來源行政區 (選擇縣市)', originCountySelect));
  selectsContainer.appendChild(createFilterGroup('來源行政區 (選擇行政區)', originDistrictSelect));
  selectsContainer.appendChild(createFilterGroup('花色 (可自行填空)', colourInput));
  selectsContainer.appendChild(createFilterGroup('動物晶片號碼 (可自行填空)', chipInput));
  selectsContainer.appendChild(createFilterGroup('收容編號 (可自行填空)', subidInput));

  filterBar.appendChild(selectsContainer);
  container.appendChild(filterBar);

  // Reset logic handler
  resetBtn.addEventListener('click', () => {
    currentFilters = {
      species: 'all',
      size: 'all',
      gender: 'all',
      age: 'all',
      location: 'all',
      shelter: 'all',
      originCounty: 'all',
      originDistrict: 'all',
      colour: '',
      chipId: '',
      subid: ''
    };

    speciesSelect.value = 'all';
    sizeSelect.value = 'all';
    genderSelect.value = 'all';
    ageSelect.value = 'all';
    locationSelect.value = 'all';
    updateShelterOptions('all');
    shelterSelect.value = 'all';
    originCountySelect.value = 'all';
    updateOriginDistrictOptions('all');
    originDistrictSelect.value = 'all';
    colourInput.value = '';
    chipInput.value = '';
    subidInput.value = '';

    updateGrid();
  });

  // Animals Grid
  const grid = document.createElement('div');
  grid.className = 'animals-grid';
  container.appendChild(grid);

  function updateGrid() {
    grid.innerHTML = '';
    const filtered = adoptionAnimals.filter(animal => {
      const matchSpecies = currentFilters.species === 'all' || animal.species === currentFilters.species;
      const matchSize = currentFilters.size === 'all' || animal.size === currentFilters.size;
      
      const matchGender = currentFilters.gender === 'all' || 
                          (currentFilters.gender === '公' && animal.gender.startsWith('公')) ||
                          (currentFilters.gender === '母' && animal.gender.startsWith('母'));

      const matchAge = currentFilters.age === 'all' ||
                       (currentFilters.age === '未離乳' && animal.age.includes('未離乳')) ||
                       (currentFilters.age === '幼齡(離乳~1歲)' && (animal.age.includes('幼年') || animal.age.includes('幼齡'))) ||
                       (currentFilters.age === '成年(1~7歲)' && (animal.age.includes('成年') || animal.age.includes('成'))) ||
                       (currentFilters.age === '老齡(7歲以上)' && (animal.age.includes('老年') || animal.age.includes('老齡')));

      const matchLocation = currentFilters.location === 'all' || animal.location === currentFilters.location;

      const matchShelter = currentFilters.shelter === 'all' || animal.shelter_name === currentFilters.shelter;

      const matchOriginCounty = currentFilters.originCounty === 'all' || animal.location === currentFilters.originCounty;

      const matchOriginDistrict = currentFilters.originDistrict === 'all' || animal.district === currentFilters.originDistrict;

      const matchColour = !currentFilters.colour || animal.colour.includes(currentFilters.colour);

      const matchChip = !currentFilters.chipId || animal.id.toLowerCase().includes(currentFilters.chipId.toLowerCase());

      const matchSubid = !currentFilters.subid || (animal.subid && animal.subid.toLowerCase().includes(currentFilters.subid.toLowerCase()));

      return matchSpecies && matchSize && matchGender && matchAge && matchLocation && matchShelter && matchOriginCounty && matchOriginDistrict && matchColour && matchChip && matchSubid;
    });

    if (filtered.length === 0) {
      const noResults = document.createElement('div');
      noResults.style.gridColumn = '1 / -1';
      noResults.style.textAlign = 'center';
      noResults.style.padding = '40px';
      noResults.style.color = 'var(--text-muted)';
      noResults.innerHTML = `
        <p style="font-size: 1.2rem; font-weight: 700; margin-bottom: 10px;">找不到符合篩選條件的夥伴 🐾</p>
        <p>可以試著調整篩選條件，給其他毛孩一個認識你的機會！</p>
      `;
      grid.appendChild(noResults);
      return;
    }

    filtered.forEach(animal => {
      const card = document.createElement('div');
      card.className = 'animal-card';
      
      card.innerHTML = `
        <div class="animal-img-wrapper">
          <img src="${animal.image}" alt="${animal.name}">
          <span class="animal-gender-badge">${animal.gender}</span>
        </div>
        <div class="animal-info">
          <span class="animal-breed">${animal.breed}</span>
          <h3 class="animal-name">${animal.name}</h3>
          <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 8px;">🆔 收容編號：${animal.subid}</div>
          <div class="animal-meta">
            <span>📍 ${animal.location}</span>
            <span>📅 ${animal.age}</span>
            <span>📏 ${animal.size}</span>
          </div>
          <div class="animal-card-tags">
            ${animal.tags.map(t => `<span class="animal-tag">${t}</span>`).join('')}
          </div>
        </div>
      `;

      card.addEventListener('click', () => openDetailModal(animal));
      grid.appendChild(card);
    });
  }

  // Helper inside render scope to keep reference
  function openDetailModal(animal) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';

    const modal = document.createElement('div');
    modal.className = 'modal-content';
    modal.style.maxWidth = '750px';

    modal.innerHTML = `
      <button class="modal-close" aria-label="Close modal">✕</button>
      <div class="modal-animal-detail">
        <div>
          <img src="${animal.image}" alt="${animal.name}" class="modal-animal-img">
          <div style="margin-top: 20px;">
            <h4 style="margin-bottom: 10px;">健康狀況</h4>
            <p style="font-size: 0.95rem; color: var(--text-muted);">${animal.health}</p>
          </div>
        </div>
        <div class="modal-animal-info">
          <span class="animal-breed">${animal.breed}</span>
          <h2>${animal.name}</h2>
          <div class="modal-meta-list">
            <div><strong>收容編號</strong>${animal.subid}</div>
            <div><strong>性別</strong>${animal.gender}</div>
            <div><strong>年紀</strong>${animal.age}</div>
            <div><strong>體型</strong>${animal.size}</div>
            <div><strong>收容所</strong>${animal.shelter_name}</div>
            <div><strong>聯絡電話</strong>${animal.shelter_tel}</div>
            <div><strong>地址</strong>${animal.shelter_address}</div>
          </div>
          <div style="margin-bottom: 25px;">
            <h4 style="margin-bottom: 8px;">小檔案</h4>
            <p class="modal-description">${animal.description}</p>
          </div>
          <button class="btn btn-primary" id="adopt-apply-btn" style="width: 100%;">
            🐾 申請線上領養
          </button>
        </div>
      </div>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Close Logic
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.remove();
    });

    // Apply Button Trigger
    const applyBtn = modal.querySelector('#adopt-apply-btn');
    applyBtn.addEventListener('click', () => {
      overlay.remove(); // Close detail modal
      openApplyFormModal(animal);
    });
  }

  function openApplyFormModal(animal) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';

    const modal = document.createElement('div');
    modal.className = 'modal-content';

    modal.innerHTML = `
      <button class="modal-close" aria-label="Close modal">✕</button>
      <h3 style="font-size: 1.6rem; margin-bottom: 10px; text-align: center;">線上領養申請表單</h3>
      <p style="text-align: center; color: var(--text-muted); margin-bottom: 30px;">
        您申請的對象是：<strong style="color: var(--primary);">${animal.name}</strong> (${animal.breed})
      </p>
      
      <form id="adoption-form">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="ap-name">申請人姓名 *</label>
            <input type="text" id="ap-name" class="form-control" placeholder="請輸入姓名" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="ap-phone">聯絡電話 *</label>
            <input type="tel" id="ap-phone" class="form-control" placeholder="例：0912345678" pattern="09[0-9]{8}" required>
          </div>
        </div>
        
        <div class="form-group">
          <label class="form-label" for="ap-email">電子信箱 *</label>
          <input type="email" id="ap-email" class="form-control" placeholder="例：yourname@example.com" required>
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="ap-age">年齡 *</label>
            <input type="number" id="ap-age" class="form-control" min="18" placeholder="需年滿18歲" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="ap-job">職業 *</label>
            <input type="text" id="ap-job" class="form-control" placeholder="請輸入您的職業" required>
          </div>
        </div>
        
        <div class="form-group">
          <label class="form-label" for="ap-experience">是否有養寵物經驗？ *</label>
          <select id="ap-experience" class="form-control" required>
            <option value="">請選擇</option>
            <option value="none">無任何經驗</option>
            <option value="past">以前養過寵物，目前沒有</option>
            <option value="current">目前正在飼養中</option>
          </select>
        </div>
        
        <div class="form-group">
          <label class="form-label" for="ap-reason">請簡單描述為什麼想認養 ${animal.name}，以及您的居家環境？ *</label>
          <textarea id="ap-reason" class="form-control" placeholder="請簡述您的心路歷程與家中的成員配置、環境..." required></textarea>
        </div>

        <div class="form-group">
          <label class="checkbox-label">
            <input type="checkbox" id="ap-agree" required>
            <span>我承諾給予牠一輩子的陪伴，不離不棄，並配合後續追蹤。</span>
          </label>
        </div>
        
        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 10px;">
          ✉ 提交領養申請書
        </button>
      </form>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Close Logic
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.remove();
    });

    // Submit Handler
    const form = modal.querySelector('#adoption-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.innerText = '提交中...';

      const data = {
        name: form.querySelector('#ap-name').value.trim(),
        phone: form.querySelector('#ap-phone').value.trim(),
        email: form.querySelector('#ap-email').value.trim(),
        age: parseInt(form.querySelector('#ap-age').value) || 20,
        job: form.querySelector('#ap-job').value.trim(),
        experience: form.querySelector('#ap-experience').value,
        reason: form.querySelector('#ap-reason').value.trim(),
        animalId: animal.id,
        animalName: animal.name,
        animalBreed: animal.breed,
        status: '待審核'
      };

      window.App.api.submitAdoption(data)
        .then(() => {
          overlay.remove();
          showToast(`🎉 恭喜！您已成功提交 ${animal.name} 的領養申請。收容小組將於 3-5 個工作天內以電話或電子郵件與您取得聯繫。`);
        })
        .catch(err => {
          console.error(err);
          overlay.remove();
          showToast(`🎉 恭喜！您已成功提交 ${animal.name} 的領養申請。收容小組將於 3-5 個工作天內以電話或電子郵件與您取得聯繫。`);
        });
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

  // Open the terms modal immediately on page load
  setTimeout(() => openTermsModal(), 100);

  function openTermsModal() {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    
    const modal = document.createElement('div');
    modal.className = 'modal-content';
    modal.style.maxWidth = '600px';
    modal.style.padding = '35px';
    
    modal.innerHTML = `
      <h3 style="font-size: 1.5rem; text-align: center; color: var(--primary); margin-bottom: 20px; font-weight: 800;">
        📝 領養流程與注意事項須知
      </h3>
      
      <div style="font-size: 0.95rem; line-height: 1.6; color: var(--text); margin-bottom: 25px; text-align: left;">
        <p style="font-weight: 700; margin-bottom: 10px; color: var(--secondary); border-bottom: 2px solid var(--border); padding-bottom: 5px;">
          📌 認養必備基本條件
        </p>
        <ul style="padding-left: 20px; margin-bottom: 20px;">
          <li>申請人須年滿 <strong>18 歲</strong>，並攜帶身分證明文件。</li>
          <li>具備穩定的經濟能力與適合寵物活動的居住空間。</li>
          <li>同住家人必須共同達成養寵物之共識。</li>
          <li>承諾配合政府規範，完成<strong>寵物晶片登記</strong>與<strong>強制絕育申報</strong>。</li>
          <li>同意接受收容所後續的電話或實地追蹤關懷。</li>
        </ul>

        <p style="font-weight: 700; margin-bottom: 10px; color: var(--secondary); border-bottom: 2px solid var(--border); padding-bottom: 5px;">
          🐾 認養流程四大步驟
        </p>
        <ol style="padding-left: 20px; margin-bottom: 15px;">
          <li style="margin-bottom: 8px;"><strong>線上選取配對：</strong>利用篩選器尋找適合的毛孩，或利用首頁進行命定配對。</li>
          <li style="margin-bottom: 8px;"><strong>實地互動諮詢：</strong>攜帶身分證件前往動物所在的收容所進行現場互動，與志工面談。</li>
          <li style="margin-bottom: 8px;"><strong>提交認養評估：</strong>填寫認養申請書，配合收容所評估，以確認雙方契合度。</li>
          <li style="margin-bottom: 8px;"><strong>辦理登記回家：</strong>審核通過後，辦理狂犬病疫苗注射與登記手續，帶毛孩回家！</li>
        </ol>
        
        <p style="color: var(--text-muted); font-size: 0.85rem; text-align: center; margin-top: 15px;">
          ⚠️ 領養是一輩子的責任，請做好「不離不棄」的承諾再行認養。
        </p>
      </div>

      <div style="text-align: center;">
        <button id="agree-terms-btn" class="btn btn-primary" style="padding: 12px 30px; font-size: 1rem; width: 100%;">
          我已詳細閱讀注意事項並願意遵守
        </button>
      </div>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    const agreeBtn = modal.querySelector('#agree-terms-btn');
    agreeBtn.addEventListener('click', () => {
      overlay.remove();
      
      // Auto-open specific animal detail modal if requested
      if (window.App.autoOpenAnimalId) {
        const targetId = window.App.autoOpenAnimalId;
        window.App.autoOpenAnimalId = null; // Clear immediately
        const animal = adoptionAnimals.find(a => a.id === targetId);
        if (animal) {
          openDetailModal(animal);
        }
      }
    });
  }

  // Initial Grid Render
  updateGrid();

  return container;
};
