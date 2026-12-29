const STORAGE_KEY_V2 = "reading_log_workspace_v2";
const LEGACY_STORAGE_KEY_V1 = "reading_log_books_v1";
const API_CONFIG_KEY = "reading_log_api_config_v1";

const BOOK_COLORS = [
  "#6b3e2e",
  "#3d5a45",
  "#364f6b",
  "#8c583a",
  "#6d4c68",
  "#4c6352",
  "#9c6b3b",
  "#4f4a6b",
];

const SHELF_THEMES = [
  { name: "내추럴 우드", frameColor: "#6d472c", backColor: "#e7dac8" },
  { name: "다크 월넛", frameColor: "#3e2723", backColor: "#cbbba8" },
  { name: "화이트 오크", frameColor: "#c8b6a2", backColor: "#f7f3ec" },
  { name: "세이지 그린", frameColor: "#486352", backColor: "#e3ebe4" },
  { name: "미드나잇 네이비", frameColor: "#2d3b4e", backColor: "#dfe5ec" },
];

const PAGE_BG_PRESETS = [
  { name: "따뜻한 크림", color: "#f5efe6" },
  { name: "화이트", color: "#ffffff" },
  { name: "세이지 민트", color: "#e6eee8" },
  { name: "라벤더 그레이", color: "#ecebf2" },
  { name: "코지 피치", color: "#f7ebe4" },
  { name: "다크 서재", color: "#23201e" },
];

const PLANT_PROPS = [
  { type: "plant", name: "관엽식물", icon: "🪴" },
  { type: "cactus", name: "선인장", icon: "🌵" },
  { type: "tulip", name: "튤립", icon: "🌷" },
  { type: "sunflower", name: "해바라기", icon: "🌻" },
  { type: "blossom", name: "분홍꽃", icon: "🌸" },
  { type: "rose", name: "장미", icon: "🌹" },
  { type: "herb", name: "허브", icon: "🌿" },
  { type: "lavender", name: "라벤더", icon: "🪻" },
  { type: "hibiscus", name: "히비스커스", icon: "🌺" },
];

const OTHER_PROPS = [
  { type: "candle", name: "캔들", icon: "🕯️" },
  { type: "hourglass", name: "모래시계", icon: "⏳" },
  { type: "clock", name: "빈티지 시계", icon: "🕰️" },
];

const ALL_PROPS = [...PLANT_PROPS, ...OTHER_PROPS];

const STYLE_NAMES = {
  modern: "현대 종이책",
  hardcover: "양장본",
  scroll: "동양 두루마리",
  thread: "동양 고서",
  parchment: "서양 양피지",
  papyrus: "이집트 파피루스",
};

const TITLE_FONT_FAMILIES = {
  sans: '"Pretendard", "Apple SD Gothic Neo", "Noto Sans KR", sans-serif',
  serif: '"Batang", "Noto Serif KR", Georgia, serif',
  cursive: '"Nanum Pen Script", "KyoboHand", "Segoe Script", cursive, sans-serif',
  mono: '"D2Coding", "Courier New", monospace',
};

const WEATHER_EFFECTS = {
  seasonal: [
    { id: "petals", label: "🌸 꽃잎", symbols: ["🌸", "🩷", "💮"], count: 22 },
    { id: "leaves", label: "🍂 낙엽", symbols: ["🍂", "🍁", "🍃"], count: 22 },
    { id: "snow", label: "❄️ 눈", symbols: ["❄️", "❅", "•"], count: 32, isSnow: true },
    { id: "childhood", label: "동심 ☁️", symbols: ["☁️", "🫧"], count: 22 },
    { id: "rain", label: "비도 오고 그래서 💧", symbols: ["💧"], count: 28 },
    { id: "prettyTrash", label: "예쁜 쓰레기 ☃️", symbols: ["⚪", "❄️", "☃️", "⛄"], count: 26, isSnow: true },
    { id: "money", label: "머니머니 💸", symbols: ["💸", "💰", "🪙"], count: 24 },
    { id: "food", label: "하늘에서 음식이 내린다면? 🍕", symbols: ["🍕", "🍔", "🍟", "🌭", "🥐", "🥨", "🧀", "🥪", "🍖", "🍗", "🍠", "🍙", "🍚", "🍣", "🍦", "🍧", "🍩", "🍪", "🍰", "🍫", "🍬", "🍭", "🍊", "🥝", "🍑", "🍎"], count: 28 },
  ],
  emotion: [
    { id: "happy", label: "행복,기쁨 😁", symbols: ["😁", "😂", "🤣", "😄", "😆", "😊", "😚", "😎", "😍", "☺️", "🙂"], count: 24 },
    { id: "sad", label: "슬픔 😭", symbols: ["😣", "😔", "😭", "🙁"], count: 22 },
    { id: "bitterHappy", label: "BUT 너희가 행복하면 됐어 🥹", symbols: ["🥹"], count: 20 },
    { id: "meh", label: "씁 에바.. 😑", symbols: ["😐", "😑", "🤨", "🙄", "🫩", "😕", "🫤"], count: 22 },
    { id: "serious", label: "진심? 🤔", symbols: ["🤔", "🫪"], count: 20 },
    { id: "shock", label: "놀람 😱", symbols: ["😶", "😨", "😱", "😮", "😯"], count: 22 },
    { id: "oops", label: "엄훠나 🤭", symbols: ["🤭", "🤫", "🫢", "🫣", "😏"], count: 22 },
    { id: "boring", label: "개노잼 🥱", symbols: ["😪", "🥱", "😴"], count: 20 },
    { id: "crazy", label: "정신병 ON 🙃", symbols: ["🙃", "🫠", "😶‍🌫️"], count: 22 },
    { id: "angry", label: "ㅅㅄㅅㅄㅂ 🤬", symbols: ["😡", "🤬"], count: 24 },
    { id: "death", label: "죽음을 택하것어 💀", symbols: ["💀", "☠️"], count: 22 },
  ],
};

const ALL_WEATHER_EFFECTS = [...WEATHER_EFFECTS.seasonal, ...WEATHER_EFFECTS.emotion];
const STICKER_EMOJIS = ["💩", "👽", "👻", "😺", "🫵", "👎", "👍", "👊"];

const SAMPLE_CATALOG = [
  { title: "채식주의자", author: "한강", publisher: "창비", year: "2007", description: "어느 날 육식을 거부하며 나무가 되어가는 영혜와 그녀를 둘러싼 가족의 이야기." },
  { title: "소년이 온다", author: "한강", publisher: "창비", year: "2014", description: "1980년 5월 광주의 기억과 남겨진 이들의 상처를 그린 장편소설." },
  { title: "작별하지 않는다", author: "한강", publisher: "문학동네", year: "2021", description: "제주 4·3의 비극을 통과하며 이어지는 세 여성의 기억과 사랑." },
  { title: "데미안", author: "헤르만 헤세", publisher: "민음사", year: "1919", description: "에밀 싱클레어가 알을 깨고 자신만의 세계로 나아가는 성장 소설." },
  { title: "어린 왕자", author: "생텍쥐페리", publisher: "열린책들", year: "1943", description: "사막에 불시착한 비행사와 작은 별에서 온 어린 왕자의 순수한 대화." },
  { title: "모순", author: "양귀자", publisher: "쓰다", year: "1998", description: "인생의 모순 속에서 진정한 삶의 의미를 찾아가는 안진진의 이야기." },
  { title: "사피엔스", author: "유발 하라리", publisher: "김영사", year: "2015", description: "인류의 역사를 인지혁명, 농업혁명, 과학혁명으로 조망한 대작." },
  { title: "코스모스", author: "칼 세이건", publisher: "사이언스북스", year: "2006", description: "우주의 탄생과 생명의 기원을 시적인 언어로 풀어낸 과학 고전." },
  { title: "물고기는 존재하지 않는다", author: "룰루 밀러", publisher: "곰출판", year: "2021", description: "집착과 혼돈 속에서 삶의 질서를 찾으려 했던 한 과학자의 기묘한 평전." },
  { title: "불편한 편의점", author: "김호연", publisher: "나무옆의자", year: "2021", description: "청파동 작은 편의점을 무대로 펼쳐지는 따뜻한 이웃들의 이야기." },
  { title: "아몬드", author: "손원평", publisher: "창비", year: "2017", description: "감정을 느끼지 못하는 소년 윤재의 특별한 성장기." },
  { title: "달러구트 꿈 백화점", author: "이미예", publisher: "팩토리나인", year: "2020", description: "잠들어야만 입장할 수 있는 신비한 꿈 백화점의 이야기." },
  { title: "이기적 유전자", author: "리처드 도킨스", publisher: "을유문화사", year: "2018", description: "진화의 주체를 유전자 관점에서 바라본 현대 생물학의 고전." },
  { title: "총, 균, 쇠", author: "재레드 다이아몬드", publisher: "문학사상", year: "2005", description: "문명의 흥망성쇠를 환경과 지리적 조건으로 설명한 인류사." },
];

// DOM 요소
const welcomeView = document.getElementById("welcome-view");
const nicknameForm = document.getElementById("nickname-form");
const nicknameInput = document.getElementById("nickname-input");
const welcomeErrorEl = document.getElementById("welcome-error");
const backWelcomeBtn = document.getElementById("back-welcome-btn");
const userGreetingEl = document.getElementById("user-greeting");
const bookshelfView = document.getElementById("bookshelf-view");
const memoView = document.getElementById("memo-view");
const activeShelfTitleEl = document.getElementById("active-shelf-title");
const editShelfBtn = document.getElementById("edit-shelf-btn");
const bgPickerBtn = document.getElementById("bg-picker-btn");
const bgColorDotEl = document.getElementById("bg-color-dot");
const bgPopoverEl = document.getElementById("bg-popover");
const bgPresetsEl = document.getElementById("bg-presets");
const pageBgInput = document.getElementById("page-bg-input");
const namuwikiBtn = document.getElementById("namuwiki-btn");
const shelfTabsEl = document.getElementById("shelf-tabs");
const addShelfBtn = document.getElementById("add-shelf-btn");
const addBookBtn = document.getElementById("add-book-btn");
const cancelBtn = document.getElementById("cancel-btn");
const deleteBtn = document.getElementById("delete-btn");
const memoForm = document.getElementById("memo-form");
const bookshelfEl = document.getElementById("bookshelf");
const bookCountEl = document.getElementById("book-count");
const emptyHintEl = document.getElementById("empty-hint");
const shelfDragTipEl = document.getElementById("shelf-drag-tip");
const formErrorEl = document.getElementById("form-error");
const toastEl = document.getElementById("toast");

// 탭 및 필터
const tabShelfBtn = document.getElementById("tab-shelf");
const tabCoversBtn = document.getElementById("tab-covers");
const tabQuotesBtn = document.getElementById("tab-quotes");
const tabStatsBtn = document.getElementById("tab-stats");
const shelfStageEl = document.getElementById("shelf-stage");
const shelfTopZoneEl = document.getElementById("shelf-top-zone");
const coversStageEl = document.getElementById("covers-stage");
const coversGridEl = document.getElementById("covers-grid");
const coversEmptyHintEl = document.getElementById("covers-empty-hint");
const quotesStageEl = document.getElementById("quotes-stage");
const quotesListEl = document.getElementById("quotes-list");
const quotesEmptyHintEl = document.getElementById("quotes-empty-hint");
const statsStageEl = document.getElementById("stats-stage");
const statsContentEl = document.getElementById("stats-content");
const addPropBtn = document.getElementById("add-prop-btn");
const propModalEl = document.getElementById("prop-modal");
const propModalTitleEl = document.getElementById("prop-modal-title");
const closePropModalBtn = document.getElementById("close-prop-modal-btn");
const propForm = document.getElementById("prop-form");
const plantOptionsEl = document.getElementById("plant-options");
const otherPropOptionsEl = document.getElementById("other-prop-options");
const propSizeInput = document.getElementById("prop-size-input");
const propSizeValEl = document.getElementById("prop-size-val");
const propPreviewIconEl = document.getElementById("prop-preview-icon");
const propPlaceBtns = document.querySelectorAll(".prop-place-btn");
const propSlotGridEl = document.getElementById("prop-slot-grid");
const propRowSelect = document.getElementById("prop-row-select");
const propColSelect = document.getElementById("prop-col-select");
const propXInput = document.getElementById("prop-x-input");
const propYInput = document.getElementById("prop-y-input");
const propXValEl = document.getElementById("prop-x-val");
const propYValEl = document.getElementById("prop-y-val");
const deletePropBtn = document.getElementById("delete-prop-btn");
const soundPickerBtn = document.getElementById("sound-picker-btn");
const soundBtnLabelEl = document.getElementById("sound-btn-label");
const soundPopoverEl = document.getElementById("sound-popover");
const soundOptBtns = document.querySelectorAll(".sound-opt-btn");
const soundVolumeInput = document.getElementById("sound-volume-input");
const soundUploadInput = document.getElementById("sound-upload-input");
const customSoundListEl = document.getElementById("custom-sound-list");

const bookDetailModalEl = document.getElementById("book-detail-modal");
const detailStatusBadgeEl = document.getElementById("detail-status-badge");
const detailNamuwikiBtn = document.getElementById("detail-namuwiki-btn");
const closeDetailModalBtn = document.getElementById("close-detail-modal-btn");
const detailBodyEl = document.getElementById("detail-body");
const detailEditBtn = document.getElementById("detail-edit-btn");

const weatherPickerBtn = document.getElementById("weather-picker-btn");
const weatherBtnLabelEl = document.getElementById("weather-btn-label");
const weatherPopoverEl = document.getElementById("weather-popover");
const weatherNoneBtn = document.getElementById("weather-none-btn");
const weatherSeasonalEl = document.getElementById("weather-seasonal-options");
const weatherEmotionEl = document.getElementById("weather-emotion-options");
const stickerPaletteEl = document.getElementById("sticker-palette");
const clearStickersBtn = document.getElementById("clear-stickers-btn");
const weatherOverlayEl = document.getElementById("weather-overlay");
const stickerLayerEl = document.getElementById("sticker-layer");
const searchInput = document.getElementById("search-input");
const statusFilterBtns = document.querySelectorAll(".filter-pill");
const tagFiltersEl = document.getElementById("tag-filters");

// 백업 버튼
const exportJsonBtn = document.getElementById("export-json-btn");
const exportMdBtn = document.getElementById("export-md-btn");
const importJsonInput = document.getElementById("import-json-input");

// 도서 검색 자동 입력
const lookupInput = document.getElementById("lookup-input");
const lookupBtn = document.getElementById("lookup-btn");
const lookupResultsEl = document.getElementById("lookup-results");
const lookupStatusEl = document.getElementById("lookup-status");
const toggleApiSettingsBtn = document.getElementById("toggle-api-settings-btn");
const apiSettingsPanelEl = document.getElementById("api-settings-panel");
const apiProviderSelect = document.getElementById("api-provider-select");
const apiKeyFieldEl = document.getElementById("api-key-field");
const apiKeyLabelEl = document.getElementById("api-key-label");
const apiKeyInput = document.getElementById("api-key-input");

// 메모장 입력 필드
const titleInput = document.getElementById("book-title");
const authorInput = document.getElementById("book-author");
const publisherInput = document.getElementById("book-publisher");
const recordedDateInput = document.getElementById("book-recorded-date");
const readDateInput = document.getElementById("book-read-date");
const bookShelfSelect = document.getElementById("book-shelf-select");
const bookRowSelect = document.getElementById("book-row-select");
const bookColSelect = document.getElementById("book-col-select");
const statusSelect = document.getElementById("book-status");
const tagsInput = document.getElementById("book-tags");
const colorInput = document.getElementById("book-color");
const colorSwatchesEl = document.getElementById("color-swatches");
const thicknessInput = document.getElementById("book-thickness");
const thicknessLabelEl = document.getElementById("thickness-label");
const heightInput = document.getElementById("book-height");
const heightLabelEl = document.getElementById("height-label");
const titleFontSelect = document.getElementById("book-title-font");
const titleSizeInput = document.getElementById("book-title-size");
const titleSizeLabelEl = document.getElementById("title-size-label");
const titleBoldBtn = document.getElementById("title-bold-btn");
const titleItalicBtn = document.getElementById("title-italic-btn");
const titleColorAutoBtn = document.getElementById("title-color-auto-btn");
const titleColorInput = document.getElementById("book-title-color");
const styleBtns = document.querySelectorAll(".style-btn");
const orientBtns = document.querySelectorAll(".orient-btn");
const currentPageInput = document.getElementById("book-current-page");
const totalPageInput = document.getElementById("book-total-page");
const progressBadgeEl = document.getElementById("progress-percent-badge");
const addRereadBtn = document.getElementById("add-reread-btn");
const rereadListEl = document.getElementById("reread-list");
const starBtns = document.querySelectorAll(".star-btn");
const quotesInput = document.getElementById("book-quotes");
const thoughtsInput = document.getElementById("book-thoughts");
const summaryInput = document.getElementById("book-summary");

// 미리보기 & 표지 업로드
const spinePreviewEl = document.getElementById("spine-preview");
const previewSpineTitleEl = document.getElementById("preview-spine-title");
const previewSpineAuthorEl = document.getElementById("preview-spine-author");
const coverInput = document.getElementById("book-cover-input");
const coverPreviewImg = document.getElementById("cover-preview-img");
const coverPlaceholderEl = document.getElementById("cover-placeholder");
const removeCoverBtn = document.getElementById("remove-cover-btn");

// 책장 모달 요소
const shelfModalEl = document.getElementById("shelf-modal");
const shelfModalTitleEl = document.getElementById("shelf-modal-title");
const closeShelfModalBtn = document.getElementById("close-shelf-modal-btn");
const shelfForm = document.getElementById("shelf-form");
const shelfNameInput = document.getElementById("shelf-name-input");
const shelfRowsInput = document.getElementById("shelf-rows-input");
const shelfColsInput = document.getElementById("shelf-cols-input");
const shelfRowsValEl = document.getElementById("shelf-rows-val");
const shelfColsValEl = document.getElementById("shelf-cols-val");
const shelfThemePresetsEl = document.getElementById("shelf-theme-presets");
const shelfFrameColorInput = document.getElementById("shelf-frame-color");
const shelfBackColorInput = document.getElementById("shelf-back-color");
const shelfMiniPreviewEl = document.getElementById("shelf-mini-preview");
const deleteShelfBtn = document.getElementById("delete-shelf-btn");

function createDefaultShelf() {
  return {
    id: "shelf-default",
    name: "나의 책장",
    rows: 3,
    cols: 1,
    frameColor: "#6d472c",
    backColor: "#e7dac8",
  };
}

let state = loadWorkspace();
let editingBookId = null;
let editingShelfId = null;
let currentRating = 0;
let currentBookStyle = "modern";
let currentBookOrient = "vertical";
let currentTitleBold = true;
let currentTitleItalic = false;
let currentTitleColorAuto = true;
let currentRereads = [];
let currentCoverDataUrl = "";
let activeTab = "shelf";
let activeStatusFilter = "all";
let activeTagFilter = "";
let draggedItem = null; // { kind: "book" | "prop", id: string }
let toastTimer = null;

function loadWorkspace() {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2);
      if (parsed && Array.isArray(parsed.shelves) && parsed.shelves.length > 0) {
        return parsed;
      }
    }
    const rawV1 = localStorage.getItem(LEGACY_STORAGE_KEY_V1);
    const defaultShelf = createDefaultShelf();
    const legacyBooks = rawV1 ? JSON.parse(rawV1) : [];
    const migratedBooks = Array.isArray(legacyBooks)
      ? legacyBooks.map((b, idx) => ({
          ...b,
          shelfId: defaultShelf.id,
          row: 0,
          col: 0,
          order: idx,
        }))
      : [];
    return {
      activeShelfId: defaultShelf.id,
      shelves: [defaultShelf],
      books: migratedBooks,
    };
  } catch {
    const defaultShelf = createDefaultShelf();
    return { activeShelfId: defaultShelf.id, shelves: [defaultShelf], books: [] };
  }
}

let cloudSyncAvailable = false;
let cloudSaveTimer = null;

function saveWorkspace() {
  localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(state));
  if (cloudSyncAvailable && state.nickname) {
    clearTimeout(cloudSaveTimer);
    cloudSaveTimer = setTimeout(() => {
      fetch(`/api/workspace/${encodeURIComponent(state.nickname)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
      }).catch(() => {});
    }, 400);
  }
}

async function tryLoadFromCloud(nickname) {
  if (!location.protocol.startsWith("http")) return false;
  try {
    const res = await fetch(`/api/workspace/${encodeURIComponent(nickname)}`);
    if (res.ok) {
      cloudSyncAvailable = true;
      const remote = await res.json();
      if (remote && Array.isArray(remote.shelves) && remote.shelves.length > 0) {
        state = { ...remote, nickname };
        localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(state));
        applyPageBgColor(state.pageBgColor || "#f5efe6");
        applyWeatherEffect(state.weatherEffect || "none");
        renderStickers();
        return true;
      }
    } else if (res.status === 404) {
      cloudSyncAvailable = true;
    }
  } catch {
    cloudSyncAvailable = false;
  }
  return false;
}

function getActiveShelf() {
  return state.shelves.find((s) => s.id === state.activeShelfId) || state.shelves[0];
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2400);
}

function getTodayString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getContrastTextColor(hex) {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return "#fdfaf5";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.68 ? "#2d241e" : "#fdfaf5";
}

function parseTags(tagString) {
  return tagString
    .split(",")
    .map((t) => t.trim().replace(/^#/, ""))
    .filter(Boolean);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getActiveShelfBooks() {
  const shelf = getActiveShelf();
  return state.books.filter((b) => (b.shelfId || state.shelves[0].id) === shelf.id);
}

function getFilteredBooks(sourceBooks) {
  const query = searchInput.value.trim().toLowerCase();
  return sourceBooks.filter((book) => {
    if (activeStatusFilter !== "all" && (book.status || "completed") !== activeStatusFilter) {
      return false;
    }
    if (activeTagFilter && !(book.tags || []).includes(activeTagFilter)) {
      return false;
    }
    if (!query) return true;

    const haystack = [
      book.title,
      book.author,
      book.publisher,
      book.quotes,
      book.thoughts,
      book.summary,
      ...(book.tags || []),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });
}

function renderShelfTabs() {
  shelfTabsEl.innerHTML = "";
  const activeShelf = getActiveShelf();

  state.shelves.forEach((shelf) => {
    const count = state.books.filter((b) => (b.shelfId || state.shelves[0].id) === shelf.id).length;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `shelf-tab${shelf.id === activeShelf.id ? " active" : ""}`;
    btn.innerHTML = `
      <span class="shelf-tab-dot" style="background:${escapeHtml(shelf.frameColor)}"></span>
      <span>${escapeHtml(shelf.name)} (${count})</span>
    `;

    btn.addEventListener("click", () => {
      state.activeShelfId = shelf.id;
      saveWorkspace();
      renderMainView();
    });

    // 다른 책장 탭으로 책 드래그 앤 드롭 지원
    btn.addEventListener("dragover", (e) => {
      if (!draggedItem || draggedItem.kind !== "book") return;
      e.preventDefault();
      btn.classList.add("drag-over");
    });
    btn.addEventListener("dragleave", () => btn.classList.remove("drag-over"));
    btn.addEventListener("drop", (e) => {
      e.preventDefault();
      btn.classList.remove("drag-over");
      if (!draggedItem || draggedItem.kind !== "book") return;
      moveItemToPosition("book", draggedItem.id, shelf.id, 0, 0, null, "end");
      showToast(`"${shelf.name}" 책장으로 옮겼습니다.`);
    });

    shelfTabsEl.appendChild(btn);
  });
}

function renderTagFilters(sourceBooks) {
  const allTags = [...new Set(sourceBooks.flatMap((b) => b.tags || []))];
  tagFiltersEl.innerHTML = "";
  if (allTags.length === 0) {
    tagFiltersEl.classList.add("hidden");
    activeTagFilter = "";
    return;
  }

  tagFiltersEl.classList.remove("hidden");
  allTags.forEach((tag) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `tag-chip${activeTagFilter === tag ? " active" : ""}`;
    btn.textContent = `#${tag}`;
    btn.addEventListener("click", () => {
      activeTagFilter = activeTagFilter === tag ? "" : tag;
      renderMainView();
    });
    tagFiltersEl.appendChild(btn);
  });
}

function moveItemToPosition(kind, itemId, targetShelfId, targetRow, targetCol, anchorId, side) {
  if (!state.props) state.props = [];
  const allItems = [
    ...state.books.map((b) => ({ kind: "book", ref: b })),
    ...state.props.map((p) => ({ kind: "prop", ref: p })),
  ];
  const moving = allItems.find((it) => it.kind === kind && it.ref.id === itemId);
  if (!moving) return;

  moving.ref.shelfId = targetShelfId;
  moving.ref.row = targetRow;
  moving.ref.col = targetCol;

  const siblings = allItems
    .filter(
      (it) =>
        !(it.kind === kind && it.ref.id === itemId) &&
        (it.ref.shelfId || state.shelves[0].id) === targetShelfId &&
        Math.min(it.ref.row || 0, 99) === targetRow &&
        Math.min(it.ref.col || 0, 99) === targetCol
    )
    .sort((a, b) => (a.ref.order ?? 0) - (b.ref.order ?? 0));

  if (anchorId) {
    const idx = siblings.findIndex((it) => it.ref.id === anchorId);
    if (idx !== -1) {
      siblings.splice(side === "before" ? idx : idx + 1, 0, moving);
    } else {
      siblings.push(moving);
    }
  } else {
    siblings.push(moving);
  }

  siblings.forEach((it, i) => {
    it.ref.order = i;
  });

  saveWorkspace();
  renderMainView();
}

function createPropElement(prop) {
  const el = document.createElement("div");
  const hasFreePos = typeof prop.freeX === "number";
  el.className = `shelf-prop${hasFreePos ? " is-free" : ""}`;
  el.draggable = true;
  el.style.fontSize = `${Number(prop.size) || 42}px`;
  if (hasFreePos) {
    el.style.left = `${prop.freeX}%`;
    el.style.bottom = `${Number(prop.freeY) || 0}px`;
  }
  el.title = `${prop.name} (클릭해서 크기/위치 수정 · 드래그해서 자유 이동)`;
  el.innerHTML = `<span>${prop.icon}</span>`;

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "prop-remove-btn";
  removeBtn.textContent = "×";
  removeBtn.title = "소품 치우기";
  removeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    state.props = (state.props || []).filter((p) => p.id !== prop.id);
    saveWorkspace();
    renderMainView();
  });
  el.appendChild(removeBtn);

  el.addEventListener("click", () => openPropModal(prop));

  el.addEventListener("dragstart", (e) => {
    draggedItem = { kind: "prop", id: prop.id };
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", prop.id);
  });

  el.addEventListener("dragend", () => {
    draggedItem = null;
    document.querySelectorAll(".drag-target-before, .drag-target-after, .drag-over").forEach((n) => {
      n.classList.remove("drag-target-before", "drag-target-after", "drag-over");
    });
  });

  return el;
}

function createBookSpineElement(book, index) {
  const spine = document.createElement("button");
  spine.type = "button";
  const style = book.style || "modern";
  const orient = book.orientation || "vertical";
  const isHoriz = orient === "horizontal";
  spine.className = `book-spine style-${style}${orient !== "vertical" ? ` orient-${orient}` : ""}`;
  spine.draggable = true;
  spine.dataset.bookId = book.id;

  const color = book.color || BOOK_COLORS[index % BOOK_COLORS.length];
  const thickness = Number(book.thickness) || 44;
  const height = Number(book.height) || 136;

  spine.style.backgroundColor = color;
  spine.style.color = getContrastTextColor(color);
  if (isHoriz) {
    spine.style.width = `${height}px`;
    spine.style.height = `${Math.max(30, Math.round(thickness * 0.85))}px`;
  } else {
    spine.style.width = `${thickness}px`;
    spine.style.height = `${height}px`;
    const tiltOffset = Math.ceil(height * Math.sin((11 * Math.PI) / 180)) + 1;
    if (orient === "tilt-left") {
      spine.style.marginLeft = `${tiltOffset}px`;
      spine.style.marginRight = "0";
    } else if (orient === "tilt-right") {
      spine.style.marginRight = `${tiltOffset}px`;
      spine.style.marginLeft = "0";
    }
  }

  const stars = book.rating ? ` ★${book.rating}` : "";
  const pct = book.totalPage > 0 ? Math.min(100, Math.round(((book.currentPage || 0) / book.totalPage) * 100)) : 0;
  spine.title = `${book.title}${book.author ? ` - ${book.author}` : ""}${stars}${book.totalPage > 0 ? ` (${pct}%)` : ""}`;

  const statusBar = document.createElement("span");
  statusBar.className = `book-spine-status ${book.status || "completed"}`;

  const titleSpan = document.createElement("span");
  titleSpan.className = "book-spine-title";
  titleSpan.textContent = book.title;
  titleSpan.style.fontFamily = TITLE_FONT_FAMILIES[book.titleFont || "sans"] || TITLE_FONT_FAMILIES.sans;
  titleSpan.style.fontSize = `${Number(book.titleSize) || 13}px`;
  titleSpan.style.fontWeight = book.titleBold === false ? "400" : "700";
  titleSpan.style.fontStyle = book.titleItalic ? "italic" : "normal";
  if (book.titleColor) {
    titleSpan.style.color = book.titleColor;
  }

  const authorSpan = document.createElement("span");
  authorSpan.className = "book-spine-author";
  authorSpan.textContent = book.author || "";

  spine.appendChild(statusBar);
  spine.appendChild(titleSpan);
  spine.appendChild(authorSpan);

  if (book.coverImage) {
    const dot = document.createElement("span");
    dot.className = "book-cover-dot";
    dot.title = "표지 이미지 등록됨";
    spine.appendChild(dot);
  }

  if (book.totalPage > 0) {
    const track = document.createElement("div");
    track.className = "book-progress-track";
    const fill = document.createElement("div");
    fill.className = "book-progress-fill";
    fill.style.width = `${pct}%`;
    track.appendChild(fill);
    spine.appendChild(track);
  }

  spine.addEventListener("click", () => openBookDetail(book));

  spine.addEventListener("dragstart", (e) => {
    draggedItem = { kind: "book", id: book.id };
    spine.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", book.id);
  });

  spine.addEventListener("dragend", () => {
    draggedItem = null;
    spine.classList.remove("dragging");
    document.querySelectorAll(".drag-target-before, .drag-target-after, .drag-over").forEach((el) => {
      el.classList.remove("drag-target-before", "drag-target-after", "drag-over");
    });
  });

  spine.addEventListener("dragover", (e) => {
    if (!draggedItem || draggedItem.kind !== "book" || draggedItem.id === book.id) return;
    e.preventDefault();
    e.stopPropagation();
    const rect = spine.getBoundingClientRect();
    const isBefore = e.clientX < rect.left + rect.width / 2;
    spine.classList.toggle("drag-target-before", isBefore);
    spine.classList.toggle("drag-target-after", !isBefore);
  });

  spine.addEventListener("dragleave", () => {
    spine.classList.remove("drag-target-before", "drag-target-after");
  });

  spine.addEventListener("drop", (e) => {
    if (!draggedItem || draggedItem.kind !== "book" || draggedItem.id === book.id) return;
    e.preventDefault();
    e.stopPropagation();
    const rect = spine.getBoundingClientRect();
    const side = e.clientX < rect.left + rect.width / 2 ? "before" : "after";
    spine.classList.remove("drag-target-before", "drag-target-after");

    const shelf = getActiveShelf();
    const targetRow = Math.min(book.row ?? 0, shelf.rows - 1);
    const targetCol = Math.min(book.col ?? 0, shelf.cols - 1);
    moveItemToPosition(draggedItem.kind, draggedItem.id, shelf.id, targetRow, targetCol, book.id, side);
  });

  return spine;
}

function getEstimatedCompInnerWidth(shelf) {
  const approxShelfWidth = bookshelfEl.clientWidth > 0
    ? bookshelfEl.clientWidth
    : Math.min(window.innerWidth - 48, 992);
  const cols = Math.max(1, Number(shelf.cols) || 1);
  const dividers = (cols - 1) * 10;
  const paddings = cols * 16;
  return Math.max(120, Math.floor((approxShelfWidth - 28 - dividers - paddings) / cols));
}

function getBookOccupiedWidth(book) {
  const thickness = Number(book.thickness) || 44;
  const height = Number(book.height) || 136;
  const orient = book.orientation || "vertical";
  if (orient === "horizontal") return height + (book.style === "scroll" ? 10 : 1);
  const tiltOffset = orient.startsWith("tilt-") ? Math.ceil(height * Math.sin((11 * Math.PI) / 180)) + 1 : 0;
  return thickness + tiltOffset + 1;
}

function findFirstAvailableSlot(shelf, newBook) {
  const rowsCount = Math.max(1, Number(shelf.rows) || 3);
  const colsCount = Math.max(1, Number(shelf.cols) || 1);
  const maxW = getEstimatedCompInnerWidth(shelf);
  const newW = getBookOccupiedWidth(newBook);
  const shelfBooks = state.books.filter((b) => (b.shelfId || state.shelves[0].id) === shelf.id);

  for (let r = 0; r < rowsCount; r++) {
    for (let c = 0; c < colsCount; c++) {
      const compBooks = shelfBooks.filter((b) => {
        const br = Math.min(b.row ?? 0, rowsCount - 1);
        const bc = Math.min(b.col ?? 0, colsCount - 1);
        return br === r && bc === c;
      });
      let usedW = 0;
      let prevHoriz = false;
      compBooks.forEach((b) => {
        const isH = b.orientation === "horizontal";
        if (isH && prevHoriz) return; // 연속 가로 책은 같은 스택에 쌓임
        usedW += getBookOccupiedWidth(b);
        prevHoriz = isH;
      });
      if (usedW + newW <= maxW || compBooks.length === 0) {
        return { row: r, col: c };
      }
    }
  }
  return { row: rowsCount - 1, col: colsCount - 1 };
}

function renderBookshelf(shelf, shelfBooks, filteredBooks) {
  bookshelfEl.innerHTML = "";
  bookshelfEl.style.setProperty("--shelf-frame", shelf.frameColor);
  bookshelfEl.style.setProperty("--shelf-back", shelf.backColor);
  bookshelfEl.style.setProperty("--shelf-cols", shelf.cols);

  const rowsCount = Math.max(1, Number(shelf.rows) || 3);
  const colsCount = Math.max(1, Number(shelf.cols) || 1);
  const maxCompW = getEstimatedCompInnerWidth(shelf);

  const gridBuckets = Array.from({ length: rowsCount }, () =>
    Array.from({ length: colsCount }, () => [])
  );

  filteredBooks.forEach((book) => {
    const r = Math.min(book.row ?? 0, rowsCount - 1);
    const c = Math.min(book.col ?? 0, colsCount - 1);
    gridBuckets[r][c].push(book);
  });

  // 책장 위 소품 영역 (row === -1) 렌더링 및 드롭 지원
  shelfTopZoneEl.innerHTML = "";
  const topProps = (state.props || [])
    .filter((p) => (p.shelfId || state.shelves[0].id) === shelf.id && p.row === -1)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  topProps.forEach((prop) => {
    shelfTopZoneEl.appendChild(createPropElement(prop));
  });

  shelfTopZoneEl.ondragover = (e) => {
    if (!draggedItem || draggedItem.kind !== "prop") return;
    e.preventDefault();
    shelfTopZoneEl.classList.add("drag-over");
  };
  shelfTopZoneEl.ondragleave = () => shelfTopZoneEl.classList.remove("drag-over");
  shelfTopZoneEl.ondrop = (e) => {
    if (!draggedItem || draggedItem.kind !== "prop") return;
    e.preventDefault();
    shelfTopZoneEl.classList.remove("drag-over");
    const rect = shelfTopZoneEl.getBoundingClientRect();
    const freeX = Math.max(4, Math.min(96, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    const prop = (state.props || []).find((p) => p.id === draggedItem.id);
    if (prop) {
      prop.freeX = freeX;
      prop.freeY = 0;
    }
    moveItemToPosition("prop", draggedItem.id, shelf.id, -1, 0, null, "end");
  };

  let globalIndex = 0;

  for (let r = 0; r < rowsCount; r++) {
    const rowEl = document.createElement("div");
    rowEl.className = "shelf-row";

    const compartmentsEl = document.createElement("div");
    compartmentsEl.className = "shelf-compartments";

    for (let c = 0; c < colsCount; c++) {
      const compEl = document.createElement("div");
      compEl.className = "shelf-compartment";
      compEl.dataset.row = r;
      compEl.dataset.col = c;

      const compBooks = gridBuckets[r][c].map((b) => ({ kind: "book", ref: b }));
      let compUsedW = 0;
      let prevH = false;
      gridBuckets[r][c].forEach((b) => {
        const isH = b.orientation === "horizontal";
        if (!(isH && prevH)) compUsedW += getBookOccupiedWidth(b);
        prevH = isH;
      });
      if (compUsedW >= maxCompW * 0.9) {
        compEl.classList.add("is-full");
      }

      const compProps = (state.props || [])
        .filter((p) => {
          if ((p.shelfId || state.shelves[0].id) !== shelf.id) return false;
          const pr = Math.min(p.row ?? 0, rowsCount - 1);
          const pc = Math.min(p.col ?? 0, colsCount - 1);
          return pr === r && pc === c;
        })
        .map((p) => ({ kind: "prop", ref: p }));

      const sortedItems = [...compBooks, ...compProps].sort(
        (a, b) => (a.ref.order ?? 0) - (b.ref.order ?? 0)
      );

      let activeStack = null;
      sortedItems.forEach((item) => {
        if (item.kind === "book" && item.ref.orientation === "horizontal") {
          if (!activeStack) {
            activeStack = document.createElement("div");
            activeStack.className = "horizontal-stack";
            compEl.appendChild(activeStack);
          }
          activeStack.appendChild(createBookSpineElement(item.ref, globalIndex++));
        } else {
          activeStack = null;
          if (item.kind === "book") {
            compEl.appendChild(createBookSpineElement(item.ref, globalIndex++));
          } else {
            compEl.appendChild(createPropElement(item.ref));
          }
        }
      });

      compEl.addEventListener("dragover", (e) => {
        if (!draggedItem) return;
        e.preventDefault();
        compEl.classList.add("drag-over");
      });

      compEl.addEventListener("dragleave", () => {
        compEl.classList.remove("drag-over");
      });

      compEl.addEventListener("drop", (e) => {
        if (!draggedItem) return;
        e.preventDefault();
        compEl.classList.remove("drag-over");
        if (draggedItem.kind === "prop") {
          const rect = compEl.getBoundingClientRect();
          const prop = (state.props || []).find((p) => p.id === draggedItem.id);
          const size = prop ? Number(prop.size) || 42 : 42;
          const freeX = Math.max(6, Math.min(94, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
          const rawY = Math.round(rect.bottom - e.clientY - size / 2);
          const freeY = rawY <= 12 ? 0 : Math.min(110, rawY);
          if (prop) {
            prop.freeX = freeX;
            prop.freeY = freeY;
          }
        }
        moveItemToPosition(draggedItem.kind, draggedItem.id, shelf.id, r, c, null, "end");
      });

      compartmentsEl.appendChild(compEl);
    }

    const plankEl = document.createElement("div");
    plankEl.className = "shelf-plank";

    rowEl.appendChild(compartmentsEl);
    rowEl.appendChild(plankEl);
    bookshelfEl.appendChild(rowEl);
  }

  shelfDragTipEl.classList.toggle("hidden", shelfBooks.length === 0);

  if (shelfBooks.length === 0) {
    emptyHintEl.innerHTML = "아직 책장이 비어 있어요. 우측 상단의 <strong>+</strong> 버튼을 눌러 첫 번째 책을 기록해 보세요.";
    emptyHintEl.classList.remove("hidden");
  } else if (filteredBooks.length === 0) {
    emptyHintEl.textContent = "검색 조건에 맞는 책이 없습니다.";
    emptyHintEl.classList.remove("hidden");
  } else {
    emptyHintEl.classList.add("hidden");
  }
}

function renderQuotesView(filteredBooks) {
  quotesListEl.innerHTML = "";
  const booksWithQuotes = filteredBooks.filter((b) => b.quotes && b.quotes.trim());

  quotesEmptyHintEl.classList.toggle("hidden", booksWithQuotes.length > 0);

  booksWithQuotes.forEach((book) => {
    const card = document.createElement("article");
    card.className = "quote-card";
    card.style.borderLeftColor = book.color || "#7c4d2b";

    const quoteP = document.createElement("p");
    quoteP.className = "quote-text";
    quoteP.textContent = `"${book.quotes}"`;

    const metaDiv = document.createElement("div");
    metaDiv.className = "quote-meta";
    metaDiv.innerHTML = `<strong>${escapeHtml(book.title)}</strong><span>${escapeHtml(book.author || "")}</span>`;

    card.appendChild(quoteP);
    card.appendChild(metaDiv);
    card.addEventListener("click", () => openBookDetail(book));
    quotesListEl.appendChild(card);
  });
}

function renderCoversView(filteredBooks) {
  coversGridEl.innerHTML = "";
  coversEmptyHintEl.classList.toggle("hidden", filteredBooks.length > 0);

  filteredBooks.forEach((book) => {
    const card = document.createElement("article");
    card.className = "cover-card";

    const art = document.createElement("div");
    art.className = `cover-card-art style-${book.style || "modern"}`;
    const color = book.color || "#6b3e2e";
    art.style.backgroundColor = color;
    art.style.color = getContrastTextColor(color);

    if (book.coverImage) {
      const img = document.createElement("img");
      img.src = book.coverImage;
      img.alt = book.title;
      art.appendChild(img);
    } else {
      art.innerHTML = `
        <div class="cover-card-fallback-title">${escapeHtml(book.title)}</div>
        <div class="cover-card-fallback-author">${escapeHtml(book.author || "")}</div>
      `;
    }

    if (book.totalPage > 0) {
      const pct = Math.min(100, Math.round(((book.currentPage || 0) / book.totalPage) * 100));
      const track = document.createElement("div");
      track.className = "book-progress-track";
      track.innerHTML = `<div class="book-progress-fill" style="width:${pct}%"></div>`;
      art.appendChild(track);
    }

    const meta = document.createElement("div");
    meta.className = "cover-card-meta";
    const stars = book.rating ? `★${book.rating}` : "";
    const statusMap = { completed: "완독", reading: "읽는 중", wishlist: "읽고 싶은 책" };
    meta.innerHTML = `
      <strong>${escapeHtml(book.title)}</strong>
      <div class="cover-card-sub">
        <span>${escapeHtml(statusMap[book.status] || "완독")}</span>
        <span>${stars}</span>
      </div>
    `;

    card.appendChild(art);
    card.appendChild(meta);
    card.addEventListener("click", () => openBookDetail(book));
    coversGridEl.appendChild(card);
  });
}

function renderStatsView() {
  const allBooks = state.books;
  const totalCount = allBooks.length;
  const completedCount = allBooks.filter((b) => (b.status || "completed") === "completed").length;
  const readingCount = allBooks.filter((b) => b.status === "reading").length;
  const totalPagesRead = allBooks.reduce((sum, b) => {
    if ((b.status || "completed") === "completed" && b.totalPage > 0) return sum + Number(b.totalPage);
    return sum + (Number(b.currentPage) || 0);
  }, 0);

  const ratedBooks = allBooks.filter((b) => b.rating > 0);
  const avgRating = ratedBooks.length
    ? (ratedBooks.reduce((s, b) => s + Number(b.rating), 0) / ratedBooks.length).toFixed(1)
    : "-";

  const styleCounts = {};
  Object.keys(STYLE_NAMES).forEach((k) => (styleCounts[k] = 0));
  allBooks.forEach((b) => {
    const st = b.style || "modern";
    styleCounts[st] = (styleCounts[st] || 0) + 1;
  });

  const tagCounts = {};
  allBooks.forEach((b) => (b.tags || []).forEach((t) => (tagCounts[t] = (tagCounts[t] || 0) + 1)));
  const topTags = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);

  const renderBars = (entries, maxVal) =>
    entries
      .map(([label, val]) => {
        const pct = maxVal > 0 ? Math.round((val / maxVal) * 100) : 0;
        return `
          <div class="stat-bar-row">
            <span>${escapeHtml(label)}</span>
            <div class="stat-bar-track"><div class="stat-bar-fill" style="width:${pct}%"></div></div>
            <span>${val}권</span>
          </div>
        `;
      })
      .join("");

  statsContentEl.innerHTML = `
    <div class="stats-kpi-grid">
      <div class="stat-kpi-card"><div class="stat-kpi-label">전체 기록</div><div class="stat-kpi-value">${totalCount}권</div></div>
      <div class="stat-kpi-card"><div class="stat-kpi-label">완독한 책</div><div class="stat-kpi-value">${completedCount}권</div></div>
      <div class="stat-kpi-card"><div class="stat-kpi-label">읽는 중</div><div class="stat-kpi-value">${readingCount}권</div></div>
      <div class="stat-kpi-card"><div class="stat-kpi-label">누적 읽은 페이지</div><div class="stat-kpi-value">${totalPagesRead.toLocaleString()}p</div></div>
      <div class="stat-kpi-card"><div class="stat-kpi-label">평균 별점</div><div class="stat-kpi-value">${avgRating === "-" ? "-" : `★ ${avgRating}`}</div></div>
    </div>
    <div class="stats-panels">
      <div class="stat-panel">
        <h3>선호 책 디자인 (양식)</h3>
        <div class="stat-bar-list">
          ${renderBars(Object.entries(STYLE_NAMES).map(([k, name]) => [name, styleCounts[k] || 0]), Math.max(1, totalCount))}
        </div>
      </div>
      <div class="stat-panel">
        <h3>인기 태그 TOP 5</h3>
        <div class="stat-bar-list">
          ${topTags.length ? renderBars(topTags.map(([t, c]) => [`#${t}`, c]), topTags[0][1]) : "<p class='empty-hint'>아직 등록된 태그가 없어요.</p>"}
        </div>
      </div>
    </div>
  `;
}

function renderMainView() {
  const shelf = getActiveShelf();
  const shelfBooks = getActiveShelfBooks();
  activeShelfTitleEl.textContent = shelf.name;
  bookCountEl.textContent = `${shelfBooks.length}권`;

  renderShelfTabs();
  renderTagFilters(shelfBooks);
  const filtered = getFilteredBooks(shelfBooks);

  shelfStageEl.classList.toggle("hidden", activeTab !== "shelf");
  coversStageEl.classList.toggle("hidden", activeTab !== "covers");
  quotesStageEl.classList.toggle("hidden", activeTab !== "quotes");
  statsStageEl.classList.toggle("hidden", activeTab !== "stats");

  if (activeTab === "shelf") renderBookshelf(shelf, shelfBooks, filtered);
  else if (activeTab === "covers") renderCoversView(filtered);
  else if (activeTab === "quotes") renderQuotesView(filtered);
  else if (activeTab === "stats") renderStatsView();
}

// 책장 추가 / 수정 모달
function initShelfThemes() {
  shelfThemePresetsEl.innerHTML = "";
  SHELF_THEMES.forEach((theme) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-preset-btn";
    btn.innerHTML = `
      <span class="theme-swatch-pair">
        <span style="background:${theme.frameColor}"></span>
        <span style="background:${theme.backColor}"></span>
      </span>
      <span>${theme.name}</span>
    `;
    btn.addEventListener("click", () => {
      shelfFrameColorInput.value = theme.frameColor;
      shelfBackColorInput.value = theme.backColor;
      updateShelfMiniPreview();
    });
    shelfThemePresetsEl.appendChild(btn);
  });
}

function updateShelfMiniPreview() {
  const rows = Number(shelfRowsInput.value) || 3;
  const cols = Number(shelfColsInput.value) || 1;
  const frame = shelfFrameColorInput.value;
  const back = shelfBackColorInput.value;

  shelfRowsValEl.textContent = `${rows}단`;
  shelfColsValEl.textContent = `${cols}칸`;

  shelfMiniPreviewEl.style.borderColor = frame;
  shelfMiniPreviewEl.style.backgroundColor = back;
  shelfMiniPreviewEl.innerHTML = "";

  for (let r = 0; r < rows; r++) {
    const rowDiv = document.createElement("div");
    rowDiv.className = "mini-row";
    rowDiv.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    rowDiv.style.borderBottomColor = frame;

    for (let c = 0; c < cols; c++) {
      const cellDiv = document.createElement("div");
      cellDiv.className = "mini-cell";
      cellDiv.style.borderRightColor = frame;
      rowDiv.appendChild(cellDiv);
    }
    shelfMiniPreviewEl.appendChild(rowDiv);
  }
}

function openShelfModal(shelf = null) {
  if (shelf) {
    editingShelfId = shelf.id;
    shelfModalTitleEl.textContent = "책장 꾸미기";
    shelfNameInput.value = shelf.name;
    shelfRowsInput.value = shelf.rows;
    shelfColsInput.value = shelf.cols;
    shelfFrameColorInput.value = shelf.frameColor;
    shelfBackColorInput.value = shelf.backColor;
    deleteShelfBtn.classList.toggle("hidden", state.shelves.length <= 1);
  } else {
    editingShelfId = null;
    shelfModalTitleEl.textContent = "새 책장 추가";
    shelfNameInput.value = "";
    shelfRowsInput.value = 3;
    shelfColsInput.value = 2;
    shelfFrameColorInput.value = "#6d472c";
    shelfBackColorInput.value = "#e7dac8";
    deleteShelfBtn.classList.add("hidden");
  }
  updateShelfMiniPreview();
  shelfModalEl.classList.remove("hidden");
  shelfNameInput.focus();
}

function closeShelfModal() {
  shelfModalEl.classList.add("hidden");
}

addShelfBtn.addEventListener("click", () => openShelfModal(null));
editShelfBtn.addEventListener("click", () => openShelfModal(getActiveShelf()));
closeShelfModalBtn.addEventListener("click", closeShelfModal);
shelfRowsInput.addEventListener("input", updateShelfMiniPreview);
shelfColsInput.addEventListener("input", updateShelfMiniPreview);
shelfFrameColorInput.addEventListener("input", updateShelfMiniPreview);
shelfBackColorInput.addEventListener("input", updateShelfMiniPreview);

shelfForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = shelfNameInput.value.trim();
  if (!name) {
    shelfNameInput.focus();
    return;
  }

  const rows = Number(shelfRowsInput.value) || 3;
  const cols = Number(shelfColsInput.value) || 1;
  const frameColor = shelfFrameColorInput.value;
  const backColor = shelfBackColorInput.value;

  if (editingShelfId) {
    const target = state.shelves.find((s) => s.id === editingShelfId);
    if (target) {
      target.name = name;
      target.rows = rows;
      target.cols = cols;
      target.frameColor = frameColor;
      target.backColor = backColor;
    }
    showToast("책장 설정을 저장했습니다.");
  } else {
    const newShelf = {
      id: `shelf-${Date.now()}`,
      name,
      rows,
      cols,
      frameColor,
      backColor,
    };
    state.shelves.push(newShelf);
    state.activeShelfId = newShelf.id;
    showToast(`"${name}" 책장을 추가했습니다.`);
  }

  saveWorkspace();
  renderMainView();
  closeShelfModal();
});

deleteShelfBtn.addEventListener("click", () => {
  if (!editingShelfId || state.shelves.length <= 1) return;
  const remaining = state.shelves.filter((s) => s.id !== editingShelfId);
  const fallbackShelfId = remaining[0].id;

  // 삭제되는 책장의 책들은 첫 번째 책장으로 안전하게 이동
  state.books.forEach((b) => {
    if (b.shelfId === editingShelfId) {
      b.shelfId = fallbackShelfId;
      b.row = 0;
      b.col = 0;
    }
  });

  state.shelves = remaining;
  state.activeShelfId = fallbackShelfId;
  saveWorkspace();
  renderMainView();
  closeShelfModal();
  showToast("책장을 삭제하고 책들을 기본 책장으로 옮겼습니다.");
});

// 책등 커스터마이징 UI 초기화
function initSwatches() {
  colorSwatchesEl.innerHTML = "";
  BOOK_COLORS.forEach((hex) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "swatch-btn";
    btn.style.backgroundColor = hex;
    btn.title = hex;
    btn.addEventListener("click", () => {
      colorInput.value = hex;
      updateSpinePreview();
    });
    colorSwatchesEl.appendChild(btn);
  });
}

function updateStarUI(rating) {
  currentRating = rating;
  starBtns.forEach((btn) => {
    const val = Number(btn.dataset.value);
    btn.classList.toggle("active", val <= rating);
  });
}

function updateStyleUI(style) {
  currentBookStyle = style || "modern";
  styleBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.style === currentBookStyle);
  });
}

function updateOrientUI(orient) {
  const allowed = ["vertical", "horizontal", "tilt-left", "tilt-right"];
  currentBookOrient = allowed.includes(orient) ? orient : "vertical";
  orientBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.orient === currentBookOrient);
  });
}

function updateProgressBadge() {
  const cur = Math.max(0, Number(currentPageInput.value) || 0);
  const tot = Math.max(0, Number(totalPageInput.value) || 0);
  const pct = tot > 0 ? Math.min(100, Math.round((cur / tot) * 100)) : 0;
  progressBadgeEl.textContent = `${pct}%`;
}

function renderRereads() {
  rereadListEl.innerHTML = "";
  if (currentRereads.length === 0) {
    rereadListEl.innerHTML = `<span style="font-size:0.78rem;color:var(--ink-muted)">아직 추가된 재독 기록이 없습니다.</span>`;
    return;
  }
  currentRereads.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "reread-row";
    row.innerHTML = `
      <span class="reread-round">${idx + 1}회독</span>
      <input type="date" value="${escapeHtml(item.date || "")}" />
      <input type="text" placeholder="이번 회독의 한 줄 메모" value="${escapeHtml(item.note || "")}" />
      <button type="button" class="reread-remove-btn" title="삭제">×</button>
    `;
    const [dateEl, noteEl] = row.querySelectorAll("input");
    dateEl.addEventListener("input", () => (currentRereads[idx].date = dateEl.value));
    noteEl.addEventListener("input", () => (currentRereads[idx].note = noteEl.value));
    row.querySelector(".reread-remove-btn").addEventListener("click", () => {
      currentRereads.splice(idx, 1);
      renderRereads();
    });
    rereadListEl.appendChild(row);
  });
}

function updateSpinePreview() {
  const color = colorInput.value || "#6b3e2e";
  const thickness = Number(thicknessInput.value) || 44;
  const height = Number(heightInput.value) || 136;
  const label = thickness <= 38 ? "얇음" : thickness >= 56 ? "두꺼움" : "보통";
  const hLabel = height <= 122 ? "낮음" : height >= 146 ? "높음" : "보통";
  const isHoriz = currentBookOrient === "horizontal";

  thicknessLabelEl.textContent = `${label} (${thickness}px)`;
  heightLabelEl.textContent = `${hLabel} (${height}px)`;

  spinePreviewEl.className = `book-spine preview-spine style-${currentBookStyle}${currentBookOrient !== "vertical" ? ` orient-${currentBookOrient}` : ""}`;
  spinePreviewEl.style.backgroundColor = color;
  spinePreviewEl.style.color = getContrastTextColor(color);
  if (isHoriz) {
    spinePreviewEl.style.width = `${height}px`;
    spinePreviewEl.style.height = `${Math.max(30, Math.round(thickness * 0.85))}px`;
    spinePreviewEl.style.marginLeft = "0";
    spinePreviewEl.style.marginRight = "0";
  } else {
    spinePreviewEl.style.width = `${thickness}px`;
    spinePreviewEl.style.height = `${height}px`;
    const tiltOffset = Math.ceil(height * Math.sin((11 * Math.PI) / 180)) + 1;
    spinePreviewEl.style.marginLeft = currentBookOrient === "tilt-left" ? `${tiltOffset}px` : "0";
    spinePreviewEl.style.marginRight = currentBookOrient === "tilt-right" ? `${tiltOffset}px` : "0";
  }
  previewSpineTitleEl.textContent = titleInput.value.trim() || "제목";
  previewSpineAuthorEl.textContent = authorInput.value.trim() || "저자";

  const titleSize = Number(titleSizeInput.value) || 13;
  titleSizeLabelEl.textContent = `${titleSize}px`;
  previewSpineTitleEl.style.fontFamily = TITLE_FONT_FAMILIES[titleFontSelect.value] || TITLE_FONT_FAMILIES.sans;
  previewSpineTitleEl.style.fontSize = `${titleSize}px`;
  previewSpineTitleEl.style.fontWeight = currentTitleBold ? "700" : "400";
  previewSpineTitleEl.style.fontStyle = currentTitleItalic ? "italic" : "normal";
  previewSpineTitleEl.style.color = currentTitleColorAuto ? "" : titleColorInput.value;

  titleBoldBtn.classList.toggle("active", currentTitleBold);
  titleItalicBtn.classList.toggle("active", currentTitleItalic);
  titleColorAutoBtn.classList.toggle("active", currentTitleColorAuto);

  document.querySelectorAll(".swatch-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.title.toLowerCase() === color.toLowerCase());
  });
}

function updateCoverPreview(dataUrl) {
  currentCoverDataUrl = dataUrl || "";
  if (currentCoverDataUrl) {
    coverPreviewImg.src = currentCoverDataUrl;
    coverPreviewImg.classList.remove("hidden");
    coverPlaceholderEl.classList.add("hidden");
    removeCoverBtn.classList.remove("hidden");
  } else {
    coverPreviewImg.src = "";
    coverPreviewImg.classList.add("hidden");
    coverPlaceholderEl.classList.remove("hidden");
    removeCoverBtn.classList.add("hidden");
  }
}

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const maxWidth = 360;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function populateBookRowColSelects(shelfId, selectedRow = "auto", selectedCol = "auto") {
  const shelf = state.shelves.find((s) => s.id === shelfId) || getActiveShelf();
  const rows = Math.max(1, Number(shelf.rows) || 3);
  const cols = Math.max(1, Number(shelf.cols) || 1);

  bookRowSelect.innerHTML = `<option value="auto">자동 빈 칸</option>`;
  for (let r = 0; r < rows; r++) {
    bookRowSelect.innerHTML += `<option value="${r}">${r + 1}단</option>`;
  }

  bookColSelect.innerHTML = `<option value="auto">자동 빈 칸</option>`;
  for (let c = 0; c < cols; c++) {
    bookColSelect.innerHTML += `<option value="${c}">${c + 1}칸</option>`;
  }

  bookRowSelect.value = selectedRow === "auto" ? "auto" : String(Math.min(Number(selectedRow) || 0, rows - 1));
  bookColSelect.value = selectedCol === "auto" ? "auto" : String(Math.min(Number(selectedCol) || 0, cols - 1));
}

function populateShelfSelect(selectedShelfId) {
  bookShelfSelect.innerHTML = "";
  state.shelves.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s.id;
    opt.textContent = s.name;
    bookShelfSelect.appendChild(opt);
  });
  bookShelfSelect.value = selectedShelfId || getActiveShelf().id;
}

bookShelfSelect.addEventListener("change", () => {
  populateBookRowColSelects(bookShelfSelect.value, "auto", "auto");
});

function openMemo(book = null) {
  formErrorEl.classList.add("hidden");
  formErrorEl.textContent = "";
  lookupResultsEl.classList.add("hidden");
  lookupResultsEl.innerHTML = "";
  lookupInput.value = "";

  if (book) {
    editingBookId = book.id;
    titleInput.value = book.title || "";
    authorInput.value = book.author || "";
    publisherInput.value = book.publisher || "";
    recordedDateInput.value = book.recordedDate || getTodayString();
    readDateInput.value = book.readDate || "";
    populateShelfSelect(book.shelfId);
    populateBookRowColSelects(book.shelfId || getActiveShelf().id, book.row ?? 0, book.col ?? 0);
    statusSelect.value = book.status || "completed";
    tagsInput.value = (book.tags || []).join(", ");
    colorInput.value = book.color || BOOK_COLORS[0];
    thicknessInput.value = book.thickness || 44;
    heightInput.value = book.height || 136;
    titleFontSelect.value = book.titleFont || "sans";
    titleSizeInput.value = book.titleSize || 13;
    currentTitleBold = book.titleBold !== false;
    currentTitleItalic = Boolean(book.titleItalic);
    currentTitleColorAuto = !book.titleColor;
    titleColorInput.value = book.titleColor || "#fdfaf5";
    updateStyleUI(book.style || "modern");
    updateOrientUI(book.orientation || "vertical");
    currentPageInput.value = book.currentPage || "";
    totalPageInput.value = book.totalPage || "";
    updateProgressBadge();
    currentRereads = Array.isArray(book.rereads) ? book.rereads.map((r) => ({ ...r })) : [];
    renderRereads();
    quotesInput.value = book.quotes || "";
    thoughtsInput.value = book.thoughts || "";
    summaryInput.value = book.summary || "";
    updateStarUI(book.rating || 0);
    updateCoverPreview(book.coverImage || "");
    deleteBtn.classList.remove("hidden");
  } else {
    editingBookId = null;
    memoForm.reset();
    recordedDateInput.value = getTodayString();
    populateShelfSelect(getActiveShelf().id);
    populateBookRowColSelects(getActiveShelf().id, "auto", "auto");
    statusSelect.value = "completed";
    colorInput.value = BOOK_COLORS[state.books.length % BOOK_COLORS.length];
    thicknessInput.value = 44;
    heightInput.value = 136;
    titleFontSelect.value = "sans";
    titleSizeInput.value = 13;
    currentTitleBold = true;
    currentTitleItalic = false;
    currentTitleColorAuto = true;
    titleColorInput.value = "#fdfaf5";
    updateStyleUI("modern");
    updateOrientUI("vertical");
    currentPageInput.value = "";
    totalPageInput.value = "";
    updateProgressBadge();
    currentRereads = [];
    renderRereads();
    updateStarUI(0);
    updateCoverPreview("");
    deleteBtn.classList.add("hidden");
  }

  updateSpinePreview();
  bookshelfView.classList.add("hidden");
  memoView.classList.remove("hidden");
  titleInput.focus();
}

function closeMemo() {
  memoView.classList.add("hidden");
  bookshelfView.classList.remove("hidden");
}

// 도서 검색 API 설정 및 통합 검색
let apiConfig = loadApiConfig();

function loadApiConfig() {
  try {
    const raw = localStorage.getItem(API_CONFIG_KEY);
    return raw ? JSON.parse(raw) : { provider: "auto", kakaoKey: "", aladinKey: "" };
  } catch {
    return { provider: "auto", kakaoKey: "", aladinKey: "" };
  }
}

function saveApiConfig() {
  localStorage.setItem(API_CONFIG_KEY, JSON.stringify(apiConfig));
}

function syncApiSettingsUI() {
  apiProviderSelect.value = apiConfig.provider || "auto";
  if (apiConfig.provider === "kakao") {
    apiKeyFieldEl.classList.remove("hidden");
    apiKeyLabelEl.textContent = "카카오 REST API 키";
    apiKeyInput.value = apiConfig.kakaoKey || "";
  } else if (apiConfig.provider === "aladin") {
    apiKeyFieldEl.classList.remove("hidden");
    apiKeyLabelEl.textContent = "알라딘 TTBKey";
    apiKeyInput.value = apiConfig.aladinKey || "";
  } else {
    apiKeyFieldEl.classList.add("hidden");
    apiKeyInput.value = "";
  }
}

toggleApiSettingsBtn.addEventListener("click", () => {
  apiSettingsPanelEl.classList.toggle("hidden");
  syncApiSettingsUI();
});

apiProviderSelect.addEventListener("change", () => {
  apiConfig.provider = apiProviderSelect.value;
  saveApiConfig();
  syncApiSettingsUI();
});

apiKeyInput.addEventListener("input", () => {
  if (apiConfig.provider === "kakao") apiConfig.kakaoKey = apiKeyInput.value.trim();
  if (apiConfig.provider === "aladin") apiConfig.aladinKey = apiKeyInput.value.trim();
  saveApiConfig();
});

async function searchKakaoBooks(query, key) {
  const res = await fetch(`https://dapi.kakao.com/v3/search/book?query=${encodeURIComponent(query)}&size=8`, {
    headers: { Authorization: `KakaoAK ${key}` },
  });
  if (!res.ok) throw new Error(`Kakao API 오류 (${res.status})`);
  const data = await res.json();
  return (data.documents || []).map((doc) => ({
    title: doc.title || "",
    author: (doc.authors || []).join(", "),
    publisher: doc.publisher || "",
    year: doc.datetime ? doc.datetime.slice(0, 4) : "",
    thumbnail: doc.thumbnail || "",
    description: doc.contents || "",
    source: "카카오 도서",
  }));
}

function searchAladinBooks(query, ttbKey) {
  return new Promise((resolve, reject) => {
    const callbackName = `aladinCb_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    const script = document.createElement("script");
    const timer = setTimeout(() => {
      cleanup();
      reject(new Error("알라딘 API 응답 시간 초과"));
    }, 6000);

    function cleanup() {
      clearTimeout(timer);
      delete window[callbackName];
      if (script.parentNode) script.parentNode.removeChild(script);
    }

    window[callbackName] = (data) => {
      cleanup();
      if (data && data.errorCode) {
        reject(new Error(data.errorMessage || "알라딘 API 오류"));
        return;
      }
      const items = (data && data.item) || [];
      resolve(
        items.map((item) => ({
          title: item.title || "",
          author: item.author || "",
          publisher: item.publisher || "",
          year: item.pubDate ? item.pubDate.slice(0, 4) : "",
          thumbnail: item.cover ? item.cover.replace("http://", "https://") : "",
          description: item.description || "",
          source: "알라딘",
        }))
      );
    };

    script.onerror = () => {
      cleanup();
      reject(new Error("알라딘 API 연결 실패"));
    };

    script.src = `https://www.aladin.co.kr/ttb/api/ItemSearch.aspx?ttbkey=${encodeURIComponent(ttbKey)}&Query=${encodeURIComponent(query)}&QueryType=Keyword&MaxResults=8&start=1&SearchTarget=Book&Cover=Big&output=js&Version=20131101&callback=${callbackName}`;
    document.body.appendChild(script);
  });
}

async function searchGoogleBooks(query) {
  const res = await fetch(
    `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=8&orderBy=relevance`
  );
  if (!res.ok) throw new Error("Google Books 오류");
  const data = await res.json();
  return (data.items || []).map((item) => {
    const info = item.volumeInfo || {};
    const thumb = info.imageLinks ? (info.imageLinks.thumbnail || info.imageLinks.smallThumbnail || "") : "";
    return {
      title: info.title || "",
      author: (info.authors || []).join(", "),
      publisher: info.publisher || "",
      year: info.publishedDate ? info.publishedDate.slice(0, 4) : "",
      thumbnail: thumb.replace("http://", "https://"),
      description: info.description || "",
      source: "Google Books",
    };
  });
}

async function searchBookInfo() {
  const query = lookupInput.value.trim();
  if (!query) return;

  lookupStatusEl.textContent = "도서 정보를 검색하고 있습니다...";
  lookupStatusEl.classList.remove("hidden");
  lookupResultsEl.classList.add("hidden");
  lookupResultsEl.innerHTML = "";

  let results = [];
  let usedSource = "";

  try {
    if (apiConfig.provider === "kakao") {
      if (!apiConfig.kakaoKey) throw new Error("카카오 REST API 키를 먼저 입력해 주세요.");
      results = await searchKakaoBooks(query, apiConfig.kakaoKey);
      usedSource = "카카오 도서 API";
    } else if (apiConfig.provider === "aladin") {
      if (!apiConfig.aladinKey) throw new Error("알라딘 TTBKey를 먼저 입력해 주세요.");
      results = await searchAladinBooks(query, apiConfig.aladinKey);
      usedSource = "알라딘 Open API";
    } else {
      results = await searchGoogleBooks(query);
      usedSource = "Google Books";
    }
  } catch (err) {
    lookupStatusEl.textContent = `${err.message} (내장 도서 목록에서 검색합니다)`;
  }

  // 내장 한국어 도서 카탈로그 병합 (오프라인 또는 기본 검색 보강)
  const q = query.toLowerCase();
  const localMatches = SAMPLE_CATALOG.filter(
    (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
  ).map((b) => ({ ...b, thumbnail: "", source: "내장 추천 DB" }));

  const seen = new Set(results.map((r) => `${r.title}|${r.author}`.toLowerCase()));
  localMatches.forEach((m) => {
    const key = `${m.title}|${m.author}`.toLowerCase();
    if (!seen.has(key)) results.push(m);
  });

  if (usedSource && results.length > 0) {
    lookupStatusEl.textContent = `${usedSource} 외 ${results.length}건의 검색 결과`;
  }

  lookupResultsEl.classList.remove("hidden");
  if (results.length === 0) {
    lookupResultsEl.innerHTML = `<div class="lookup-item"><span>검색 결과가 없습니다. 직접 입력하거나 API 연동 설정에서 카카오/알라딘 키를 연결해 보세요.</span></div>`;
    return;
  }

  results.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lookup-item";
    btn.innerHTML = `
      ${item.thumbnail ? `<img class="lookup-thumb" src="${escapeHtml(item.thumbnail)}" alt="" />` : `<div class="lookup-thumb">표지<br/>없음</div>`}
      <div class="lookup-info">
        <strong>${escapeHtml(item.title)}</strong>
        <span>${escapeHtml(item.author || "저자 미상")} · ${escapeHtml(item.publisher || "출판사 미상")}${item.year ? ` (${escapeHtml(item.year)})` : ""} · ${escapeHtml(item.source || "")}</span>
        ${item.description ? `<span class="lookup-desc">${escapeHtml(item.description)}</span>` : ""}
      </div>
    `;
    btn.addEventListener("click", () => {
      titleInput.value = item.title;
      authorInput.value = item.author;
      publisherInput.value = item.publisher;
      if (item.thumbnail) {
        updateCoverPreview(item.thumbnail);
      }
      if (item.description && !summaryInput.value.trim()) {
        summaryInput.value = item.description;
      }
      updateSpinePreview();
      lookupResultsEl.classList.add("hidden");
      lookupStatusEl.classList.add("hidden");
      showToast("도서 정보를 자동으로 채웠습니다.");
    });
    lookupResultsEl.appendChild(btn);
  });
}

// JSON / Markdown 백업
function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

exportJsonBtn.addEventListener("click", () => {
  const payload = { version: 2, ...state };
  downloadFile(`reading-log-${getTodayString()}.json`, JSON.stringify(payload, null, 2), "application/json");
  showToast("JSON 백업 파일을 내보냈습니다.");
});

exportMdBtn.addEventListener("click", () => {
  const statusMap = { completed: "완독", reading: "읽는 중", wishlist: "읽고 싶은 책" };
  const shelfMap = Object.fromEntries(state.shelves.map((s) => [s.id, s.name]));
  const md = state.books
    .map((b) => {
      const lines = [
        `# ${b.title}`,
        `- 책장: ${shelfMap[b.shelfId] || "나의 책장"}`,
        `- 저자: ${b.author || "-"}`,
        `- 출판사: ${b.publisher || "-"}`,
        `- 상태: ${statusMap[b.status] || "완독"}${b.rating ? ` (★${b.rating})` : ""}`,
        `- 기록일: ${b.recordedDate || "-"} / 읽은 날짜: ${b.readDate || "-"}`,
        b.tags && b.tags.length ? `- 태그: ${b.tags.map((t) => `#${t}`).join(" ")}` : "",
        "",
        b.quotes ? `## 인상깊은 문장\n> ${b.quotes.replace(/\n/g, "\n> ")}\n` : "",
        b.thoughts ? `## 감상\n${b.thoughts}\n` : "",
        b.summary ? `## 줄거리\n${b.summary}\n` : "",
        "---",
      ];
      return lines.filter(Boolean).join("\n");
    })
    .join("\n\n");

  downloadFile(`reading-log-${getTodayString()}.md`, md || "# 독서 기록\n\n기록된 책이 없습니다.", "text/markdown");
  showToast("마크다운 문서를 내보냈습니다.");
});

importJsonInput.addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const text = await file.text();
    const imported = JSON.parse(text);
    if (Array.isArray(imported)) {
      const defaultShelf = createDefaultShelf();
      state = {
        activeShelfId: defaultShelf.id,
        shelves: [defaultShelf],
        books: imported.map((b, idx) => ({ ...b, shelfId: defaultShelf.id, row: 0, col: 0, order: idx })),
      };
    } else if (imported && Array.isArray(imported.shelves) && Array.isArray(imported.books)) {
      state = {
        activeShelfId: imported.activeShelfId || imported.shelves[0].id,
        shelves: imported.shelves,
        books: imported.books,
      };
    } else {
      throw new Error("Invalid format");
    }
    saveWorkspace();
    renderMainView();
    showToast(`${state.books.length}권의 독서 기록을 불러왔습니다.`);
  } catch {
    showToast("올바른 JSON 백업 파일이 아닙니다.");
  } finally {
    importJsonInput.value = "";
  }
});

// 이벤트 바인딩
addBookBtn.addEventListener("click", () => openMemo());
cancelBtn.addEventListener("click", closeMemo);

function setActiveTab(tab) {
  activeTab = tab;
  tabShelfBtn.classList.toggle("active", tab === "shelf");
  tabCoversBtn.classList.toggle("active", tab === "covers");
  tabQuotesBtn.classList.toggle("active", tab === "quotes");
  tabStatsBtn.classList.toggle("active", tab === "stats");
  renderMainView();
}

tabShelfBtn.addEventListener("click", () => setActiveTab("shelf"));
tabCoversBtn.addEventListener("click", () => setActiveTab("covers"));
tabQuotesBtn.addEventListener("click", () => setActiveTab("quotes"));
tabStatsBtn.addEventListener("click", () => setActiveTab("stats"));

searchInput.addEventListener("input", renderMainView);

statusFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeStatusFilter = btn.dataset.status;
    statusFilterBtns.forEach((b) => b.classList.toggle("active", b === btn));
    renderMainView();
  });
});

lookupBtn.addEventListener("click", searchBookInfo);
lookupInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    searchBookInfo();
  }
});

titleInput.addEventListener("input", updateSpinePreview);
authorInput.addEventListener("input", updateSpinePreview);
colorInput.addEventListener("input", updateSpinePreview);
thicknessInput.addEventListener("input", updateSpinePreview);
heightInput.addEventListener("input", updateSpinePreview);
titleFontSelect.addEventListener("change", updateSpinePreview);
titleSizeInput.addEventListener("input", updateSpinePreview);

titleBoldBtn.addEventListener("click", () => {
  currentTitleBold = !currentTitleBold;
  updateSpinePreview();
});

titleItalicBtn.addEventListener("click", () => {
  currentTitleItalic = !currentTitleItalic;
  updateSpinePreview();
});

titleColorAutoBtn.addEventListener("click", () => {
  currentTitleColorAuto = true;
  updateSpinePreview();
});

titleColorInput.addEventListener("input", () => {
  currentTitleColorAuto = false;
  updateSpinePreview();
});

const STYLE_DEFAULT_COLORS = {
  modern: "#6b3e2e",
  hardcover: "#2f4138",
  scroll: "#8c3b2b",
  thread: "#364f6b",
  parchment: "#c9b38c",
  papyrus: "#b89048",
};

styleBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const nextStyle = btn.dataset.style;
    updateStyleUI(nextStyle);
    if (!editingBookId && STYLE_DEFAULT_COLORS[nextStyle]) {
      colorInput.value = STYLE_DEFAULT_COLORS[nextStyle];
    }
    updateSpinePreview();
  });
});

orientBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    updateOrientUI(btn.dataset.orient);
    updateSpinePreview();
  });
});

currentPageInput.addEventListener("input", updateProgressBadge);
totalPageInput.addEventListener("input", updateProgressBadge);

addRereadBtn.addEventListener("click", () => {
  currentRereads.push({ date: getTodayString(), note: "" });
  renderRereads();
});

starBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const clicked = Number(btn.dataset.value);
    updateStarUI(currentRating === clicked ? 0 : clicked);
  });
});

coverInput.addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const compressed = await compressImageFile(file);
    updateCoverPreview(compressed);
    showToast("표지 이미지가 등록되었습니다.");
  } catch {
    showToast("이미지를 불러오는 데 실패했습니다.");
  } finally {
    coverInput.value = "";
  }
});

removeCoverBtn.addEventListener("click", () => updateCoverPreview(""));

deleteBtn.addEventListener("click", () => {
  if (!editingBookId) return;
  state.books = state.books.filter((b) => b.id !== editingBookId);
  saveWorkspace();
  renderMainView();
  closeMemo();
  showToast("독서 기록을 삭제했습니다.");
});

memoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  if (!title) {
    formErrorEl.textContent = "책 제목을 입력해 주세요.";
    formErrorEl.classList.remove("hidden");
    titleInput.focus();
    return;
  }

  const targetShelfId = bookShelfSelect.value || getActiveShelf().id;
  const targetShelf = state.shelves.find((s) => s.id === targetShelfId) || getActiveShelf();
  const existing = editingBookId ? state.books.find((b) => b.id === editingBookId) : null;

  const draftEntry = {
    id: editingBookId || `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    shelfId: targetShelfId,
    title,
    author: authorInput.value.trim(),
    publisher: publisherInput.value.trim(),
    recordedDate: recordedDateInput.value,
    readDate: readDateInput.value,
    status: statusSelect.value,
    rating: currentRating,
    tags: parseTags(tagsInput.value),
    style: currentBookStyle,
    orientation: currentBookOrient,
    currentPage: Math.max(0, Number(currentPageInput.value) || 0),
    totalPage: Math.max(0, Number(totalPageInput.value) || 0),
    rereads: currentRereads.filter((r) => r.date || r.note.trim()),
    color: colorInput.value,
    thickness: Number(thicknessInput.value) || 44,
    height: Number(heightInput.value) || 136,
    titleFont: titleFontSelect.value,
    titleSize: Number(titleSizeInput.value) || 13,
    titleBold: currentTitleBold,
    titleItalic: currentTitleItalic,
    titleColor: currentTitleColorAuto ? "" : titleColorInput.value,
    coverImage: currentCoverDataUrl,
    quotes: quotesInput.value.trim(),
    thoughts: thoughtsInput.value.trim(),
    summary: summaryInput.value.trim(),
  };

  const autoSlot = findFirstAvailableSlot(targetShelf, draftEntry);
  const chosenRow = bookRowSelect.value === "auto" ? (existing ? existing.row ?? 0 : autoSlot.row) : Number(bookRowSelect.value);
  const chosenCol = bookColSelect.value === "auto" ? (existing ? existing.col ?? 0 : autoSlot.col) : Number(bookColSelect.value);

  const entry = {
    ...draftEntry,
    row: chosenRow,
    col: chosenCol,
    order: existing ? existing.order ?? 0 : state.books.length,
  };

  if (editingBookId) {
    const idx = state.books.findIndex((b) => b.id === editingBookId);
    if (idx !== -1) state.books[idx] = entry;
  } else {
    state.books.push(entry);
  }

  state.activeShelfId = targetShelfId;
  saveWorkspace();
  renderMainView();
  closeMemo();
  showToast(editingBookId ? "독서 기록을 수정했습니다." : "책장에 새 책을 꽂았습니다.");
});

function applyPageBgColor(color) {
  const hex = color || "#f5efe6";
  document.documentElement.style.setProperty("--bg-page", hex);
  bgColorDotEl.style.backgroundColor = hex;
  pageBgInput.value = hex;

  const isLightText = getContrastTextColor(hex) !== "#2d241e";
  document.documentElement.style.setProperty("--page-ink", isLightText ? "#f7f3ec" : "#2d241e");
  document.documentElement.style.setProperty("--page-ink-muted", isLightText ? "#c9bfb5" : "#6f6257");

  document.querySelectorAll(".bg-preset-swatch").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.color.toLowerCase() === hex.toLowerCase());
  });
}

function initPageBgPicker() {
  bgPresetsEl.innerHTML = "";
  PAGE_BG_PRESETS.forEach((preset) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bg-preset-swatch";
    btn.style.backgroundColor = preset.color;
    btn.dataset.color = preset.color;
    btn.title = preset.name;
    btn.addEventListener("click", () => {
      state.pageBgColor = preset.color;
      saveWorkspace();
      applyPageBgColor(preset.color);
    });
    bgPresetsEl.appendChild(btn);
  });

  bgPickerBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    bgPopoverEl.classList.toggle("hidden");
  });

  bgPopoverEl.addEventListener("click", (e) => e.stopPropagation());

  document.addEventListener("click", () => {
    bgPopoverEl.classList.add("hidden");
  });

  pageBgInput.addEventListener("input", () => {
    state.pageBgColor = pageBgInput.value;
    saveWorkspace();
    applyPageBgColor(pageBgInput.value);
  });

  applyPageBgColor(state.pageBgColor || "#f5efe6");
}

namuwikiBtn.addEventListener("click", () => {
  const query = titleInput.value.trim() || lookupInput.value.trim();
  if (!query) {
    showToast("검색할 책 제목을 먼저 입력해 주세요.");
    titleInput.focus();
    return;
  }
  const url = `https://namu.wiki/Search?q=${encodeURIComponent(query)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

let editingPropId = null;
let selectedPropType = "plant";
let selectedPropPlace = "inside";

function updatePropPlaceUI(place) {
  selectedPropPlace = place === "top" ? "top" : "inside";
  propPlaceBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.place === selectedPropPlace);
  });
  propSlotGridEl.classList.toggle("hidden", selectedPropPlace === "top");
}

function populatePropRowColSelects(shelf, selectedRow = 0, selectedCol = 0) {
  const rows = Math.max(1, Number(shelf.rows) || 3);
  const cols = Math.max(1, Number(shelf.cols) || 1);
  propRowSelect.innerHTML = "";
  for (let r = 0; r < rows; r++) propRowSelect.innerHTML += `<option value="${r}">${r + 1}단</option>`;
  propColSelect.innerHTML = "";
  for (let c = 0; c < cols; c++) propColSelect.innerHTML += `<option value="${c}">${c + 1}칸</option>`;
  propRowSelect.value = String(Math.min(Math.max(0, Number(selectedRow) || 0), rows - 1));
  propColSelect.value = String(Math.min(Math.max(0, Number(selectedCol) || 0), cols - 1));
}

function updatePropPreview() {
  const found = ALL_PROPS.find((p) => p.type === selectedPropType) || ALL_PROPS[0];
  const size = Number(propSizeInput.value) || 42;
  const label = size <= 34 ? "작음" : size >= 58 ? "큼" : "보통";

  propSizeValEl.textContent = `${label} (${size}px)`;
  propXValEl.textContent = `${propXInput.value}%`;
  propYValEl.textContent = `${propYInput.value}px`;
  propPreviewIconEl.textContent = found.icon;
  propPreviewIconEl.style.fontSize = `${size}px`;

  document.querySelectorAll(".prop-option-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.propType === selectedPropType);
  });
}

function openPropModal(prop = null) {
  const shelf = prop
    ? state.shelves.find((s) => s.id === prop.shelfId) || getActiveShelf()
    : getActiveShelf();

  if (prop) {
    editingPropId = prop.id;
    selectedPropType = prop.type || "plant";
    propSizeInput.value = prop.size || 42;
    propXInput.value = typeof prop.freeX === "number" ? prop.freeX : 82;
    propYInput.value = Number(prop.freeY) || 0;
    populatePropRowColSelects(shelf, prop.row === -1 ? 0 : prop.row ?? 0, prop.col ?? 0);
    updatePropPlaceUI(prop.row === -1 ? "top" : "inside");
    propModalTitleEl.textContent = "소품 크기 · 위치 수정";
    deletePropBtn.classList.remove("hidden");
  } else {
    editingPropId = null;
    selectedPropType = "plant";
    propSizeInput.value = 42;
    propXInput.value = 82;
    propYInput.value = 0;
    populatePropRowColSelects(shelf, 0, 0);
    updatePropPlaceUI("inside");
    propModalTitleEl.textContent = "책장 소품 놓기";
    deletePropBtn.classList.add("hidden");
  }
  updatePropPreview();
  propModalEl.classList.remove("hidden");
}

function closePropModal() {
  propModalEl.classList.add("hidden");
}

function initPropPicker() {
  const renderGroup = (container, items) => {
    container.innerHTML = "";
    items.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "prop-option-btn";
      btn.dataset.propType = p.type;
      btn.innerHTML = `<span>${p.icon}</span><span>${p.name}</span>`;
      btn.addEventListener("click", () => {
        selectedPropType = p.type;
        updatePropPreview();
      });
      container.appendChild(btn);
    });
  };

  renderGroup(plantOptionsEl, PLANT_PROPS);
  renderGroup(otherPropOptionsEl, OTHER_PROPS);

  addPropBtn.addEventListener("click", () => openPropModal(null));
  closePropModalBtn.addEventListener("click", closePropModal);
  propSizeInput.addEventListener("input", updatePropPreview);
  propXInput.addEventListener("input", updatePropPreview);
  propYInput.addEventListener("input", updatePropPreview);
  propPlaceBtns.forEach((btn) => {
    btn.addEventListener("click", () => updatePropPlaceUI(btn.dataset.place));
  });

  deletePropBtn.addEventListener("click", () => {
    if (!editingPropId) return;
    state.props = (state.props || []).filter((p) => p.id !== editingPropId);
    saveWorkspace();
    renderMainView();
    closePropModal();
    showToast("소품을 치웠습니다.");
  });

  propForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!state.props) state.props = [];
    const found = ALL_PROPS.find((p) => p.type === selectedPropType) || ALL_PROPS[0];
    const size = Number(propSizeInput.value) || 42;
    const targetRow = selectedPropPlace === "top" ? -1 : Number(propRowSelect.value) || 0;
    const targetCol = selectedPropPlace === "top" ? 0 : Number(propColSelect.value) || 0;
    const freeX = Number(propXInput.value) || 82;
    const freeY = targetRow === -1 ? 0 : Number(propYInput.value) || 0;

    if (editingPropId) {
      const target = state.props.find((p) => p.id === editingPropId);
      if (target) {
        target.type = found.type;
        target.name = found.name;
        target.icon = found.icon;
        target.size = size;
        target.row = targetRow;
        target.col = targetCol;
        target.freeX = freeX;
        target.freeY = freeY;
      }
      showToast("소품 설정을 수정했습니다.");
    } else {
      const shelf = getActiveShelf();
      state.props.push({
        id: `prop-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type: found.type,
        name: found.name,
        icon: found.icon,
        size,
        freeX,
        freeY,
        shelfId: shelf.id,
        row: targetRow,
        col: targetCol,
        order: state.books.length + state.props.length,
      });
      showToast(`"${found.name}" 소품을 ${selectedPropPlace === "top" ? "책장 위에" : "책장에"} 놓았습니다.`);
    }

    saveWorkspace();
    renderMainView();
    closePropModal();
  });
}

function applyWeatherEffect(effectId) {
  const found = ALL_WEATHER_EFFECTS.find((item) => item.id === effectId);
  const mode = found ? found.id : "none";
  weatherOverlayEl.innerHTML = "";

  weatherBtnLabelEl.textContent = found ? found.label : "배경 효과";
  document.querySelectorAll(".weather-opt-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.weather === mode);
  });

  if (!found) return;

  const count = found.count || 22;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "weather-particle";
    p.textContent = found.symbols[i % found.symbols.length];
    p.style.left = `${Math.random() * 100}%`;
    p.style.fontSize = `${found.isSnow ? 12 + Math.random() * 12 : 16 + Math.random() * 14}px`;
    p.style.animationDuration = `${6 + Math.random() * 7}s`;
    p.style.animationDelay = `${-Math.random() * 12}s`;
    p.style.setProperty("--drift", `${(Math.random() - 0.5) * 140}px`);
    p.style.setProperty("--spin", `${found.isSnow ? 180 : 360 + Math.random() * 360}deg`);
    if (found.isSnow) p.style.color = "#ffffff";
    weatherOverlayEl.appendChild(p);
  }
}

function renderStickers() {
  stickerLayerEl.innerHTML = "";
  (state.stickers || []).forEach((st) => {
    const wrap = document.createElement("div");
    wrap.className = "bg-sticker";
    wrap.style.left = `${st.x}%`;
    wrap.style.top = `${st.y}%`;

    const emojiEl = document.createElement("span");
    emojiEl.className = "bg-sticker-emoji";
    emojiEl.textContent = st.emoji;
    emojiEl.style.fontSize = `${st.size || 46}px`;
    emojiEl.style.transform = `rotate(${st.rotate || 0}deg)`;

    const ctrls = document.createElement("div");
    ctrls.className = "bg-sticker-controls";
    ctrls.innerHTML = `
      <button type="button" class="bg-sticker-ctrl-btn" data-act="smaller" title="작게">-</button>
      <button type="button" class="bg-sticker-ctrl-btn" data-act="bigger" title="크게">+</button>
      <button type="button" class="bg-sticker-ctrl-btn" data-act="rotate" title="회전">↻</button>
      <button type="button" class="bg-sticker-ctrl-btn danger" data-act="remove" title="떼기">×</button>
    `;

    ctrls.addEventListener("click", (e) => {
      e.stopPropagation();
      const act = e.target.dataset.act;
      if (!act) return;
      if (act === "smaller") st.size = Math.max(20, (st.size || 46) - 8);
      if (act === "bigger") st.size = Math.min(130, (st.size || 46) + 8);
      if (act === "rotate") st.rotate = ((st.rotate || 0) + 25) % 360;
      if (act === "remove") state.stickers = state.stickers.filter((s) => s.id !== st.id);
      saveWorkspace();
      renderStickers();
    });

    // 자유로운 포인터 드래그 이동 및 모바일 탭 선택
    wrap.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".bg-sticker-controls")) return;
      e.preventDefault();
      wrap.setPointerCapture(e.pointerId);
      let moved = false;

      const onMove = (ev) => {
        moved = true;
        st.x = Math.max(2, Math.min(98, (ev.clientX / window.innerWidth) * 100));
        st.y = Math.max(3, Math.min(97, (ev.clientY / window.innerHeight) * 100));
        wrap.style.left = `${st.x}%`;
        wrap.style.top = `${st.y}%`;
      };

      const onUp = () => {
        wrap.removeEventListener("pointermove", onMove);
        wrap.removeEventListener("pointerup", onUp);
        if (moved) {
          saveWorkspace();
        } else {
          const wasSelected = wrap.classList.contains("is-selected");
          document.querySelectorAll(".bg-sticker.is-selected").forEach((n) => n.classList.remove("is-selected"));
          if (!wasSelected) wrap.classList.add("is-selected");
        }
      };

      wrap.addEventListener("pointermove", onMove);
      wrap.addEventListener("pointerup", onUp);
    });

    wrap.appendChild(emojiEl);
    wrap.appendChild(ctrls);
    stickerLayerEl.appendChild(wrap);
  });
}

function initWeatherPicker() {
  const renderEffectGroup = (container, items) => {
    container.innerHTML = "";
    items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "weather-opt-btn";
      btn.dataset.weather = item.id;
      btn.textContent = item.label;
      btn.addEventListener("click", () => {
        state.weatherEffect = item.id;
        saveWorkspace();
        applyWeatherEffect(item.id);
      });
      container.appendChild(btn);
    });
  };

  renderEffectGroup(weatherSeasonalEl, WEATHER_EFFECTS.seasonal);
  renderEffectGroup(weatherEmotionEl, WEATHER_EFFECTS.emotion);

  weatherNoneBtn.addEventListener("click", () => {
    state.weatherEffect = "none";
    saveWorkspace();
    applyWeatherEffect("none");
  });

  stickerPaletteEl.innerHTML = "";
  STICKER_EMOJIS.forEach((emoji) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sticker-add-btn";
    btn.textContent = emoji;
    btn.title = `${emoji} 스티커 붙이기`;
    btn.addEventListener("click", () => {
      if (!state.stickers) state.stickers = [];
      state.stickers.push({
        id: `st-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        emoji,
        x: Math.round(15 + Math.random() * 70),
        y: Math.round(20 + Math.random() * 60),
        size: 48,
        rotate: Math.round((Math.random() - 0.5) * 30),
      });
      saveWorkspace();
      renderStickers();
    });
    stickerPaletteEl.appendChild(btn);
  });

  clearStickersBtn.addEventListener("click", () => {
    state.stickers = [];
    saveWorkspace();
    renderStickers();
    showToast("배경 스티커를 모두 떼었습니다.");
  });

  weatherPickerBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    weatherPopoverEl.classList.toggle("hidden");
  });

  weatherPopoverEl.addEventListener("click", (e) => e.stopPropagation());
  document.addEventListener("click", () => {
    weatherPopoverEl.classList.add("hidden");
    document.querySelectorAll(".bg-sticker.is-selected").forEach((n) => n.classList.remove("is-selected"));
  });

  applyWeatherEffect(state.weatherEffect || "none");
  renderStickers();
}

  let detailBookRef = null;

function openBookDetail(book) {
  detailBookRef = book;
  const statusMap = { completed: "완독", reading: "읽는 중", wishlist: "읽고 싶은 책" };
  detailStatusBadgeEl.textContent = statusMap[book.status] || "완독";

  const color = book.color || "#6b3e2e";
  const textColor = getContrastTextColor(color);
  const stars = book.rating ? "★".repeat(book.rating) + "☆".repeat(5 - book.rating) : "별점 없음";
  const pct = book.totalPage > 0 ? Math.min(100, Math.round(((book.currentPage || 0) / book.totalPage) * 100)) : null;

  const coverHtml = book.coverImage
    ? `<img src="${escapeHtml(book.coverImage)}" alt="${escapeHtml(book.title)}" />`
    : `<strong style="font-size:0.95rem">${escapeHtml(book.title)}</strong><span style="font-size:0.75rem;margin-top:6px;opacity:0.85">${escapeHtml(book.author || "")}</span>`;

  const tagsHtml = (book.tags || []).length
    ? `<div class="detail-tags">${book.tags.map((t) => `<span class="detail-tag">#${escapeHtml(t)}</span>`).join("")}</div>`
    : "";

  const rereadsHtml = (book.rereads || []).length
    ? `<div class="detail-section"><h4>재독 기록</h4><p>${book.rereads
        .map((r, i) => `${i + 1}회독 (${r.date || "-"})${r.note ? ` · ${escapeHtml(r.note)}` : ""}`)
        .join("\n")}</p></div>`
    : "";

  detailBodyEl.innerHTML = `
    <div class="detail-top">
      <div class="detail-cover style-${escapeHtml(book.style || "modern")}" style="background:${escapeHtml(color)};color:${textColor}">
        ${coverHtml}
      </div>
      <div class="detail-info">
        <h2 id="detail-title">${escapeHtml(book.title)}</h2>
        <div class="detail-meta-line">${escapeHtml(book.author || "저자 미상")} · ${escapeHtml(book.publisher || "출판사 미상")}</div>
        <div class="detail-meta-line">기록일: ${escapeHtml(book.recordedDate || "-")} / 읽은 날짜: ${escapeHtml(book.readDate || "-")}</div>
        <div class="detail-meta-line">${stars}${pct !== null ? ` · 진행률 ${book.currentPage || 0}/${book.totalPage}p (${pct}%)` : ""}</div>
        ${tagsHtml}
      </div>
    </div>
    ${book.quotes ? `<div class="detail-section"><h4>인상깊은 문장</h4><p>"${escapeHtml(book.quotes)}"</p></div>` : ""}
    ${book.thoughts ? `<div class="detail-section"><h4>감상</h4><p>${escapeHtml(book.thoughts)}</p></div>` : ""}
    ${book.summary ? `<div class="detail-section"><h4>줄거리</h4><p>${escapeHtml(book.summary)}</p></div>` : ""}
    ${rereadsHtml}
  `;

  bookDetailModalEl.classList.remove("hidden");
}

function closeBookDetail() {
  bookDetailModalEl.classList.add("hidden");
}

closeDetailModalBtn.addEventListener("click", closeBookDetail);
detailEditBtn.addEventListener("click", () => {
  if (!detailBookRef) return;
  const target = detailBookRef;
  closeBookDetail();
  openMemo(target);
});
detailNamuwikiBtn.addEventListener("click", () => {
  if (!detailBookRef || !detailBookRef.title) return;
  window.open(`https://namu.wiki/Search?q=${encodeURIComponent(detailBookRef.title)}`, "_blank", "noopener,noreferrer");
});

// 서재 ASMR 사운드 (Web Audio API) + 개인 MP3 업로드 (IndexedDB 저장)
let audioCtx = null;
let currentSoundGain = null;
let activeSoundSource = null;
let crackleTimer = null;
let customAudioEl = null;
let customAudioObjectUrl = null;
let activeCustomTrackId = null;
let customTracks = [];

function openAudioDB() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) return reject(new Error("IndexedDB unavailable"));
    const req = indexedDB.open("alexandria_audio_db", 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("tracks")) {
        db.createObjectStore("tracks", { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function loadCustomTracks() {
  try {
    const db = await openAudioDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction("tracks", "readonly");
      const req = tx.objectStore("tracks").getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

async function saveCustomTrack(track) {
  try {
    const db = await openAudioDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction("tracks", "readwrite");
      tx.objectStore("tracks").put(track);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
  } catch {}
}

async function deleteCustomTrack(id) {
  try {
    const db = await openAudioDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction("tracks", "readwrite");
      tx.objectStore("tracks").delete(id);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
  } catch {}
}

function stopAmbientSound() {
  clearInterval(crackleTimer);
  crackleTimer = null;
  if (activeSoundSource) {
    try {
      activeSoundSource.stop();
    } catch {}
    activeSoundSource = null;
  }
  if (customAudioEl) {
    customAudioEl.pause();
    customAudioEl = null;
  }
  if (customAudioObjectUrl) {
    URL.revokeObjectURL(customAudioObjectUrl);
    customAudioObjectUrl = null;
  }
  activeCustomTrackId = null;
}

function renderCustomSoundList() {
  customSoundListEl.innerHTML = "";
  if (customTracks.length === 0) {
    customSoundListEl.innerHTML = `<span style="font-size:0.74rem;color:var(--ink-muted)">업로드한 MP3가 없습니다.</span>`;
    return;
  }

  customTracks.forEach((track) => {
    const row = document.createElement("div");
    row.className = "custom-sound-item";

    const playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = `custom-sound-play${activeCustomTrackId === track.id ? " active" : ""}`;
    playBtn.textContent = `${activeCustomTrackId === track.id ? "🔊" : "🎵"} ${track.name}`;
    playBtn.title = track.name;
    playBtn.addEventListener("click", () => playCustomTrack(track));

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "custom-sound-del";
    delBtn.textContent = "×";
    delBtn.title = "삭제";
    delBtn.addEventListener("click", async () => {
      if (activeCustomTrackId === track.id) {
        stopAmbientSound();
        soundBtnLabelEl.textContent = "🎧 사운드";
        soundOptBtns.forEach((b) => b.classList.toggle("active", b.dataset.sound === "none"));
      }
      await deleteCustomTrack(track.id);
      customTracks = customTracks.filter((t) => t.id !== track.id);
      renderCustomSoundList();
    });

    row.appendChild(playBtn);
    row.appendChild(delBtn);
    customSoundListEl.appendChild(row);
  });
}

function playCustomTrack(track) {
  stopAmbientSound();
  activeCustomTrackId = track.id;
  soundOptBtns.forEach((btn) => btn.classList.remove("active"));
  soundBtnLabelEl.textContent = `🎵 ${track.name.slice(0, 8)}${track.name.length > 8 ? "…" : ""}`;

  customAudioObjectUrl = URL.createObjectURL(track.blob);
  customAudioEl = new Audio(customAudioObjectUrl);
  customAudioEl.loop = true;
  customAudioEl.volume = Number(soundVolumeInput.value) || 0.35;
  customAudioEl.play().catch(() => {
    showToast("오디오를 재생할 수 없습니다.");
  });
  renderCustomSoundList();
}

function startAmbientSound(mode) {
  stopAmbientSound();
  renderCustomSoundList();
  const labels = { none: "🎧 사운드", rain: "🌧️ 빗소리", fire: "🔥 장작불", library: "📚 도서관" };
  soundBtnLabelEl.textContent = labels[mode] || "🎧 사운드";
  soundOptBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.sound === mode));

  if (mode === "none") return;

  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) {
    showToast("이 브라우저는 오디오 재생을 지원하지 않습니다.");
    return;
  }
  if (!audioCtx) audioCtx = new AudioContext();
  if (audioCtx.state === "suspended") audioCtx.resume();

  const bufferSize = audioCtx.sampleRate * 3;
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    lastOut = (lastOut + 0.04 * white) / 1.04;
    data[i] = lastOut * 3.2;
  }

  const noise = audioCtx.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;

  const filter = audioCtx.createBiquadFilter();
  if (mode === "rain") {
    filter.type = "bandpass";
    filter.frequency.value = 900;
    filter.Q.value = 0.7;
  } else if (mode === "fire") {
    filter.type = "lowpass";
    filter.frequency.value = 320;
    crackleTimer = setInterval(() => {
      if (!audioCtx || !currentSoundGain) return;
      if (Math.random() > 0.45) return;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.value = 1200 + Math.random() * 2200;
      g.gain.setValueAtTime(0.06, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
      osc.connect(g).connect(currentSoundGain);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.05);
    }, 240);
  } else {
    filter.type = "lowpass";
    filter.frequency.value = 520;
  }

  currentSoundGain = audioCtx.createGain();
  currentSoundGain.gain.value = Number(soundVolumeInput.value) || 0.35;

  noise.connect(filter).connect(currentSoundGain).connect(audioCtx.destination);
  noise.start();
  activeSoundSource = noise;
}

async function initSoundPicker() {
  soundPickerBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    soundPopoverEl.classList.toggle("hidden");
  });
  soundPopoverEl.addEventListener("click", (e) => e.stopPropagation());
  document.addEventListener("click", () => soundPopoverEl.classList.add("hidden"));

  soundOptBtns.forEach((btn) => {
    btn.addEventListener("click", () => startAmbientSound(btn.dataset.sound));
  });

  soundVolumeInput.addEventListener("input", () => {
    const vol = Number(soundVolumeInput.value);
    if (currentSoundGain) currentSoundGain.gain.value = vol;
    if (customAudioEl) customAudioEl.volume = vol;
  });

  soundUploadInput.addEventListener("change", async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    for (const file of files) {
      const track = {
        id: `trk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: file.name.replace(/\.[^/.]+$/, ""),
        blob: file,
      };
      await saveCustomTrack(track);
      customTracks.push(track);
    }
    renderCustomSoundList();
    playCustomTrack(customTracks[customTracks.length - 1]);
    soundUploadInput.value = "";
    showToast(`${files.length}개의 음악을 추가했습니다.`);
  });

  customTracks = await loadCustomTracks();
  renderCustomSoundList();
}

function initWelcomeScreen() {
  if (state.nickname) {
    nicknameInput.value = state.nickname;
    userGreetingEl.textContent = `${state.nickname}님의 서재`;
  }

  nicknameForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nick = nicknameInput.value.trim();
    if (!nick) {
      welcomeErrorEl.textContent = "닉네임을 입력해 주세요.";
      welcomeErrorEl.classList.remove("hidden");
      nicknameInput.focus();
      return;
    }

    welcomeErrorEl.classList.add("hidden");
    await tryLoadFromCloud(nick);
    state.nickname = nick;
    saveWorkspace();
    userGreetingEl.textContent = `${nick}님의 서재`;

    welcomeView.classList.add("hidden");
    bookshelfView.classList.remove("hidden");
    renderMainView();
  });

  backWelcomeBtn.addEventListener("click", () => {
    bookshelfView.classList.add("hidden");
    welcomeView.classList.remove("hidden");
    nicknameInput.focus();
  });
}

window.addEventListener("resize", () => {
  if (activeTab === "shelf" && !bookshelfView.classList.contains("hidden")) {
    renderMainView();
  }
});

initSwatches();
initShelfThemes();
initPageBgPicker();
initPropPicker();
initWeatherPicker();
initSoundPicker();
initWelcomeScreen();
renderMainView();
