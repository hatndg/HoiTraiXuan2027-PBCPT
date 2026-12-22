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

  function findTeamByClass(cls) {
    const key = normClass(cls);
    return window.TEAMS_DATA.find((t) => t.classes.some((c) => normClass(c) === key)) || null;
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

  /* ---------------- TAB 3: INTERACTIVE SVG CAMP MAP ---------------- */
  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }

  function buildCampMap() {
    const svg = $('#campMapSvg');
    svg.innerHTML = '';

    const defs = svgEl('defs');
    const grass = svgEl('linearGradient', { id: 'grassGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
    grass.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#3f7633' }));
    grass.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#2e5825' }));
    defs.appendChild(grass);

    const water = svgEl('linearGradient', { id: 'poolGrad', x1: '0', y1: '0', x2: '1', y2: '1' });
    water.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#38bdf8' }));
    water.appendChild(svgEl('stop', { offset: '100%', 'stop-color': '#0284c7' }));
    defs.appendChild(water);
    svg.appendChild(defs);

    svg.appendChild(svgEl('rect', { x: 0, y: 0, width: 1200, height: 720, fill: 'url(#grassGrad)' }));

    const title = svgEl('text', {
      x: 600,
      y: 38,
      'text-anchor': 'middle',
      fill: '#fff7e6',
      'font-size': '22',
      'font-weight': '800',
      'font-family': 'Be Vietnam Pro, sans-serif'
    });
    title.textContent = 'SƠ ĐỒ SÂN VẬN ĐỘNG TRUNG ĐOÀN 812 (THAM CHIẾU)';
    svg.appendChild(title);

    svg.appendChild(svgEl('rect', { x: 215, y: 486, width: 22, height: 210, fill: '#474747' }));
    svg.appendChild(svgEl('rect', { x: 584, y: 480, width: 32, height: 112, fill: '#474747' }));
    svg.appendChild(svgEl('rect', { x: 966, y: 486, width: 26, height: 210, fill: '#474747' }));
    svg.appendChild(svgEl('rect', { x: 992, y: 522, width: 64, height: 20, fill: '#474747' }));

    const facilities = window.CAMP_ZONES.filter((z) => z.grade === 'facility');
    facilities.forEach((z) => {
      const g = svgEl('g', { class: 'map-zone', 'data-id': z.id, 'data-grade': z.grade });
      if (z.kind === 'arena') {
        g.appendChild(svgEl('rect', {
          x: z.x, y: z.y, width: z.w, height: z.h, rx: 145, ry: 145,
          fill: '#234a1c', stroke: '#f7f3e8', 'stroke-width': 4, class: 'zone-rect'
        }));
        const t1 = svgEl('text', {
          x: z.x + z.w / 2, y: z.y + 62, 'text-anchor': 'middle',
          fill: '#ffe48f', 'font-size': '24', 'font-weight': '800', 'font-family': 'Be Vietnam Pro, sans-serif'
        });
        t1.textContent = 'KHU TỔ CHỨC TRÒ CHƠI & LỬA TRẠI';
        g.appendChild(t1);

        const flame = svgEl('g', { transform: `translate(${z.x + z.w / 2}, ${z.y + 155})` });
        flame.appendChild(svgEl('path', { d: 'M-22 36 L22 22 M-22 22 L22 36', stroke: '#7c3f1c', 'stroke-width': 7, 'stroke-linecap': 'round' }));
        flame.appendChild(svgEl('path', { d: 'M0 -42 C26 -14 34 10 20 26 C8 38 -8 38 -20 26 C-34 10 -26 -14 0 -42 Z', fill: '#f97316' }));
        flame.appendChild(svgEl('path', { d: 'M0 -24 C14 -6 17 8 10 19 C4 25 -4 25 -10 19 C-17 8 -14 -6 0 -24 Z', fill: '#fde047' }));
        g.appendChild(flame);

        const t2 = svgEl('text', {
          x: z.x + z.w / 2, y: z.y + z.h - 26, 'text-anchor': 'middle',
          fill: 'rgba(255,247,230,0.72)', 'font-size': '15', 'font-weight': '600', 'font-family': 'Be Vietnam Pro, sans-serif'
        });
        t2.textContent = 'SÂN VẬN ĐỘNG 11 NGƯỜI – TRUNG ĐOÀN 812';
        g.appendChild(t2);
      } else if (z.kind === 'hq') {
        g.appendChild(svgEl('rect', {
          x: z.x, y: z.y, width: z.w, height: z.h, rx: 10,
          fill: '#2b5ea8', stroke: '#ffe48f', 'stroke-width': 2.5, class: 'zone-rect'
        }));
        const t = svgEl('text', {
          x: z.x + z.w / 2, y: z.y + z.h / 2 + 6, 'text-anchor': 'middle',
          fill: '#fff', 'font-size': '16', 'font-weight': '800', 'font-family': 'Be Vietnam Pro, sans-serif'
        });
        t.textContent = z.shortLabel;
        g.appendChild(t);
      } else if (z.kind === 'pool') {
        g.appendChild(svgEl('rect', {
          x: z.x, y: z.y, width: z.w, height: z.h, rx: 10,
          fill: 'url(#poolGrad)', stroke: '#e0f2fe', 'stroke-width': 2.5, class: 'zone-rect'
        }));
        const t = svgEl('text', {
          x: z.x + z.w / 2, y: z.y + z.h / 2 + 6, 'text-anchor': 'middle',
          fill: '#fff', 'font-size': '18', 'font-weight': '800', 'font-family': 'Be Vietnam Pro, sans-serif'
        });
        t.textContent = z.shortLabel;
        g.appendChild(t);
      } else if (z.kind === 'wc') {
        g.appendChild(svgEl('rect', {
          x: z.x, y: z.y, width: z.w, height: z.h, rx: 10,
          fill: z.id === 'wc-nu' ? '#8c3b3b' : '#4b5563', stroke: '#fff7e6', 'stroke-width': 2, class: 'zone-rect'
        }));
        const t = svgEl('text', {
          x: z.x + z.w / 2, y: z.y + z.h / 2 + 5, 'text-anchor': 'middle',
          fill: '#fff', 'font-size': '14', 'font-weight': '800', 'font-family': 'Be Vietnam Pro, sans-serif'
        });
        t.textContent = z.shortLabel;
        g.appendChild(t);
      } else if (z.kind === 'road') {
        g.appendChild(svgEl('rect', {
          x: z.x, y: z.y, width: z.w, height: z.h, rx: 6,
          fill: '#3c3c3c', stroke: '#222', 'stroke-width': 1, class: 'zone-rect'
        }));
        g.appendChild(svgEl('line', {
          x1: z.x + 20, y1: z.y + z.h / 2, x2: z.x + z.w - 20, y2: z.y + z.h / 2,
          stroke: '#f5f5f5', 'stroke-width': 2, 'stroke-dasharray': '22 14', opacity: 0.7
        }));
        g.appendChild(svgEl('rect', {
          x: 425, y: z.y + 3, width: 350, height: 24, rx: 4, fill: '#3c3c3c'
        }));
        const t = svgEl('text', {
          x: 600, y: z.y + 20, 'text-anchor': 'middle',
          fill: '#fff', 'font-size': '14', 'font-weight': '800', 'letter-spacing': '1',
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

    const classes = window.CAMP_ZONES.filter((z) => z.grade !== 'facility');
    classes.forEach((z) => {
      const meta = window.TENT_META[z.tent] || window.TENT_META.white;
      const g = svgEl('g', {
        class: 'map-zone',
        'data-id': z.id,
        'data-grade': z.grade,
        'data-tent': z.tent
      });

      g.appendChild(svgEl('rect', {
        x: z.x, y: z.y, width: z.w, height: z.h, rx: 4,
        fill: meta.color, stroke: meta.stroke, 'stroke-width': 1.5, class: 'zone-rect'
      }));

      const t = svgEl('text', {
        x: z.x + z.w / 2,
        y: z.y + z.h / 2 + 3.8,
        'text-anchor': 'middle',
        fill: meta.text,
        'font-size': z.w < 38 ? '9.2' : '10.6',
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
      const tent = node.getAttribute('data-tent');
      const zone = window.CAMP_ZONES.find((z) => z.id === id);

      let filterOk = true;
      if (f === '10' || f === '11' || f === '12' || f === 'facility') {
        filterOk = grade === f;
      } else if (f === 'red') {
        filterOk = tent === 'red';
      }

      const queryOk = !q || norm(`${zone.label} ${zone.shortLabel || ''} ${zone.side || ''} ${zone.desc || ''}`).includes(q);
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

    const meta = window.TENT_META[z.tent] || window.TENT_META.white;
    const team = findTeamByClass(z.label);
    const bus = findBusByClass(z.label);
    openSheet(
      `Tiểu trại lớp ${z.label}`,
      `<dl class="detail-kv">
        <dt>Khối lớp</dt><dd>Khối ${escHtml(z.grade)}</dd>
        <dt>Số vòm (tham chiếu)</dt><dd>${escHtml(meta.label)}</dd>
        <dt>Vị trí trên sân</dt><dd>${escHtml(z.side)}</dd>
        <dt>Đội thi liên khối</dt><dd>${team ? escHtml(team.name) : 'Đang cập nhật'}</dd>
        <dt>Lượt xe buýt (TC)</dt><dd>${bus ? `Đi ${escHtml(bus.depart)} · Về ${escHtml(bus.returnTime)}` : 'Đang cập nhật'}</dd>
      </dl>
      <p style="margin:0;font-size:0.74rem;color:var(--ink-muted);">Lưu ý: Vị trí & số vòm đang hiển thị theo sơ đồ tham chiếu (chưa chính thức) và sẽ cập nhật khi có sơ đồ chính thức 2027.</p>`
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

    const list = window.TEAMS_DATA.filter(
      (t) => !q || t.classes.some((c) => normClass(c).includes(q)) || norm(t.name).includes(norm(state.teamQuery))
    );

    if (!list.length) {
      host.innerHTML = `<div class="empty-state">Không tìm thấy lớp “${escHtml(state.teamQuery)}”.</div>`;
      return;
    }

    host.innerHTML = list
      .map(
        (t) => `
        <div class="team-box">
          <div class="team-name">
            <span>${escHtml(t.name)} (${t.classes.length} lớp)</span>
          </div>
          <div class="team-classes">
            ${t.classes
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
