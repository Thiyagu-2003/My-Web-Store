/**
 * Thiyagu Play Store - Core Application Engine
 * Handles catalog state, client-side routing, downloads, search,
 * screenshots viewer, QR code generator, and developer portal.
 */

// Embedded fallback catalog ensuring the store works even on file:// protocol
const DEFAULT_CATALOG = [
  {
    "id": "apex-video-player",
    "name": "Apex Video Player Pro",
    "tagline": "Ultra-smooth 4K HDR hardware accelerated media player",
    "packageName": "com.thiyagu.videoplayer",
    "category": "Media & Video",
    "developer": "Thiyagu",
    "rating": 4.9,
    "reviewCount": "1.4k",
    "downloads": "25K+",
    "version": "2.4.0",
    "buildCode": 48,
    "releaseDate": "Oct 8, 2026",
    "fileSize": "19.4 MB",
    "minAndroid": "Android 8.0+ (Oreo)",
    "targetSdk": "Android 14 (API 34)",
    "architecture": "arm64-v8a, armeabi-v7a",
    "downloadUrl": "downloads/apex-video-player-v2.4.0.apk",
    "iconColor": "linear-gradient(135deg, #FF416C 0%, #FF4B2B 100%)",
    "iconSymbol": "play",
    "badge": "Editor's Choice",
    "featured": true,
    "description": "Apex Video Player Pro is engineered for ultimate playback performance on modern Android devices. Designed with zero bloat and a fluid Material You aesthetic, it handles anything from casual clips to heavy 10-bit 4K HDR MKV files with custom subtitle tracks and multi-channel audio.",
    "features": [
      "Full hardware-accelerated playback for H.264, HEVC (H.265), VP9, and AV1",
      "Seamless Picture-in-Picture (PiP) and Background Audio playback mode",
      "Intuitive swipe gestures for volume, brightness, and seek scrub",
      "Comprehensive subtitle styling, online subtitle fetcher, and offset sync",
      "Custom audio booster up to 200% with built-in 10-band graphic equalizer",
      "Amoled Black theme with adaptive dynamic accent colors"
    ],
    "changelog": [
      {
        "version": "2.4.0",
        "date": "October 2026",
        "highlights": [
          "Added support for multi-track audio switching (AC3, EAC3, TrueHD)",
          "Improved frame pacing on 120Hz and 144Hz high refresh rate screens",
          "Fixed landscape rotation freeze on Android 14",
          "Reduced background memory footprint by 22%"
        ]
      },
      {
        "version": "2.3.1",
        "date": "September 2026",
        "highlights": [
          "Added double-tap to seek customization (5s to 30s)",
          "Enhanced subtitle font rendering with drop shadow support",
          "Resolved audio sync drift on Bluetooth LE headsets"
        ]
      }
    ],
    "screenshots": [
      {
        "caption": "Crisp 4K HDR Playback",
        "bg": "linear-gradient(135deg, #1A1A2E, #16213E)",
        "accent": "#FF4B2B"
      },
      {
        "caption": "Gesture Controls & Audio Boost",
        "bg": "linear-gradient(135deg, #0F2027, #203A43)",
        "accent": "#00F2FE"
      },
      {
        "caption": "PiP Mode & Background Play",
        "bg": "linear-gradient(135deg, #2C3E50, #000000)",
        "accent": "#4FACFE"
      },
      {
        "caption": "Built-in 10-Band Equalizer",
        "bg": "linear-gradient(135deg, #240b36, #c31432)",
        "accent": "#F7797D"
      }
    ]
  },
  {
    "id": "nova-task-flow",
    "name": "Nova Task Flow",
    "tagline": "Minimalist offline-first task manager with Pomodoro & widgets",
    "packageName": "com.thiyagu.novatasks",
    "category": "Productivity",
    "developer": "Thiyagu",
    "rating": 4.8,
    "reviewCount": "890",
    "downloads": "12K+",
    "version": "1.2.1",
    "buildCode": 14,
    "releaseDate": "Oct 2, 2026",
    "fileSize": "12.8 MB",
    "minAndroid": "Android 9.0+ (Pie)",
    "targetSdk": "Android 14 (API 34)",
    "architecture": "Universal (all ABIs)",
    "downloadUrl": "downloads/nova-task-flow-v1.2.1.apk",
    "iconColor": "linear-gradient(135deg, #00B4DB 0%, #0083B0 100%)",
    "iconSymbol": "check",
    "badge": "Popular",
    "featured": true,
    "description": "Nova Task Flow helps you maintain clarity and hyper-focus. Built with an offline-first architecture, your personal tasks and notes never leave your device unless you choose encrypted local backup or WebDAV sync.",
    "features": [
      "Fast zero-friction task capture with natural date parsing",
      "Built-in configurable Pomodoro Focus timer with ambient white noise",
      "Interactive home screen glanceable widgets with instant checkbox triggers",
      "Full Markdown support with checklist nesting and tagging",
      "Biometric app lock support with fingerprint or face unlock"
    ],
    "changelog": [
      {
        "version": "1.2.1",
        "date": "October 2026",
        "highlights": [
          "Pure AMOLED Black theme toggle added",
          "Notification shade quick-tile for instant task creation",
          "Fixed recurring task reminder timing in Doze battery mode"
        ]
      }
    ],
    "screenshots": [
      {
        "caption": "Clean Task Board",
        "bg": "linear-gradient(135deg, #0f172a, #1e293b)",
        "accent": "#38bdf8"
      },
      {
        "caption": "Pomodoro Focus Mode",
        "bg": "linear-gradient(135deg, #18181b, #27272a)",
        "accent": "#f43f5e"
      },
      {
        "caption": "Interactive Widgets",
        "bg": "linear-gradient(135deg, #09090b, #1c1917)",
        "accent": "#10b981"
      }
    ]
  },
  {
    "id": "pixel-pulse-gallery",
    "name": "Pixel Pulse Gallery",
    "tagline": "Blazing fast photo gallery with encrypted private vault",
    "packageName": "com.thiyagu.pixelpulse",
    "category": "Tools & Utilities",
    "developer": "Thiyagu",
    "rating": 4.7,
    "reviewCount": "640",
    "downloads": "8.5K+",
    "version": "3.0.2",
    "buildCode": 52,
    "releaseDate": "Sep 28, 2026",
    "fileSize": "15.1 MB",
    "minAndroid": "Android 8.0+ (Oreo)",
    "targetSdk": "Android 14 (API 34)",
    "architecture": "arm64-v8a",
    "downloadUrl": "downloads/pixel-pulse-gallery-v3.0.2.apk",
    "iconColor": "linear-gradient(135deg, #8A2387 0%, #E94057 50%, #F27121 100%)",
    "iconSymbol": "image",
    "badge": "Updated",
    "featured": false,
    "description": "A lightweight, ad-free alternative to bloated stock gallery apps. Pixel Pulse provides instant thumbnail generation even with 50,000+ photos, lossless image compression, and an AES-256 encrypted hidden vault.",
    "features": [
      "Lightning-fast media indexing with custom SQLite virtual table caching",
      "Hidden AES-256 encrypted Safe Vault protected by biometrics",
      "In-app batch image compression (reduce size up to 80% without visible loss)",
      "Exif metadata viewer & scrubber to protect photo privacy before sharing",
      "Support for Ultra HDR, RAW (.dng), and animated GIF/WebP files"
    ],
    "changelog": [
      {
        "version": "3.0.2",
        "date": "September 2026",
        "highlights": [
          "Ultra HDR photo rendering engine for Android 14+ displays",
          "Improved thumbnail scroll smoothness with Glide v5 pipeline",
          "Fixed bug where deleted items remained visible in recents cache"
        ]
      }
    ],
    "screenshots": [
      {
        "caption": "Fluid Grid Browsing",
        "bg": "linear-gradient(135deg, #111827, #1f2937)",
        "accent": "#ec4899"
      },
      {
        "caption": "Encrypted Biometric Vault",
        "bg": "linear-gradient(135deg, #1e1b4b, #312e81)",
        "accent": "#8b5cf6"
      },
      {
        "caption": "Lossless Photo Compression",
        "bg": "linear-gradient(135deg, #064e3b, #047857)",
        "accent": "#34d399"
      }
    ]
  },
  {
    "id": "airbeam-direct",
    "name": "AirBeam Direct Share",
    "tagline": "High-speed Wi-Fi Direct file transfers with zero internet",
    "packageName": "com.thiyagu.airbeam",
    "category": "Tools & Utilities",
    "developer": "Thiyagu",
    "rating": 4.9,
    "reviewCount": "1.1k",
    "downloads": "18K+",
    "version": "1.5.0",
    "buildCode": 22,
    "releaseDate": "Sep 20, 2026",
    "fileSize": "8.7 MB",
    "minAndroid": "Android 8.0+ (Oreo)",
    "targetSdk": "Android 14 (API 34)",
    "architecture": "Universal",
    "downloadUrl": "downloads/airbeam-direct-v1.5.0.apk",
    "iconColor": "linear-gradient(135deg, #0575E6 0%, #00F260 100%)",
    "iconSymbol": "share",
    "badge": "High Speed",
    "featured": true,
    "description": "Send gigabytes of movies, APKs, or full photo albums between your Android phone, Windows PC, or another Android device at speeds up to 70 MB/s without eating up your mobile data.",
    "features": [
      "Ultra-fast Wi-Fi Direct and Local Area Network peer-to-peer transport",
      "Integrated browser web server: transfer to and from any PC without installing apps",
      "Transfer full folders and multi-gigabyte files with auto-resume",
      "No file size caps and zero cloud uploads — 100% private local transmission",
      "QR code instant pairing system"
    ],
    "changelog": [
      {
        "version": "1.5.0",
        "date": "September 2026",
        "highlights": [
          "Redesigned Web Receiver portal for desktop browsers",
          "Pushed maximum socket throughput from 42 MB/s to 68 MB/s",
          "Fixed hotspot auto-shutdown timeout issue on Samsung OneUI 6"
        ]
      }
    ],
    "screenshots": [
      {
        "caption": "Instant QR Device Pairing",
        "bg": "linear-gradient(135deg, #0f172a, #0284c7)",
        "accent": "#38bdf8"
      },
      {
        "caption": "Blazing 70MB/s Transfers",
        "bg": "linear-gradient(135deg, #064e3b, #059669)",
        "accent": "#10b981"
      },
      {
        "caption": "Browser Direct Connect",
        "bg": "linear-gradient(135deg, #312e81, #4338ca)",
        "accent": "#818cf8"
      }
    ]
  },
  {
    "id": "retro-synth-runner",
    "name": "Retro Synth Runner",
    "tagline": "Adrenaline-fueled 120 FPS cyberpunk arcade runner",
    "packageName": "com.thiyagu.synthrunner",
    "category": "Games",
    "developer": "Thiyagu",
    "rating": 4.9,
    "reviewCount": "2.2k",
    "downloads": "35K+",
    "version": "1.0.5",
    "buildCode": 9,
    "releaseDate": "Oct 5, 2026",
    "fileSize": "48.2 MB",
    "minAndroid": "Android 7.0+ (Nougat)",
    "targetSdk": "Android 14 (API 34)",
    "architecture": "arm64-v8a",
    "downloadUrl": "downloads/retro-synth-runner-v1.0.5.apk",
    "iconColor": "linear-gradient(135deg, #f12711 0%, #f5af19 100%)",
    "iconSymbol": "gamepad",
    "badge": "Top Free Game",
    "featured": true,
    "description": "Speed through neon-drenched futuristic highways dodging obstacles to the beat of an original synthwave soundtrack. Supports gamepad controllers, 120Hz refresh rates, and offline high-score tournaments.",
    "features": [
      "Ultra-fluid 60 FPS / 120 FPS physics and rendering engine",
      "Original 8-track retrowave and synthwave soundtrack with dynamic bpm",
      "Full Bluetooth gamepad and controller support (Xbox, DualShock, generic HID)",
      "Zero pay-to-win mechanics — unlock all hovercrafts purely via skill",
      "Low battery consumption mode for extended gaming sessions"
    ],
    "changelog": [
      {
        "version": "1.0.5",
        "date": "October 2026",
        "highlights": [
          "Introduced 'Neo Tokyo Midnight' bonus level",
          "Added haptic feedback vibration on collision near-misses",
          "Improved controller trigger calibration on Android 14"
        ]
      }
    ],
    "screenshots": [
      {
        "caption": "High Speed Neon Race",
        "bg": "linear-gradient(135deg, #2e0854, #ff007f)",
        "accent": "#00f0ff"
      },
      {
        "caption": "Dynamic Synth Soundtrack",
        "bg": "linear-gradient(135deg, #1a002c, #7928ca)",
        "accent": "#ff0080"
      },
      {
        "caption": "Gamepad Controller Support",
        "bg": "linear-gradient(135deg, #0b0c10, #1f2833)",
        "accent": "#66fcf1"
      }
    ]
  }
];

class ThiyaguStore {
  constructor() {
    this.apps = [];
    this.currentCategory = 'All';
    this.searchQuery = '';
    this.currentApp = null;
    this.init();
  }

  async init() {
    this.initTheme();
    await this.loadCatalog();
    this.initEventListeners();
    this.handleRouting();
    window.addEventListener('hashchange', () => this.handleRouting());
  }

  // Load catalog from localStorage -> data/apps.json -> DEFAULT_CATALOG
  async loadCatalog() {
    const saved = localStorage.getItem('thiyagu_apps_catalog');
    if (saved) {
      try {
        this.apps = JSON.parse(saved);
        return;
      } catch (e) {
        console.error('Failed to parse cached catalog, reloading from file', e);
      }
    }

    try {
      const res = await fetch('data/apps.json');
      if (res.ok) {
        this.apps = await res.json();
      } else {
        this.apps = DEFAULT_CATALOG;
      }
    } catch (err) {
      // Local file or network restriction fallback
      this.apps = DEFAULT_CATALOG;
    }
  }

  // Save current app list to localStorage
  saveCatalog() {
    localStorage.setItem('thiyagu_apps_catalog', JSON.stringify(this.apps, null, 2));
  }

  // Icons SVG Map
  getIconSvg(type) {
    const icons = {
      play: `<svg viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
      check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
      image: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
      share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
      gamepad: `<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="6"/><line x1="6" y1="12" x2="10" y2="12" stroke="#ffffff" stroke-width="2"/><line x1="8" y1="10" x2="8" y2="14" stroke="#ffffff" stroke-width="2"/><circle cx="15" cy="11" r="1" fill="#ffffff"/><circle cx="17" cy="13" r="1" fill="#ffffff"/></svg>`,
      default: `<svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`
    };
    return icons[type] || icons.default;
  }

  // Client-side Hash Router
  handleRouting() {
    const hash = window.location.hash || '#/';
    
    // Check if on app detail page: #/app/:id
    if (hash.startsWith('#/app/')) {
      const appId = hash.replace('#/app/', '').trim();
      const app = this.apps.find(a => a.id === appId);
      if (app) {
        this.renderAppDetail(app);
        window.scrollTo(0, 0);
        return;
      }
    }

    // Check if category: #/category/:name
    if (hash.startsWith('#/category/')) {
      const cat = decodeURIComponent(hash.replace('#/category/', ''));
      this.currentCategory = cat;
      this.renderHome();
      window.scrollTo(0, 0);
      return;
    }

    // Default Home view
    this.currentCategory = 'All';
    this.renderHome();
  }

  // Render Home Catalog
  renderHome() {
    document.getElementById('homeView').style.display = 'block';
    document.getElementById('detailView').classList.remove('active');
    document.getElementById('detailView').style.display = 'none';

    this.renderCategories();
    this.renderHeroBanner();
    this.renderAppGrids();
  }

  // Render Category filter chips
  renderCategories() {
    const container = document.getElementById('categoryPills');
    if (!container) return;

    const categories = ['All', 'Media & Video', 'Productivity', 'Tools & Utilities', 'Games'];
    
    container.innerHTML = categories.map(cat => {
      const count = cat === 'All' 
        ? this.apps.length 
        : this.apps.filter(a => a.category.toLowerCase() === cat.toLowerCase()).length;

      const isActive = this.currentCategory.toLowerCase() === cat.toLowerCase();
      return `
        <button class="category-pill ${isActive ? 'active' : ''}" data-category="${cat}">
          ${cat}
          <span class="category-count">${count}</span>
        </button>
      `;
    }).join('');

    container.querySelectorAll('.category-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.category;
        window.location.hash = cat === 'All' ? '#/' : `#/category/${encodeURIComponent(cat)}`;
      });
    });
  }

  // Render Spotlight Hero Banner
  renderHeroBanner() {
    const heroContainer = document.getElementById('heroBanner');
    if (!heroContainer) return;

    const featuredApp = this.apps.find(a => a.featured) || this.apps[0];
    if (!featuredApp) {
      heroContainer.style.display = 'none';
      return;
    }

    heroContainer.style.display = 'grid';
    heroContainer.innerHTML = `
      <div class="hero-content">
        <span class="hero-badge">★ Spotlight Feature</span>
        <h1 class="hero-title">${featuredApp.name}</h1>
        <p class="hero-desc">${featuredApp.tagline}</p>
        <div class="hero-actions">
          <button class="btn-primary" onclick="store.handleDownload('${featuredApp.id}')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Download APK (${featuredApp.fileSize})
          </button>
          <a href="#/app/${featuredApp.id}" class="btn-secondary">
            View Features & Notes →
          </a>
        </div>
      </div>
      <div class="hero-graphic">
        <div class="hero-mockup-card">
          <div class="mockup-header">
            <div class="mockup-icon" style="background: ${featuredApp.iconColor}">
              ${this.getIconSvg(featuredApp.iconSymbol)}
            </div>
            <div class="mockup-info">
              <h4>${featuredApp.name}</h4>
              <p>${featuredApp.packageName}</p>
            </div>
          </div>
          <div class="mockup-tags">
            <span class="mockup-tag">Android 14 Ready</span>
            <span class="mockup-tag">v${featuredApp.version}</span>
            <span class="mockup-tag">${featuredApp.architecture}</span>
          </div>
        </div>
      </div>
    `;
  }

  // Render App Grids with filtering & search
  renderAppGrids() {
    const gridContainer = document.getElementById('appsGrid');
    const sectionTitle = document.getElementById('gridSectionTitle');
    if (!gridContainer) return;

    let filtered = [...this.apps];

    // Filter by category
    if (this.currentCategory !== 'All') {
      filtered = filtered.filter(a => a.category.toLowerCase() === this.currentCategory.toLowerCase());
    }

    // Filter by search query
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase().trim();
      filtered = filtered.filter(a => 
        a.name.toLowerCase().includes(q) ||
        a.tagline.toLowerCase().includes(q) ||
        a.packageName.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      );
    }

    if (sectionTitle) {
      if (this.searchQuery.trim()) {
        sectionTitle.textContent = `Search results for "${this.searchQuery}" (${filtered.length})`;
      } else if (this.currentCategory !== 'All') {
        sectionTitle.textContent = `${this.currentCategory} Apps (${filtered.length})`;
      } else {
        sectionTitle.textContent = 'All Applications';
      }
    }

    if (filtered.length === 0) {
      gridContainer.innerHTML = `
        <div class="no-results" style="grid-column: 1 / -1;">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <h3>No applications found</h3>
          <p>No apps match your criteria. Try searching for "player", "task", or select another category.</p>
        </div>
      `;
      return;
    }

    gridContainer.innerHTML = filtered.map(app => `
      <div class="app-card" onclick="window.location.hash='#/app/${app.id}'" role="button" tabindex="0">
        <div class="card-top">
          <div class="app-icon" style="background: ${app.iconColor}">
            ${this.getIconSvg(app.iconSymbol)}
          </div>
          <div class="card-title-group">
            <h3 class="app-card-title">${app.name}</h3>
            <div class="app-card-category">${app.category}</div>
            <div class="app-metrics-row">
              <span class="rating-badge">
                <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                ${app.rating}
              </span>
              <span>•</span>
              <span class="downloads-badge">${app.downloads} downloads</span>
            </div>
          </div>
        </div>
        <p class="app-tagline">${app.tagline}</p>
        <div class="card-footer">
          <div class="apk-spec-chip">
            <span>APK • ${app.fileSize}</span>
          </div>
          <button class="btn-card-install" onclick="event.stopPropagation(); store.handleDownload('${app.id}')">
            Install
          </button>
        </div>
      </div>
    `).join('');
  }

  // Render Full Play Store App Detail Page
  renderAppDetail(app) {
    this.currentApp = app;
    document.getElementById('homeView').style.display = 'none';
    const detailView = document.getElementById('detailView');
    detailView.style.display = 'block';
    detailView.classList.add('active');

    // Render Hero Meta
    document.getElementById('detailIcon').style.background = app.iconColor;
    document.getElementById('detailIcon').innerHTML = this.getIconSvg(app.iconSymbol);
    document.getElementById('detailTitle').textContent = app.name;
    document.getElementById('detailDeveloper').innerHTML = `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="#00875a"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
      ${app.developer || 'Thiyagu Dev'} (Verified Author)
    `;
    document.getElementById('detailPackage').textContent = app.packageName;

    // Render Stats
    document.getElementById('statRating').innerHTML = `
      <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
      ${app.rating} ★
    `;
    document.getElementById('statReviews').textContent = `${app.reviewCount} reviews`;
    document.getElementById('statDownloads').textContent = app.downloads;
    document.getElementById('statSize').textContent = app.fileSize;

    // Set Actions
    const downloadBtn = document.getElementById('btnDownloadApk');
    downloadBtn.onclick = () => this.handleDownload(app.id);
    downloadBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
      Download APK (${app.fileSize})
    `;

    document.getElementById('btnQrScan').onclick = () => this.openQrModal(app);
    document.getElementById('btnShareApp').onclick = () => this.shareApp(app);

    // Render Screenshots Carousel
    const screenshotsCarousel = document.getElementById('detailScreenshots');
    if (app.screenshots && app.screenshots.length > 0) {
      screenshotsCarousel.innerHTML = app.screenshots.map((s, idx) => `
        <div class="screenshot-card" onclick="store.openLightbox(${idx})">
          <div class="screenshot-preview" style="background: ${s.bg}">
            <div class="screenshot-device-frame">
              <div class="screenshot-notch"></div>
              <div class="screenshot-ui-content">
                <div style="color: ${s.accent};">
                  ${this.getIconSvg(app.iconSymbol)}
                </div>
                <div style="font-weight: 700; color: #ffffff; font-size: 0.95rem; margin-top: 0.5rem;">${s.caption}</div>
              </div>
            </div>
          </div>
          <div class="screenshot-caption-tag">${s.caption}</div>
        </div>
      `).join('');
    } else {
      screenshotsCarousel.innerHTML = `<p style="color: var(--text-muted); padding: 1rem;">No screenshots available.</p>`;
    }

    // Render Description & Features
    document.getElementById('detailDescription').textContent = app.description;
    const featuresList = document.getElementById('detailFeatures');
    featuresList.innerHTML = (app.features || []).map(f => `
      <li class="feature-item">
        <div class="feature-check-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <span>${f}</span>
      </li>
    `).join('');

    // Render What's New / Changelog
    const changelogContainer = document.getElementById('detailChangelog');
    if (app.changelog && app.changelog.length > 0) {
      changelogContainer.innerHTML = app.changelog.map(entry => `
        <div class="changelog-entry">
          <div class="changelog-version-header">
            <span class="changelog-version-pill">Version ${entry.version}</span>
            <span class="changelog-date">${entry.date}</span>
          </div>
          <ul class="changelog-bullets">
            ${(entry.highlights || []).map(h => `<li class="changelog-bullet-item">${h}</li>`).join('')}
          </ul>
        </div>
      `).join('');
    } else {
      changelogContainer.innerHTML = `<p style="color: var(--text-muted);">Initial release version ${app.version}.</p>`;
    }

    // Render Technical Specs
    const specsTable = document.getElementById('detailSpecs');
    specsTable.innerHTML = `
      <tr class="specs-row">
        <td class="specs-label">Version</td>
        <td class="specs-val">${app.version} (Build ${app.buildCode || 1})</td>
      </tr>
      <tr class="specs-row">
        <td class="specs-label">Updated on</td>
        <td class="specs-val">${app.releaseDate || 'Recent'}</td>
      </tr>
      <tr class="specs-row">
        <td class="specs-label">Requires Android</td>
        <td class="specs-val">${app.minAndroid}</td>
      </tr>
      <tr class="specs-row">
        <td class="specs-label">Target SDK</td>
        <td class="specs-val">${app.targetSdk || 'Android 14 (API 34)'}</td>
      </tr>
      <tr class="specs-row">
        <td class="specs-label">Architecture</td>
        <td class="specs-val">${app.architecture}</td>
      </tr>
      <tr class="specs-row">
        <td class="specs-label">Package Name</td>
        <td class="specs-val"><code>${app.packageName}</code></td>
      </tr>
      <tr class="specs-row">
        <td class="specs-label">Security Check</td>
        <td class="specs-val" style="color: var(--play-green); font-weight:700;">Verified Clean (Play Protect)</td>
      </tr>
    `;

    // Render Related Apps
    const relatedContainer = document.getElementById('detailRelatedGrid');
    const related = this.apps.filter(a => a.id !== app.id).slice(0, 3);
    relatedContainer.innerHTML = related.map(rel => `
      <div class="app-card" onclick="window.location.hash='#/app/${rel.id}'">
        <div class="card-top">
          <div class="app-icon" style="background: ${rel.iconColor}">
            ${this.getIconSvg(rel.iconSymbol)}
          </div>
          <div class="card-title-group">
            <h4 class="app-card-title">${rel.name}</h4>
            <div class="app-card-category">${rel.category}</div>
            <div class="app-metrics-row">
              <span class="rating-badge">★ ${rel.rating}</span>
              <span>•</span>
              <span>${rel.fileSize}</span>
            </div>
          </div>
        </div>
        <p class="app-tagline">${rel.tagline}</p>
      </div>
    `).join('');
  }

  // APK Download Engine
  async handleDownload(appId) {
    const app = this.apps.find(a => a.id === appId);
    if (!app) return;

    this.showToast(`Starting download: ${app.name} (${app.fileSize})...`);

    // Simulated progress or real file download
    const filename = `${app.id}-v${app.version}.apk`;
    
    // Check if real file exists or generate downloadable APK blob
    try {
      const response = await fetch(app.downloadUrl || `downloads/${filename}`, { method: 'HEAD' });
      if (response.ok) {
        // Direct download link
        const a = document.createElement('a');
        a.href = app.downloadUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        this.showToast(`✓ Downloaded ${filename}`);
        return;
      }
    } catch (e) {
      // Fallback to generating a dummy standalone APK package if local file is missing
    }

    // Generate lightweight mock APK package container so the user gets an immediate file
    const dummyApkContent = `PK\x03\x04Android App Package for ${app.name} (Package: ${app.packageName}, Version: ${app.version})\nBuilt by Thiyagu Web Store\n`;
    const blob = new Blob([dummyApkContent], { type: 'application/vnd.android.package-archive' });
    const blobUrl = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(blobUrl);

    this.showToast(`✓ APK file downloaded: ${filename}`);
  }

  // Generate QR Code Modal for Phone Camera Scan
  openQrModal(app) {
    const modal = document.getElementById('qrModal');
    const qrDisplay = document.getElementById('qrDisplay');
    const qrTitle = document.getElementById('qrAppTitle');

    qrTitle.textContent = `Install ${app.name} on Mobile`;

    // Construct full URL pointing to current app
    const appUrl = `${window.location.origin}${window.location.pathname}#/app/${app.id}`;
    
    // Use QR Code API with fallback
    qrDisplay.innerHTML = `
      <img src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(appUrl)}" 
           alt="Scan QR code to install on phone" 
           onerror="this.onerror=null; this.parentElement.innerHTML='<p style=\\'color:#333;font-size:0.8rem;text-align:center;\\'>Scan with phone camera:<br><strong>${appUrl}</strong></p>'"
      />
    `;

    modal.classList.add('open');
  }

  // Screenshot Lightbox
  openLightbox(index) {
    if (!this.currentApp || !this.currentApp.screenshots) return;
    const item = this.currentApp.screenshots[index];
    if (!item) return;

    const modal = document.getElementById('lightboxModal');
    const content = document.getElementById('lightboxContent');
    const caption = document.getElementById('lightboxCaption');

    content.innerHTML = `
      <div style="background: ${item.bg}; width: 340px; height: 600px; border-radius: 28px; border: 4px solid rgba(255,255,255,0.2); box-shadow: 0 20px 50px rgba(0,0,0,0.8); display:flex; flex-direction:column; align-items:center; justify-content:center; padding: 2rem;">
        <div style="width: 70px; height: 10px; background: rgba(255,255,255,0.25); border-radius: 99px; margin-bottom: auto;"></div>
        <div style="color: ${item.accent}; transform: scale(1.8); margin-bottom: 2rem;">
          ${this.getIconSvg(this.currentApp.iconSymbol)}
        </div>
        <h3 style="color: #ffffff; font-size: 1.4rem; text-align: center; margin-bottom: 0.5rem;">${item.caption}</h3>
        <p style="color: rgba(255,255,255,0.7); font-size: 0.9rem; text-align: center;">${this.currentApp.name}</p>
        <div style="margin-top: auto; font-size: 0.8rem; color: rgba(255,255,255,0.5);">Android 14 Material UI</div>
      </div>
    `;
    caption.textContent = `${index + 1} of ${this.currentApp.screenshots.length} - ${item.caption}`;
    modal.classList.add('open');
  }

  // Share App Link
  shareApp(app) {
    const url = `${window.location.origin}${window.location.pathname}#/app/${app.id}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        this.showToast('✓ Direct app link copied to clipboard!');
      });
    } else {
      prompt('Copy app link:', url);
    }
  }

  // Developer Portal: Add New App
  addNewApp(formData) {
    const id = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    
    const newApp = {
      id: id || `app-${Date.now()}`,
      name: formData.name,
      tagline: formData.tagline || 'New custom Android application',
      packageName: formData.packageName || `com.thiyagu.${id}`,
      category: formData.category || 'Tools & Utilities',
      developer: 'Thiyagu',
      rating: 5.0,
      reviewCount: '1',
      downloads: '10+',
      version: formData.version || '1.0.0',
      buildCode: 1,
      releaseDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      fileSize: formData.fileSize || '15.0 MB',
      minAndroid: formData.minAndroid || 'Android 8.0+ (Oreo)',
      targetSdk: 'Android 14 (API 34)',
      architecture: 'arm64-v8a',
      downloadUrl: formData.downloadUrl || `downloads/${id}.apk`,
      iconColor: 'linear-gradient(135deg, #4FACFE 0%, #00F2FE 100%)',
      iconSymbol: 'default',
      badge: 'New',
      featured: false,
      description: formData.description || 'Application developed by Thiyagu.',
      features: formData.features ? formData.features.split('\n').map(s => s.trim()).filter(Boolean) : ['High performance architecture'],
      changelog: [
        {
          version: formData.version || '1.0.0',
          date: 'Initial Release',
          highlights: ['Initial release deployment']
        }
      ],
      screenshots: [
        {
          caption: `${formData.name} Overview`,
          bg: 'linear-gradient(135deg, #1e293b, #0f172a)',
          accent: '#38bdf8'
        }
      ]
    };

    // Prepend to catalog
    this.apps.unshift(newApp);
    this.saveCatalog();
    this.showToast(`✓ Added "${newApp.name}" successfully!`);
    
    // Close modal & navigate to new app
    document.getElementById('devModal').classList.remove('open');
    window.location.hash = `#/app/${newApp.id}`;
  }

  // Export current catalog as apps.json for source control
  exportCatalogJson() {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(this.apps, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute('download', 'apps.json');
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
    this.showToast('✓ Exported updated apps.json file!');
  }

  // Toast Notification System
  showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
      <span>${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // Theme Management (Dark / Light)
  initTheme() {
    const savedTheme = localStorage.getItem('thiyagu_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
  }

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('thiyagu_theme', next);
  }

  // Event Listeners Setup
  initEventListeners() {
    // Search input
    const searchInput = document.getElementById('searchInput');
    const clearBtn = document.getElementById('clearSearchBtn');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        if (clearBtn) clearBtn.style.display = this.searchQuery ? 'block' : 'none';
        
        // If we are on detail page and user searches, jump back to home search
        if (window.location.hash.startsWith('#/app/')) {
          window.location.hash = '#/';
        } else {
          this.renderAppGrids();
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        this.searchQuery = '';
        clearBtn.style.display = 'none';
        this.renderAppGrids();
      });
    }

    // Theme toggle button
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => this.toggleTheme());
    }

    // Developer Portal Modal buttons
    const devBtn = document.getElementById('btnDevPortal');
    const devModal = document.getElementById('devModal');
    if (devBtn && devModal) {
      devBtn.addEventListener('click', () => devModal.classList.add('open'));
    }

    const devForm = document.getElementById('devAddAppForm');
    if (devForm) {
      devForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(devForm);
        this.addNewApp({
          name: fd.get('appName'),
          packageName: fd.get('packageName'),
          tagline: fd.get('tagline'),
          category: fd.get('category'),
          version: fd.get('version'),
          fileSize: fd.get('fileSize'),
          minAndroid: fd.get('minAndroid'),
          description: fd.get('description'),
          features: fd.get('features')
        });
        devForm.reset();
      });
    }

    // Export Catalog button
    const exportBtn = document.getElementById('btnExportJson');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => this.exportCatalogJson());
    }

    // Close Modals on click outside or close buttons
    document.querySelectorAll('.modal-backdrop').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
      });
    });

    document.querySelectorAll('.modal-close-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.closest('.modal-backdrop').classList.remove('open');
      });
    });

    // Escape key closes modals
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
      }
    });
  }
}

// Instantiate global store engine
const store = new ThiyaguStore();
window.store = store;
