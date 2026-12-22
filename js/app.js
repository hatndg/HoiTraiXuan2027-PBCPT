/* ==========================================================
   HỘI TRẠI XUÂN 2027 – THPT PHAN BỘI CHÂU - PHAN THIẾT
   Main Application Logic (Vanilla JS · Zero Dependencies)
   ========================================================== */

(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const state = {
    activeTab: 'lich-trinh',
    scheduleSession: 'all',
    videos: [],
    videoQuery: '',
    videoLoaded: false,
    videoLoading: false,
    mapFilter: 'all',
    mapQuery: '',
    mapScale: 1,
    mapTx: 0,
    mapTy: 0,
    teamQuery: '',
    busQuery: ''
  };

  /* ---------------- UTILITIES ---------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function norm(str) {
    return String(str ?? '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  function normClass(cls) {
    return String(cls ?? '').toUpperCase().replace(/\s+/g, '');
  }

  function findClusterByClass(cls) {
    const key = normClass(cls);
    return window.CLUSTERS_DATA.find((c) => c.classes.some((x) => normClass(x) === key)) || null;
  }

  function findBusByClass(cls) {
    const key = normClass(cls);
    return window.BUS_SCHEDULE.find((b) => b.classes.some((c) => normClass(c) === key)) || null;
  }

  async function copyText(text, okMsg = 'Đã sao chép vào bộ nhớ tạm') {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(okMsg);
    } catch {
      showToast('Không thể sao chép tự động — hãy chọn và chép thủ công');
    }
  }

  /* ---------------- TOAST SYSTEM ---------------- */
  function showToast(message) {
    const host = $('#toastHost');
    if (!host) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    host.appendChild(el);
    requestAnimationFrame(() => el.classList.add('is-show'));
    setTimeout(() => {
      el.classList.remove('is-show');
      setTimeout(() => el.remove(), 320);
    }, 2400);
  }

  /* ---------------- BOTTOM SHEET SYSTEM ---------------- */
  let sheetCloseTimer = null;

  function openSheet(title, htmlOrNode) {
    const backdrop = $('#sheetBackdrop');
    const sheet = $('#bottomSheet');
    const titleEl = $('#sheetTitle');
    const content = $('#sheetContent');

    clearTimeout(sheetCloseTimer);
    titleEl.textContent = title;
    content.innerHTML = '';
    if (typeof htmlOrNode === 'string') {
      content.innerHTML = htmlOrNode;
    } else if (htmlOrNode) {
      content.appendChild(htmlOrNode);
    }

    backdrop.hidden = false;
    sheet.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      sheet.classList.add('is-open');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeSheet() {
    const backdrop = $('#sheetBackdrop');
    const sheet = $('#bottomSheet');
    backdrop.classList.remove('is-open');
    sheet.classList.remove('is-open');
    document.body.style.overflow = '';
    sheetCloseTimer = setTimeout(() => {
      backdrop.hidden = true;
      sheet.hidden = true;
    }, 360);
  }

  function initSheet() {
    $('#sheetCloseBtn').addEventListener('click', closeSheet);
    $('#sheetBackdrop').addEventListener('click', closeSheet);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !$('#bottomSheet').hidden) closeSheet();
    });
  }

  /* ---------------- TABS WITH SLIDING PILL & PUSH-IN/OUT ---------------- */
  function updateTabIndicator(tabId) {
    const btns = $$('#tabNav .tab-btn');
    const idx = Math.max(0, btns.findIndex((b) => b.dataset.tab === tabId));
    const indicator = $('#tabIndicator');
    indicator.style.transform = `translateX(${idx * 100}%)`;
  }

  function switchTab(tabId) {
    if (tabId === state.activeTab) return;
    const prevPanel = $(`.tab-panel[data-panel="${state.activeTab}"]`);
    const nextPanel = $(`.tab-panel[data-panel="${tabId}"]`);
    if (!nextPanel) return;

    state.activeTab = tabId;
    $$('#tabNav .tab-btn').forEach((btn) => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    updateTabIndicator(tabId);

    if (prevPanel) {
      prevPanel.classList.remove('is-entering');
      prevPanel.classList.add('is-leaving');
      setTimeout(() => {
        prevPanel.classList.remove('is-active', 'is-leaving');
        prevPanel.hidden = true;
      }, 160);
    }

    setTimeout(() => {
      nextPanel.hidden = false;
      nextPanel.classList.add('is-active', 'is-entering');
      setTimeout(() => nextPanel.classList.remove('is-entering'), 300);
      if (tabId === 'video' && !state.videoLoaded && !state.videoLoading) {
        fetchVideos(false);
      }
    }, 100);
  }

  function initTabs() {
    $$('#tabNav .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
    updateTabIndicator(state.activeTab);
  }

  /* ---------------- TAB 1: LỊCH TRÌNH 2027 ---------------- */
  function renderSchedule() {
    const host = $('#scheduleList');
    const blocks = window.SCHEDULE_DATA.filter(
      (b) => state.scheduleSession === 'all' || b.session === state.scheduleSession
    );

    host.innerHTML = blocks
      .map(
        (b) => `
      <article class="session-block">
        <header class="session-head">
          <h3>${escHtml(b.sessionLabel)}</h3>
          <span>${escHtml(b.dateLabel)}</span>
        </header>
        <div class="session-items">
          ${b.items
            .map(
              (item) => `
            <div class="tl-item ${item.highlight ? 'is-highlight' : ''}">
              <div class="tl-top">
                <span class="tl-time">${escHtml(item.time)}</span>
                ${item.tag ? `<span class="tl-tag">${escHtml(item.tag)}</span>` : ''}
              </div>
              <p class="tl-title">${escHtml(item.title)}</p>
              <p class="tl-actor">${escHtml(item.actor)}</p>
              ${
                item.subItems
                  ? `<ul class="tl-sublist">${item.subItems
                      .map((s) => `<li><strong>${escHtml(s.time)}:</strong> ${escHtml(s.text)}</li>`)
                      .join('')}</ul>`
                  : ''
              }
            </div>`
            )
            .join('')}
        </div>
      </article>`
      )
      .join('');
  }

  function initScheduleFilters() {
    $$('#scheduleFilters .filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.scheduleSession = chip.dataset.session;
        $$('#scheduleFilters .filter-chip').forEach((c) => c.classList.toggle('is-active', c === chip));
        renderSchedule();
      });
    });
  }

  /* ---------------- TAB 2: VIDEO HỘI TRẠI (DPLAY LIVE API) ---------------- */
  function resolveThumbUrl(raw) {
    const t = String(raw || '').trim();
    if (!t) return '';
    if (/^https?:\/\//i.test(t)) return t;
    const origin = (window.CAMP_CONFIG.videoApi && window.CAMP_CONFIG.videoApi.origin) || 'https://dplay.ttkt.gt.tc';
    return t.startsWith('/') ? `${origin}${t}` : `${origin}/${t}`;
  }

  function resolveEmbedUrl(videoId) {
    const base = (window.CAMP_CONFIG.videoApi && window.CAMP_CONFIG.videoApi.embedBase) || 'https://dplay.ttkt.gt.tc/#/embed/';
    return `${base}${encodeURIComponent(String(videoId || '').trim())}`;
  }

  function renderVideoSkeletons(count = 2) {
    const host = $('#videoList');
    host.innerHTML = Array.from({ length: count })
      .map(
        () => `
        <div class="video-skeleton" aria-hidden="true">
          <div class="sk-thumb"></div>
          <div class="sk-body">
            <div class="sk-line w-70"></div>
            <div class="sk-line w-45"></div>
          </div>
        </div>`
      )
      .join('');
  }

  async function fetchVideos(manual = false) {
    const api = window.CAMP_CONFIG.videoApi;
    if (!api || !api.categoryUrl) return;
    if (state.videoLoading) return;

    const btn = $('#videoRefreshBtn');
    state.videoLoading = true;
    btn.classList.add('is-loading');
    btn.disabled = true;

    if (!state.videoLoaded || manual) {
      renderVideoSkeletons(2);
    }

    try {
      // KHÔNG cache API — luôn tải mới nhất từ server
      const res = await fetch(api.categoryUrl, {
        method: 'GET',
        cache: 'no-store'
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const items = Array.isArray(data) ? data : (Array.isArray(data?.videos) ? data.videos : []);
      const parseDate = (s) => {
        const m = String(s || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
        if (m) return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1])).getTime();
        const t = Date.parse(s);
        return Number.isFinite(t) ? t : 0;
      };
      // Sắp xếp video mới nhất lên đầu (cùng ngày thì item cuối trong API được coi là mới hơn)
      state.videos = items
        .filter((v) => v && v.id && v.isPublic !== false)
        .map((v, idx) => ({ v, idx, ts: parseDate(v.uploadedAt) }))
        .sort((a, b) => (b.ts - a.ts) || (b.idx - a.idx))
        .map((x) => x.v);
      state.videoLoaded = true;
      renderVideos();
      if (manual) showToast(`Đã cập nhật ${state.videos.length} video mới nhất`);
    } catch (err) {
      const host = $('#videoList');
      host.innerHTML = `
        <div class="video-error">
          <p>Không thể tải danh sách video từ máy chủ. Vui lòng kiểm tra kết nối mạng và thử lại.</p>
          <button type="button" class="btn btn-primary" id="videoRetryBtn">Thử lại</button>
        </div>`;
      const retry = $('#videoRetryBtn');
      if (retry) retry.addEventListener('click', () => fetchVideos(true));
    } finally {
      state.videoLoading = false;
      btn.classList.remove('is-loading');
      btn.disabled = false;
    }
  }

  function renderVideos() {
    const host = $('#videoList');
    const q = norm(state.videoQuery);

    const list = state.videos.filter((v) => {
      if (!q) return true;
      return norm(`${v.title || ''} ${v.description || ''} ${v.uploadedAt || ''}`).includes(q);
    });

    if (!list.length) {
      host.innerHTML = state.videoQuery
        ? `<div class="empty-state">Không tìm thấy video phù hợp với “${escHtml(state.videoQuery)}”.</div>`
        : `<div class="empty-state">Chưa có video nào trong danh sách phát.</div>`;
      return;
    }

    host.innerHTML = list
      .map((v) => {
        const thumb = resolveThumbUrl(v.thumbnail);
        const views = v.views != null ? `${v.views} lượt xem` : '';
        const date = v.uploadedAt ? escHtml(v.uploadedAt) : '';
        const quality = v.original_quality ? escHtml(v.original_quality) : '';
        const duration = v.duration ? escHtml(v.duration) : '';
        const desc = String(v.description || '').trim();

        return `
        <button type="button" class="video-card" data-video-id="${escHtml(v.id)}">
          <div class="video-thumb-wrap">
            ${thumb ? `<img class="video-thumb" src="${escHtml(thumb)}" alt="${escHtml(v.title || 'Video Hội trại Xuân 2027')}" loading="lazy" decoding="async" />` : ''}
            ${quality ? `<span class="video-quality">${quality}</span>` : ''}
            ${duration ? `<span class="video-duration">${duration}</span>` : ''}
            <div class="video-play-overlay" aria-hidden="true">
              <span class="video-play-btn">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="7 4 20 12 7 20 7 4" />
                </svg>
              </span>
            </div>
          </div>
          <div class="video-info">
            <h3 class="video-title">${escHtml(v.title || 'Video không có tiêu đề')}</h3>
            <div class="video-meta">
              ${date ? `<span>${date}</span>` : ''}
              ${date && views ? '<span class="meta-sep"></span>' : ''}
              ${views ? `<span>${escHtml(views)}</span>` : ''}
            </div>
            ${desc ? `<p class="video-desc">${escHtml(desc)}</p>` : ''}
          </div>
        </button>`;
      })
      .join('');

    $$('#videoList .video-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-video-id');
        const video = state.videos.find((x) => String(x.id) === String(id));
        if (video) openVideoModal(video);
      });
    });
  }

  let videoCloseTimer = null;
  let videoLoadTimer = null;

  function openVideoModal(video) {
    const backdrop = $('#videoBackdrop');
    const modal = $('#videoModal');
    const titleEl = $('#videoModalTitle');
    const frameWrap = $('#videoFrameWrap');
    const metaEl = $('#videoModalMeta');

    clearTimeout(videoCloseTimer);
    clearTimeout(videoLoadTimer);
    titleEl.textContent = video.title || 'Video Hội trại Xuân 2027';

    const bits = [];
    if (video.uploadedAt) bits.push(`Ngày đăng: ${escHtml(video.uploadedAt)}`);
    if (video.views != null) bits.push(`${escHtml(video.views)} lượt xem`);
    if (video.original_quality) bits.push(escHtml(video.original_quality));
    const desc = String(video.description || '').trim();
    const isLongDesc = desc.length > 120 || (desc.match(/\n/g) || []).length >= 2;

    metaEl.innerHTML = `
      ${bits.length ? `<div class="video-modal-meta">${bits.map((b) => `<span>${b}</span>`).join(' · ')}</div>` : ''}
      ${desc ? `<p class="video-modal-desc ${isLongDesc ? 'is-clamped' : ''}" id="videoModalDesc">${escHtml(desc)}</p>` : ''}
      ${isLongDesc ? '<button type="button" class="desc-toggle-btn" id="descToggleBtn">Xem thêm</button>' : ''}
    `;

    const toggleBtn = $('#descToggleBtn');
    const descEl = $('#videoModalDesc');
    if (toggleBtn && descEl) {
      toggleBtn.addEventListener('click', () => {
        const clamped = descEl.classList.toggle('is-clamped');
        toggleBtn.textContent = clamped ? 'Xem thêm' : 'Thu gọn';
      });
    }

    // Hiện modal TRƯỚC kèm loading spinner để khung 16:9 có kích thước thật rồi mới nạp iframe
    // (tránh player Video.js bên trong DPlay bị khởi tạo ở 0x0 / thu nhỏ góc trái)
    frameWrap.innerHTML = `
      <div class="video-loader" id="videoLoader" aria-label="Đang tải video">
        <span class="video-spinner" aria-hidden="true"></span>
        <span>Đang tải video…</span>
      </div>
    `;
    const loader = $('#videoLoader', frameWrap);
    backdrop.hidden = false;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      modal.classList.add('is-open');
    });

    const embedUrl = resolveEmbedUrl(video.id);
    videoLoadTimer = setTimeout(() => {
      const iframe = document.createElement('iframe');
      iframe.id = 'videoEmbedFrame';
      iframe.title = video.title || 'Trình phát video Hội trại Xuân 2027';
      iframe.width = '100%';
      iframe.height = '100%';
      iframe.setAttribute('frameborder', '0');
      iframe.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture; encrypted-media');
      iframe.setAttribute('allowfullscreen', '');
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      iframe.addEventListener('load', () => {
        if (loader) loader.classList.add('is-hidden');
      });
      iframe.src = embedUrl;
      frameWrap.appendChild(iframe);
    }, 80);
  }

  function closeVideoModal() {
    const backdrop = $('#videoBackdrop');
    const modal = $('#videoModal');
    const frameWrap = $('#videoFrameWrap');
    if (modal.hidden) return;

    clearTimeout(videoLoadTimer);
    backdrop.classList.remove('is-open');
    modal.classList.remove('is-open');
    document.body.style.overflow = '';

    videoCloseTimer = setTimeout(() => {
      frameWrap.innerHTML = '';
      backdrop.hidden = true;
      modal.hidden = true;
    }, 340);
  }

  function initVideos() {
    const input = $('#videoSearch');
    const clearBtn = $('#videoClear');
    const refreshBtn = $('#videoRefreshBtn');

    input.addEventListener('input', () => {
      state.videoQuery = input.value;
      clearBtn.hidden = !input.value;
      renderVideos();
    });
    clearBtn.addEventListener('click', () => {
      input.value = '';
      state.videoQuery = '';
      clearBtn.hidden = true;
      renderVideos();
      input.focus();
    });
    refreshBtn.addEventListener('click', () => fetchVideos(true));

    $('#videoCloseBtn').addEventListener('click', closeVideoModal);
    $('#videoBackdrop').addEventListener('click', closeVideoModal);
    $('#videoModal').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeVideoModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !$('#videoModal').hidden) closeVideoModal();
    });

    // Tải ngầm danh sách video để khi mở tab Video hiển thị tức thì
    fetchVideos(false);
  }

  /* ---------------- SERVICE WORKER (CHỈ CACHE CSS & ẢNH/THUMB) ---------------- */
  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (!window.location.protocol.startsWith('http')) return;
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => {
      // ignore registration errors on unsupported hosts
    });
  }

  /* ---------------- TAB 1: TÀI LIỆU PDF ĐÍNH KÈM ---------------- */
  function renderAttachedDocs() {
    const host = $('#attachedDocsList');
    if (!host || !Array.isArray(window.ATTACHED_DOCS)) return;
    host.innerHTML = window.ATTACHED_DOCS.map(
      (doc) => `
      <a class="doc-item" href="${escHtml(doc.url)}" target="_blank" rel="noopener noreferrer" download="${escHtml(doc.fileName || '')}">
        <span class="doc-icon" aria-hidden="true">PDF</span>
        <div class="doc-info">
          <p class="doc-title">${escHtml(doc.title)}</p>
          <p class="doc-meta">${escHtml(doc.meta)}</p>
        </div>
        <svg class="icon-sm doc-dl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      </a>`
    ).join('');
  }

  /* ---------------- TAB 3: INTERACTIVE SVG CAMP MAP (2027 · 10 CỤM LỚP) ---------------- */
  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }

  function buildCampMap() {
    const svg = $('#campMapSvg');
    svg.innerHTML = '';

    // Nền sáng sạch giống bản PDF gốc để dễ nhìn trên cả iOS & Android
    svg.appendChild(svgEl('rect', { x: 0, y: 0, width: 1200, height: 720, fill: '#FFFDF8' }));

    const title = svgEl('text', {
      x: 600,
      y: 36,
      'text-anchor': 'middle',
      fill: '#9E1115',
      'font-size': '22',
      'font-weight': '800',
      'font-family': 'Be Vietnam Pro, sans-serif'
    });
    title.textContent = 'SƠ ĐỒ HỘI TRẠI XUÂN NĂM 2027';
    svg.appendChild(title);

    // Chữ sân vận động giữa sân
    const fieldText = svgEl('text', {
      x: 590,
      y: 362,
      'text-anchor': 'middle',
      fill: '#2b1414',
      'font-size': '21',
      'font-weight': '800',
      'font-family': 'Be Vietnam Pro, sans-serif'
    });
    fieldText.textContent = 'Sân vận động 11 người của Trung đoàn BB812';
    svg.appendChild(fieldText);

    // Đường kẻ trục đường vào
    svg.appendChild(svgEl('line', { x1: 110, y1: 534, x2: 1090, y2: 534, stroke: '#2b1414', 'stroke-width': 2.5 }));
    svg.appendChild(svgEl('line', { x1: 110, y1: 582, x2: 1090, y2: 582, stroke: '#2b1414', 'stroke-width': 2.5 }));

    // Nhãn 10 cụm trên sân
    (window.CLUSTER_LABELS || []).forEach((cl) => {
      const g = svgEl('g', {
        class: 'map-zone',
        'data-id': `cum-${cl.label}`,
        'data-grade': 'cluster',
        'data-cluster': cl.label
      });
      g.appendChild(svgEl('rect', {
        x: cl.x - 42, y: cl.y - 14, width: 84, height: 22, rx: 5,
        fill: cl.color, stroke: 'rgba(0,0,0,0.16)', 'stroke-width': 1
      }));
      const t = svgEl('text', {
        x: cl.x, y: cl.y + 1, 'text-anchor': 'middle',
        fill: '#2b1414', 'font-size': '11.5', 'font-weight': '800',
        'font-family': 'Be Vietnam Pro, sans-serif'
      });
      t.textContent = cl.label;
      g.appendChild(t);
      svg.appendChild(g);
    });

    // Render tiện ích
    const facilities = window.CAMP_ZONES.filter((z) => z.grade === 'facility');
    facilities.forEach((z) => {
      const g = svgEl('g', { class: 'map-zone', 'data-id': z.id, 'data-grade': z.grade });
      if (z.kind === 'arena') {
        g.appendChild(svgEl('ellipse', {
          cx: z.x + z.w / 2, cy: z.y + z.h / 2, rx: z.w / 2, ry: z.h / 2,
          fill: '#FFF7E6', stroke: '#9E1115', 'stroke-width': 2.5, class: 'zone-rect'
        }));
        const t1 = svgEl('text', {
          x: z.x + z.w / 2, y: z.y + z.h / 2 - 6, 'text-anchor': 'middle',
          fill: '#2b1414', 'font-size': '19', 'font-weight': '800', 'font-family': 'Be Vietnam Pro, sans-serif'
        });
        t1.textContent = 'KHU TỔ CHỨC TRÒ';
        g.appendChild(t1);
        const t2 = svgEl('text', {
          x: z.x + z.w / 2, y: z.y + z.h / 2 + 20, 'text-anchor': 'middle',
          fill: '#2b1414', 'font-size': '19', 'font-weight': '800', 'font-family': 'Be Vietnam Pro, sans-serif'
        });
        t2.textContent = 'CHƠI VÀ LỬA TRẠI';
        g.appendChild(t2);
      } else if (z.kind === 'hq') {
        g.appendChild(svgEl('rect', {
          x: z.x, y: z.y, width: z.w, height: z.h, rx: 6,
          fill: '#FFF7E6', stroke: '#2b1414', 'stroke-width': 2.5, class: 'zone-rect'
        }));
        const t = svgEl('text', {
          x: z.x + z.w / 2, y: z.y + z.h / 2 + 6, 'text-anchor': 'middle',
          fill: '#9E1115', 'font-size': '16', 'font-weight': '800', 'font-family': 'Be Vietnam Pro, sans-serif'
        });
        t.textContent = z.shortLabel;
        g.appendChild(t);
      } else if (z.kind === 'pool') {
        g.appendChild(svgEl('rect', {
          x: z.x, y: z.y, width: z.w, height: z.h, rx: 8,
          fill: '#E0F2FE', stroke: '#0284C7', 'stroke-width': 2.2, class: 'zone-rect'
        }));
        const t = svgEl('text', {
          x: z.x + z.w / 2, y: z.y + z.h / 2 + 6, 'text-anchor': 'middle',
          fill: '#0369A1', 'font-size': '18', 'font-weight': '800', 'font-family': 'Be Vietnam Pro, sans-serif'
        });
        t.textContent = z.shortLabel;
        g.appendChild(t);
      } else if (z.kind === 'road') {
        g.appendChild(svgEl('rect', {
          x: z.x, y: z.y + 2, width: z.w, height: z.h - 4,
          fill: 'transparent', class: 'zone-rect'
        }));
        const t = svgEl('text', {
          x: 600, y: z.y + 30, 'text-anchor': 'middle',
          fill: '#2b1414', 'font-size': '19', 'font-weight': '700', 'letter-spacing': '0.5',
          'font-family': 'Be Vietnam Pro, sans-serif'
        });
        t.textContent = z.shortLabel;
        g.appendChild(t);
      }

      g.addEventListener('click', () => {
        if (!didDrag) openZoneSheet(z);
      });
      svg.appendChild(g);
    });

    // Ghi chú nhỏ cuối sơ đồ giống PDF gốc
    const note = svgEl('text', {
      x: 410, y: 646, fill: '#5c4646', 'font-size': '14', 'font-weight': '600',
      'font-family': 'Be Vietnam Pro, sans-serif'
    });
    note.textContent = '68 lớp / 10 cụm. Mỗi cụm được xếp thành một dãy liền nhau.';
    svg.appendChild(note);

    // Render toàn bộ 68 lớp theo màu cụm
    const classes = window.CAMP_ZONES.filter((z) => z.grade !== 'facility');
    classes.forEach((z) => {
      const g = svgEl('g', {
        class: 'map-zone',
        'data-id': z.id,
        'data-grade': z.grade,
        'data-cluster': z.clusterName
      });

      g.appendChild(svgEl('rect', {
        x: z.x, y: z.y, width: z.w, height: z.h, rx: 2,
        fill: z.color, stroke: z.stroke, 'stroke-width': 1.4, class: 'zone-rect'
      }));

      const t = svgEl('text', {
        x: z.x + z.w / 2,
        y: z.y + z.h / 2 + 3.6,
        'text-anchor': 'middle',
        fill: '#2b1414',
        'font-size': z.w < 40 ? '8.8' : '10.6',
        'font-weight': '800',
        'font-family': 'Be Vietnam Pro, sans-serif'
      });
      t.textContent = z.label;
      g.appendChild(t);

      g.addEventListener('click', () => {
        if (!didDrag) openZoneSheet(z);
      });
      svg.appendChild(g);
    });
  }

  function applyMapFilters() {
    const q = norm(state.mapQuery);
    const f = state.mapFilter;

    $$('#campMapSvg .map-zone').forEach((node) => {
      const id = node.getAttribute('data-id');
      const grade = node.getAttribute('data-grade');
      const clusterAttr = node.getAttribute('data-cluster') || '';
      const zone = window.CAMP_ZONES.find((z) => z.id === id);

      if (grade === 'cluster') {
        const showLabel = f === 'all' && (!q || norm(clusterAttr).includes(q));
        node.classList.toggle('is-dimmed', !showLabel);
        return;
      }

      let filterOk = true;
      if (f === '10' || f === '11' || f === '12' || f === 'facility') {
        filterOk = grade === f;
      }

      const haystack = zone ? `${zone.label} ${zone.shortLabel || ''} ${zone.clusterName || ''} ${zone.side || ''} ${zone.desc || ''}` : '';
      const queryOk = !q || norm(haystack).includes(q);
      node.classList.toggle('is-dimmed', !(filterOk && queryOk));
      node.classList.toggle('is-matched', Boolean(q && queryOk));
    });
  }

  function applyMapTransform() {
    const svg = $('#campMapSvg');
    svg.style.transform = `translate(${state.mapTx}px, ${state.mapTy}px) scale(${state.mapScale})`;
  }

  function clampMapTransform() {
    const vp = $('#mapViewport');
    const w = vp.clientWidth;
    const h = vp.clientHeight;
    const maxTx = 0;
    const minTx = Math.min(0, w - w * state.mapScale);
    const maxTy = 0;
    const minTy = Math.min(0, h - h * state.mapScale);
    state.mapTx = Math.max(minTx, Math.min(maxTx, state.mapTx));
    state.mapTy = Math.max(minTy, Math.min(maxTy, state.mapTy));
  }

  function focusZoneOnMap(zoneId) {
    const z = window.CAMP_ZONES.find((item) => item.id === zoneId);
    if (!z) return;

    state.mapFilter = 'all';
    state.mapQuery = z.label;
    $('#mapSearch').value = z.label;
    $('#mapClear').hidden = false;
    $$('#mapFilters .filter-chip').forEach((c) => c.classList.toggle('is-active', c.dataset.mapFilter === 'all'));
    applyMapFilters();

    const vp = $('#mapViewport');
    const w = vp.clientWidth || 360;
    const h = vp.clientHeight || 216;
    const cx = ((z.x + z.w / 2) / 1200) * w;
    const cy = ((z.y + z.h / 2) / 720) * h;

    state.mapScale = z.grade === 'facility' ? 1.35 : 2.3;
    state.mapTx = w / 2 - cx * state.mapScale;
    state.mapTy = h / 2 - cy * state.mapScale;
    clampMapTransform();
    applyMapTransform();
  }

  function openZoneSheet(z) {
    if (z.grade === 'facility') {
      openSheet(
        z.label,
        `<dl class="detail-kv">
          <dt>Phân loại</dt><dd>Khu vực tiện ích / BTC</dd>
          <dt>Vị trí</dt><dd>${escHtml(z.side)}</dd>
        </dl>
        <p style="margin:0;font-size:0.86rem;line-height:1.5;color:var(--ink);">${escHtml(z.desc)}</p>`
      );
      return;
    }

    const cluster = findClusterByClass(z.label);
    const bus = findBusByClass(z.label);
    openSheet(
      `Tiểu trại lớp ${z.label}`,
      `<dl class="detail-kv">
        <dt>Cụm lớp (2027)</dt><dd>${cluster ? escHtml(cluster.name) : escHtml(z.clusterName || '—')}</dd>
        <dt>Khối lớp</dt><dd>Khối ${escHtml(z.grade)}</dd>
        <dt>Vị trí trên sân</dt><dd>${escHtml(z.side)}</dd>
        <dt>Lượt xe buýt (TC)</dt><dd>${bus ? `Đi ${escHtml(bus.depart)} · Về ${escHtml(bus.returnTime)}` : 'Đang cập nhật'}</dd>
      </dl>
      <a class="btn btn-outline" style="width:100%;" href="assets/docs/so-do-hoi-trai-xuan-2027.pdf" target="_blank" rel="noopener noreferrer">Mở Sơ đồ PDF (zoom nét trên iOS)</a>`
    );
  }

  let didDrag = false;

  function initMapControls() {
    buildCampMap();
    const vp = $('#mapViewport');
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origTx = 0;
    let origTy = 0;

    vp.addEventListener('pointerdown', (e) => {
      if (state.mapScale <= 1) return;
      dragging = true;
      didDrag = false;
      startX = e.clientX;
      startY = e.clientY;
      origTx = state.mapTx;
      origTy = state.mapTy;
      vp.classList.add('is-dragging');
      vp.setPointerCapture(e.pointerId);
    });

    vp.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.hypot(dx, dy) > 4) didDrag = true;
      state.mapTx = origTx + dx;
      state.mapTy = origTy + dy;
      clampMapTransform();
      applyMapTransform();
    });

    const endDrag = () => {
      dragging = false;
      vp.classList.remove('is-dragging');
      setTimeout(() => {
        didDrag = false;
      }, 40);
    };
    vp.addEventListener('pointerup', endDrag);
    vp.addEventListener('pointercancel', endDrag);

    const setZoom = (next) => {
      const vpW = vp.clientWidth;
      const vpH = vp.clientHeight;
      const prev = state.mapScale;
      const clamped = Math.max(1, Math.min(3.2, next));
      const ratio = clamped / prev;
      state.mapTx = vpW / 2 - (vpW / 2 - state.mapTx) * ratio;
      state.mapTy = vpH / 2 - (vpH / 2 - state.mapTy) * ratio;
      state.mapScale = clamped;
      clampMapTransform();
      applyMapTransform();
    };

    $('#zoomInBtn').addEventListener('click', () => setZoom(state.mapScale + 0.55));
    $('#zoomOutBtn').addEventListener('click', () => setZoom(state.mapScale - 0.55));
    $('#zoomResetBtn').addEventListener('click', () => {
      state.mapScale = 1;
      state.mapTx = 0;
      state.mapTy = 0;
      applyMapTransform();
    });

    const searchInput = $('#mapSearch');
    const clearBtn = $('#mapClear');
    searchInput.addEventListener('input', () => {
      state.mapQuery = searchInput.value;
      clearBtn.hidden = !searchInput.value;
      applyMapFilters();
      const q = norm(state.mapQuery);
      if (q.length >= 3) {
        const hit = window.CAMP_ZONES.find((z) => norm(z.label) === q);
        if (hit) focusZoneOnMap(hit.id);
      }
    });
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      state.mapQuery = '';
      clearBtn.hidden = true;
      state.mapScale = 1;
      state.mapTx = 0;
      state.mapTy = 0;
      applyMapTransform();
      applyMapFilters();
    });

    $$('#mapFilters .filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.mapFilter = chip.dataset.mapFilter;
        $$('#mapFilters .filter-chip').forEach((c) => c.classList.toggle('is-active', c === chip));
        applyMapFilters();
      });
    });
  }

  /* ---------------- TAB 4: THỂ LỆ & 8 ĐỘI ---------------- */
  function renderRubricAccordions() {
    const host = $('#rubricAccordions');
    host.innerHTML = window.RULES_RUBRIC.map(
      (r, idx) => `
      <article class="accordion-card">
        <button type="button" class="accordion-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}" data-acc="${r.id}">
          <span class="acc-title-wrap">
            <span class="acc-title-row">
              <span class="acc-title">${escHtml(r.title)}</span>
              <span class="acc-points">${escHtml(r.points)}</span>
            </span>
            <span class="acc-summary">${escHtml(r.summary)}</span>
          </span>
          <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
        <div class="accordion-body" ${idx === 0 ? '' : 'hidden'}>
          ${r.sections
            .map(
              (s) => `
            <div class="rubric-sec">
              <h4>${escHtml(s.heading)}</h4>
              <ul>${s.bullets.map((b) => `<li>${escHtml(b)}</li>`).join('')}</ul>
            </div>`
            )
            .join('')}
        </div>
      </article>`
    ).join('');

    $$('#rubricAccordions .accordion-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        btn.nextElementSibling.hidden = expanded;
      });
    });
  }

  function renderTeams() {
    const host = $('#teamsGrid');
    const q = normClass(state.teamQuery);
    const qNorm = norm(state.teamQuery);

    const list = window.CLUSTERS_DATA.filter(
      (c) => !q || c.classes.some((cls) => normClass(cls).includes(q)) || norm(`${c.name} ${c.side}`).includes(qNorm)
    );

    if (!list.length) {
      host.innerHTML = `<div class="empty-state">Không tìm thấy lớp hoặc cụm “${escHtml(state.teamQuery)}”.</div>`;
      return;
    }

    host.innerHTML = list
      .map(
        (c) => `
        <div class="team-box" style="border-left: 4px solid ${escHtml(c.stroke)};">
          <div class="team-name">
            <span>${escHtml(c.name)} (${c.classes.length} lớp)</span>
            <span class="mini-pill" style="background:${escHtml(c.color)};color:#2b1414;">${escHtml(c.side)}</span>
          </div>
          <div class="team-classes">
            ${c.classes
              .map((cls) => {
                const hit = Boolean(q && normClass(cls).includes(q));
                return `<span class="cls-tag ${hit ? 'is-hit' : ''}">${escHtml(cls)}</span>`;
              })
              .join('')}
          </div>
        </div>`
      )
      .join('');
  }

  /* ---------------- TAB 5: THÔNG BÁO, NỘI QUY, XE BUÝT ---------------- */
  function renderHotlines() {
    $('#hotlineList').innerHTML = window.CAMP_CONFIG.hotlines
      .map(
        (h) => `
      <a class="hotline-item" href="tel:${escHtml(h.phone)}">
        <div>
          <p class="hotline-name">${escHtml(h.name)}</p>
          <p class="hotline-role">${escHtml(h.role)}</p>
        </div>
        <span class="hotline-phone">${escHtml(h.phone)}</span>
      </a>`
      )
      .join('');
  }

  function renderDressCode() {
    $('#dressCodeList').innerHTML = window.DRESS_CODE.map(
      (d) => `
      <div class="dress-item">
        <strong>${escHtml(d.attire)}</strong>
        <span>${escHtml(d.activity)}</span>
      </div>`
    ).join('');
  }

  function renderBusList() {
    const host = $('#busList');
    const q = normClass(state.busQuery);

    const list = window.BUS_SCHEDULE.filter(
      (b) => !q || b.classes.some((c) => normClass(c).includes(q))
    );

    if (!list.length) {
      host.innerHTML = `<div class="empty-state">Không tìm thấy lượt xe của lớp “${escHtml(state.busQuery)}”.</div>`;
      return;
    }

    host.innerHTML = list
      .map(
        (b) => `
      <div class="bus-box">
        <div class="bus-head">
          <span>${escHtml(b.turn)}</span>
          <span class="bus-return">Về lúc ${escHtml(b.returnTime)}</span>
        </div>
        <div class="team-classes">
          ${b.classes
            .map((c) => {
              const hit = Boolean(q && normClass(c).includes(q));
              return `<span class="cls-tag ${hit ? 'is-hit' : ''}">${escHtml(c)}</span>`;
            })
            .join('')}
        </div>
      </div>`
      )
      .join('');
  }

  function renderCampRules() {
    $('#campRulesList').innerHTML = window.CAMP_RULES.map((r) => `<li>${escHtml(r)}</li>`).join('');
    const btn = $('#rulesToggle');
    const body = $('#rulesBody');
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      body.hidden = expanded;
    });
  }

  function downloadIcs() {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//THPT Phan Boi Chau Phan Thiet//Hoi trai Xuan 2027//VI',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:hoi-trai-xuan-2027-pbc@pt',
      'DTSTAMP:20261222T070000Z',
      'DTSTART:20270127T230000Z',
      'DTEND:20270129T030000Z',
      'SUMMARY:Hội trại Xuân 2027 – THPT Phan Bội Châu - Phan Thiết',
      'LOCATION:Trung đoàn 812, xã Tuyên Quang, tỉnh Lâm Đồng',
      'DESCRIPTION:Chủ đề: Biển gọi Xuân về – Trường Phan khoe sắc thắm. Thời gian: 28/01 - 29/01/2027.',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Hoi-trai-Xuan-2027-PBC.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Đã tải tệp lịch Hội trại Xuân 2027 (.ics)');
  }

  function initNoticeActions() {
    $('#openMapsBtn').addEventListener('click', () => {
      showToast('Đang mở Google Maps tới Trung đoàn 812…');
      window.open(window.CAMP_CONFIG.mapsUrl, '_blank', 'noopener,noreferrer');
    });
    $('#downloadIcsBtn').addEventListener('click', downloadIcs);
    $('#sharePageBtn').addEventListener('click', () => {
      const url = window.location.origin + window.location.pathname;
      if (navigator.share) {
        navigator
          .share({
            title: 'Hội trại Xuân 2027 – THPT Phan Bội Châu - Phan Thiết',
            text: 'Cẩm nang Hội trại Xuân 2027 (28/01 – 29/01/2027 tại Trung đoàn 812)',
            url
          })
          .catch(() => copyText(url, 'Đã sao chép đường dẫn trang cẩm nang!'));
      } else {
        copyText(url, 'Đã sao chép đường dẫn trang cẩm nang!');
      }
    });
  }

  /* ---------------- BOOT ---------------- */
  function init() {
    initSheet();
    initTabs();

    renderSchedule();
    initScheduleFilters();
    renderAttachedDocs();

    initVideos();

    initMapControls();

    renderRubricAccordions();
    renderTeams();
    $('#teamSearch').addEventListener('input', (e) => {
      state.teamQuery = e.target.value;
      renderTeams();
    });

    renderHotlines();
    renderDressCode();
    renderBusList();
    $('#busSearch').addEventListener('input', (e) => {
      state.busQuery = e.target.value;
      renderBusList();
    });
    renderCampRules();
    initNoticeActions();

    registerServiceWorker();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
