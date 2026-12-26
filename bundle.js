// Steam Atmosphere — standalone Millennium Starlight frontend
const MILLENNIUM_IS_CLIENT_MODULE = true;
const pluginName = "dev.chatgpt.steamseasons";
(window.PLUGIN_LIST ||= {})[pluginName] ||= {};
window.MILLENNIUM_SIDEBAR_NAVIGATION_PANELS ||= {};
let PluginEntryPointMain = function() {
  const __bundle = (function() {
const STORAGE_KEY = 'steam-seasons-millennium-settings-v2';
const SYNC_KEY = 'season-settings';
const WEB_HOSTS = new Set(['store.steampowered.com', 'steamcommunity.com', 'help.steampowered.com', 'checkout.steampowered.com']);
const OWNER_ATTR = 'data-steam-seasons';
const ROOT_ID = 'steam-seasons-particles-v2';
const STYLE_ID = 'steam-seasons-style-v2';
const DESKTOP_BROWSER_SELECTOR = '._1bGewp3tfzqAF6fVTFFUOz, .AG1LMhd36Ls-';
const DESKTOP_WEB_SURFACE = '._1bGewp3tfzqAF6fVTFFUOz ._29p1jfvZ-VdlXK24_7UGsK.Browser, .AG1LMhd36Ls- .oQXl-179fS8-';
const WEB_SNOW_MESSAGE = 'dev.chatgpt.steamseasons.desktop-snow';
const WEB_SNOW_BANK_MESSAGE = 'dev.chatgpt.steamseasons.snow-bank';
const LINUX_X11_BUILD = false;
function clientPlatform(win) {
    const nav = win.navigator;
    for (const value of [nav?.userAgentData?.platform, nav?.platform, nav?.userAgent]) {
        if (/\b(?:Linux|SteamOS)\b/i.test(value || '')) return 'linux';
        if (/\b(?:Windows|Win32|Win64)\b/i.test(value || '')) return 'windows';
    }
    return 'unknown';
}
const SNOW_DENSITY = 3;
const MENU_SNOW_DENSITY_MULTIPLIER = 26;
const SNOW_REFERENCE_AREA = 1600 * 900;
const WEB_SNOW_REFERENCE_AREA = 1100 * 682;
const SNOW_MAX_AREA_SCALE = 2.5;
const SNOW_FRAME_INTERVAL = 1000 / 60;
const SNOW_FLAKE = 4;
const SNOW_BANK_PROFILE = Array.from({ length: 100 }, (_, i) =>
    .88 + .08 * Math.cos(i * .21) + .04 * Math.sin(i * .47));
const SNOW_BANK_RELIEF = SNOW_BANK_PROFILE.map((_, i) =>
    1 - .13 * (1 - Math.cos(i * .34 + .55 * Math.sin(i * .12)))
      - .05 * (1 - Math.sin(i * .53 + .7)));
const PRESETS = {
    minimal: { count: 60, speed: 0.78, wind: 0.30, opacity: 0.62 },
    atmosphere: { count: 78, speed: 1.0, wind: 0.45, opacity: 0.72 },
    festive: { count: 125, speed: 1.0, wind: 0.80, opacity: 0.92 },
};
const DEFAULTS = {
    mode: 'winter', preset: 'atmosphere', ...PRESETS.atmosphere,
    depth: true, accumulation: true, scope: 'library-window',
    goldenGusts: false, summerNight: false,
};
const CSS = `
#${ROOT_ID} {position:fixed!important;
 inset:var(--seasons-top,0px) auto auto var(--seasons-left,0px)!important;
 width:var(--seasons-width,100vw)!important;height:var(--seasons-height,100vh)!important;
 z-index:2147480000!important;pointer-events:none!important;user-select:none!important;
 background:transparent!important;contain:strict;display:block;
 clip-path:var(--seasons-sidebar-clip, none)!important;}
#${ROOT_ID},#${ROOT_ID} * {pointer-events:none!important;}
@media (prefers-reduced-motion:reduce) {#${ROOT_ID} {display:none!important;}}
`;
const MAPLE_PATH = [
    [0, -1], [0.14, -0.52], [0.42, -0.78], [0.34, -0.31], [0.87, -0.20],
    [0.43, 0.1], [0.64, 0.46], [0.18, 0.34], [0, 0.94], [-0.18, 0.34],
    [-0.64, 0.46], [-0.43, 0.1], [-0.87, -0.20], [-0.34, -0.31],
    [-0.42, -0.78], [-0.14, -0.52],
];
const LEAF_COLORS = ['#e0a14e', '#c47c32', '#a94c2b', '#bd6330', '#d9ab59', '#9a5332', '#d6a547'];
const PETAL_COLORS = ['#ffd8e4', '#f0a9c1', '#ffe8ed', '#e9b5da', '#fff0f4'];
const FIREFLY_COLORS = ['#ffe8a1', '#ffe9b7', '#d8f6b5', '#fff2c7'];
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
function normalizeSettings(value) {
    const base = { ...DEFAULTS };
    if (!value || typeof value !== 'object' || Array.isArray(value))
        return base;
    const presets = ['minimal', 'atmosphere', 'festive', 'custom'];
    if (value.mode === 'off')
        base.mode = 'off';
    if (presets.includes(value.preset))
        base.preset = value.preset;
    if (['library-content', 'library-window', 'everywhere'].includes(value.scope))
        base.scope = value.scope;
    else if (value.area === 'content')
        base.scope = 'library-content';
    else if (value.onlyLibrary === false)
        base.scope = 'everywhere';
    const preset = Object.hasOwn(PRESETS, value.preset) ? PRESETS[value.preset] : null;
    for (const [key, [min, max]] of Object.entries({ count: [10, 160], speed: [0.4, 2.5], wind: [0, 2], opacity: [0.15, 1] })) {
        const setting = preset?.[key] ?? value[key];
        if (Number.isFinite(setting)) {
            base[key] = clamp(setting, min, max);
        }
    }
    base.count = Math.round(base.count);
    for (const key of ['depth', 'accumulation', 'goldenGusts', 'summerNight'])
        if (typeof value[key] === 'boolean')
            base[key] = value[key];
    return base;
}
function readSettings(win = window) {
    try {
        const raw = win.localStorage.getItem(STORAGE_KEY);
        if (raw)
            return normalizeSettings(JSON.parse(raw));
    }
    catch (_) { }
    // New settings start with Winter + Atmosphere.
    return { ...DEFAULTS };
}
function mainWindowDocument(win, master) {
    const main = (win.SteamUIStore || master.SteamUIStore)?.WindowStore?.MainWindowInstance;
    return main?.m_popup?.document || main?.BrowserWindow?.document || main?.m_BrowserWindow?.document || null;
}
function isDesktopShell(win, doc, master) {
    if (win.location?.hostname !== 'steamloopback.host')
        return false;
    const mainDocument = mainWindowDocument(win, master);
    return mainDocument ? mainDocument === doc : Boolean(doc.querySelector('.ContentFrame, .RGNMWtyj73_-WdhflrmuY, .q3O-Z2poN58-, .AG1LMhd36Ls-'));
}

function desktopLibraryVisible(doc) {
    // Steam Enhanced can override display:none to show only the retained game list.
    const library = doc.querySelector('.RGNMWtyj73_-WdhflrmuY._3WJCt_OkjPA6npxOtguSt5, .q3O-Z2poN58-.HlxcAb-IEBU-');
    return Boolean(library && library.style.display !== 'none' && library.getClientRects().length);
}

function browserSidebarClip(doc, width, height) {
    const panels = doc.querySelectorAll(
        'body[data-se-store-list]:not(.se-list-hidden) .RGNMWtyj73_-WdhflrmuY > ._3xRRJfD2xy95i9NhJxLTp0 > ._9sPoVBFyE_vE87mnZJ5aB, ' +
        'body[data-se-fdock] > .se-fdock:not([hidden])');
    const paths = [];
    for (const panel of panels) {
        const rect = panel.getBoundingClientRect();
        const left = Math.max(0, rect.left);
        const top = Math.max(0, rect.top);
        const right = Math.min(width, rect.right);
        const bottom = Math.min(height, rect.bottom);
        if (right - left > 1 && bottom - top > 1)
            paths.push(`M${left} ${top}H${right}V${bottom}H${left}Z`);
    }
    return paths.length ? `path("${paths.join(' ')}")` : '';
}

function isBrowserShell(win, doc, master) {
    try {
        if (!isDesktopShell(win, doc, master))
            return false;
        const browser = doc.querySelector(DESKTOP_BROWSER_SELECTOR);
        if (browser)
            return !browser.hidden && browser.style.display !== 'none';
        if (desktopLibraryVisible(doc))
            return false;
        const main = (win.SteamUIStore || master.SteamUIStore)?.WindowStore?.MainWindowInstance;
        const route = main?.LocationPathName || main?.m_history?.location?.pathname ||
            (win.MainWindowBrowserManager || master.MainWindowBrowserManager)?.m_lastLocation?.pathname ||
            win.location.pathname;
        return /^\/(?:store|browser|community|profile|help|news)(?:\/|$)/i.test(route);
    }
    catch (_) {
        return false;
    }
}
function isLibraryWindow(win, doc, master = win) {
    try {
        const href = String(win.location?.href || '');
        if (/^(?:steam:\/\/open\/library(?:[/?#]|$))|\/library\.html(?:[?#]|$)/i.test(href))
            return true;
        const location = win.location;
        if (location?.hostname !== 'steamloopback.host')
            return /^(?:file:|about:|steam:)/i.test(href) &&
                Boolean(doc.querySelector('#libraryroot, [class*="gamepadlibrary_"]'));

        // The desktop shell has a fixed index.html URL, even when it displays another section.
        const main = (win.SteamUIStore || master.SteamUIStore)?.WindowStore?.MainWindowInstance;
        const mainDocument = mainWindowDocument(win, master);
        const library = doc.querySelector('.LeftListSizableContainer, ._3x1HklzyDs4TEjACrRO2tB, #libraryroot, [class*="libraryhome_"], [class*="appdetails_"]');
        const isDesktopWindow = mainDocument ? mainDocument === doc
            : Boolean(library || doc.querySelector('.ContentFrame, .RGNMWtyj73_-WdhflrmuY, .q3O-Z2poN58-, .AG1LMhd36Ls-'));
        if (!isDesktopWindow)
            return false;
        if (desktopLibraryVisible(doc))
            return true;
        const route = main?.LocationPathName || main?.m_history?.location?.pathname ||
            (win.MainWindowBrowserManager || master.MainWindowBrowserManager)?.m_lastLocation?.pathname ||
            location.pathname;
        if (/^\/(?:library|browser|store|community|friends|chat|downloads|settings)(?:\/|$)/i.test(route))
            return /^\/library(?:\/|$)/i.test(route);
        return Boolean(library?.getClientRects().length);
    }
    catch (_) {
        return false;
    }
}
function surfaceBounds(win, nodes, width, height, preferRounded = false) {
    let first = null;
    for (const node of nodes) {
        if (!node) continue;
        const rect = node.getBoundingClientRect();
        const left = Math.max(0, rect.left);
        const top = Math.max(0, rect.top);
        const right = Math.min(width, rect.right);
        const bottom = Math.min(height, rect.bottom);
        if (right - left > 1 && bottom - top > 1) {
            const style = win.getComputedStyle(node);
            const radii = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map(corner => {
                const [horizontal, vertical = horizontal] = style['border' + corner + 'Radius'].split(/\s+/);
                const pixels = (value, dimension) =>
                    (parseFloat(value) || 0) * (value.endsWith('%') ? dimension / 100 : 1);
                return { x: pixels(horizontal, rect.width), y: pixels(vertical, rect.height) };
            });
            const bounds = {
                left, top, width: right - left, height: bottom - top,
                clip: radii.some(radius => radius.x && radius.y) ? radii : null,
                bottomLeft: radii[3].x,
                bottomRight: radii[2].x,
            };
            if (!preferRounded || bounds.clip)
                return bounds;
            first ??= bounds;
        }
    }
    return first;
}
function libraryContentBounds(win, doc, width, height) {
    const selectors = ['.AppDetailsTransitionGroup', '.LibraryHome', '.AppDetailsMain, ._2Nq6ov7A1hGcHXVOXNt_OE'];
    return surfaceBounds(win, selectors.map(selector => doc.querySelector(selector)), width, height);
}

class SeasonalEffects {
    win;
    doc;
    root = null;
    css = null;
    ctx = null;
    settings;
    started = false;
    activeSeason = null;
    visible = false;
    reduced = false;
    width = 0;
    height = 0;
    dpr = 1;
    particles = [];
    leaves = [];
    bank = new Array(SNOW_BANK_PROFILE.length).fill(0);
    bankGradient = null;
    raf = null;
    usedTimeout = false;
    checkTimer = null;
    routeTimer = null;
    lastTick = 0;
    nextSnowFrame = 0;
    elapsed = 0;
    winterMotion = null;
    spawnBucket = 0;
    areaBounds = null;
    banner = null;
    mountObserver = null;
    winterFrame = null;
    webLayer = null;
    constructor(win, doc, init, master = win) {
        this.win = win;
        this.doc = doc;
        this.master = master;
        this.settings = normalizeSettings(init || readSettings(win));
    }
    getSettings() { return { ...this.settings }; }
    setSettings(patch) {
        const last = this.settings;
        this.settings = normalizeSettings({ ...last, ...patch });
        const reset = last.mode !== this.settings.mode || last.scope !== this.settings.scope ||
            last.summerNight !== this.settings.summerNight;
        if (this.started && !reset && !this.areaBounds?.menu && this.activeSeason === 'winter' && this.particles.length &&
            (last.preset !== this.settings.preset ||
                this.hasLayeredSnow(last) !== this.hasLayeredSnow(this.settings))) {
            const previous = this.particles;
            const count = this.winterParticleCount();
            this.particles = Array.from({length: count}, (_, index) => {
                const next = this.makeParticle(true);
                // Keep a representative spread of visible flakes when the new preset is sparser.
                const old = index < previous.length
                    ? previous[Math.floor(index * previous.length / Math.min(count, previous.length))] : null;
                if (old) {
                    for (const key of ['x', 'y', 'vx', 'phase', 'freq', 'angle'])
                        next[key] = old[key];
                }
                return next;
            });
        }
        if (this.started)
            this.refresh(true, reset);
        return this.getSettings();
    }
    hasLayeredSnow(settings) {
        return settings.preset === 'atmosphere' && settings.depth;
    }
    start() {
        if (this.started)
            return;
        this.started = true;
        this.doc.addEventListener('visibilitychange', this.onVisibility);
        this.win.addEventListener?.('resize', this.onResize);
        this.win.addEventListener?.('focus', this.onVisibility);
        if (this.win.location?.hostname === 'steamloopback.host') {
            this.win.addEventListener?.('popstate', this.onVisibility);
            this.doc.addEventListener('click', this.onRouteClick, true);
        }
        if (WEB_HOSTS.has(this.win.location?.hostname)) {
            if (this.doc.documentElement)
                this.attach();
            else {
                this.mountObserver = new this.win.MutationObserver(this.onReady);
                this.mountObserver.observe(this.doc, { childList: true });
            }
        }
        else if (this.doc.readyState === 'loading')
            this.doc.addEventListener('DOMContentLoaded', this.onReady, { once: true });
        else
            this.attach();
        this.checkTimer = this.win.setInterval(() => this.refresh(false), 500);
    }
    stop() {
        this.started = false;
        this.cancelFrame();
        this.stopRenderWorker();
        if (this.checkTimer !== null)
            this.win.clearInterval(this.checkTimer);
        this.checkTimer = null;
        this.win.clearTimeout(this.routeTimer);
        this.routeTimer = null;
        this.doc.removeEventListener('click', this.onRouteClick, true);
        this.win.removeEventListener?.('popstate', this.onVisibility);
        this.win.removeEventListener?.('focus', this.onVisibility);
        this.doc.removeEventListener('DOMContentLoaded', this.onReady);
        this.mountObserver?.disconnect();
        this.mountObserver = null;
        this.browserObserver?.disconnect();
        this.browserObserver = null;
        this.browserWrapper = null;
        this.doc.removeEventListener('visibilitychange', this.onVisibility);
        this.win.removeEventListener?.('resize', this.onResize);
        this.root?.remove();
        this.css?.remove();
        this.root = null;
        this.css = null;
        this.ctx = null;
        this.particles = [];
        this.leaves = [];
        this.activeSeason = null;
        this.visible = false;
    }
    onReady = () => this.attach();
    onVisibility = () => this.refresh(false);
    onResize = () => this.refresh(false);
    observeBrowserWrapper() {
        const browser = this.doc.querySelector(DESKTOP_BROWSER_SELECTOR);
        if (browser === this.browserWrapper)
            return;
        this.browserWrapper = browser;
        this.browserObserver?.disconnect();
        if (browser && this.win.MutationObserver) {
            this.browserObserver ??= new this.win.MutationObserver(this.onVisibility);
            // Steam changes the wrapper's display alongside handing off the native web view.
            this.browserObserver.observe(browser, {
                childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'hidden'],
            });
        }
    }
    onRouteClick = event => {
        if (!event.target?.closest?.('a[href*="/library"], a[href*="/browser"], .supernav, [class*="supernav_"]'))
            return;
        this.win.clearTimeout(this.routeTimer);
        // React commits the tab change after the click handler.
        this.routeTimer = this.win.setTimeout(() => {
            this.routeTimer = null;
            this.refresh(false);
        }, 60);
    };
    attach() {
        const webRoot = WEB_HOSTS.has(this.win.location?.hostname) ? this.doc.documentElement : null;
        const canvasHost = webRoot || this.doc.body;
        const styleHost = this.doc.head || webRoot;
        if (!this.started || !canvasHost || !styleHost || this.root)
            return;
        this.mountObserver?.disconnect();
        this.mountObserver = null;
        // Remove stale owned DOM from an earlier version or a hot-reload.
        this.doc.querySelectorAll(`[${OWNER_ATTR}="true"]`).forEach((node) => node.remove());
        const css = this.doc.createElement('style');
        css.id = STYLE_ID;
        css.setAttribute(OWNER_ATTR, 'true');
        css.textContent = CSS;
        styleHost.appendChild(css);
        const canvas = this.doc.createElement('canvas');
        canvas.id = ROOT_ID;
        canvas.setAttribute(OWNER_ATTR, 'true');
        canvas.setAttribute('aria-hidden', 'true');
        canvasHost.appendChild(canvas);
        this.root = canvas;
        this.css = css;
        this.areaBounds = null;
        // A replacement canvas needs a fresh backing store even at the same size.
        this.width = 0;
        this.height = 0;
        try {
            this.ctx = canvas.getContext('2d', { alpha: true });
        }
        catch (_) {
            this.ctx = null;
        }
        if (!this.ctx) {
            this.root.remove();
            this.css.remove();
            this.root = null;
            this.css = null;
            return;
        }
        if (this.settings.scope !== 'library-content')
            this.resize();
        this.refresh(true, true);
    }
    startRenderWorker(canvas) {
        if (this.renderWorkerFailed || typeof this.win.Worker !== 'function' ||
            typeof canvas.transferControlToOffscreen !== 'function')
            return false;
        let url;
        try {
            const content = new this.win.Blob([SNOW_WORKER_SOURCE], {type:'text/javascript'});
            url = this.win.URL.createObjectURL(content);
            const worker = new this.win.Worker(url);
            this.renderWorker = worker;
            this.renderWorkerUrl = url;
            worker.onmessage = event => {
                if (event.data?.landing) {
                    this.webSnowBank?.land(...event.data.landing);
                } else if (event.data === 'ready') {
                    canvas.dataset.snowRenderer = 'worker';
                    this.win.URL.revokeObjectURL(url);
                    this.renderWorkerUrl = null;
                }
            };
            worker.onerror = event => {
                event.preventDefault();
                this.fallbackRenderWorker();
            };
            const surface = canvas.transferControlToOffscreen();
            worker.postMessage({surface}, [surface]);
            return true;
        } catch (_) {
            if (url && !this.renderWorker)
                this.win.URL.revokeObjectURL(url);
            this.stopRenderWorker();
            this.renderWorkerFailed = true;
            return false;
        }
    }
    stopRenderWorker() {
        this.renderWorker?.terminate();
        if (this.renderWorkerUrl)
            this.win.URL.revokeObjectURL(this.renderWorkerUrl);
        this.renderWorker = null;
        this.renderWorkerUrl = null;
        this.renderWorkerState = null;
    }
    fallbackRenderWorker() {
        this.stopRenderWorker();
        this.renderWorkerFailed = true;
        this.root?.remove();
        this.root = null;
        this.attach();
    }
    syncRenderWorker(eligible, bounds, reset) {
        const view = this.win;
        const width = bounds?.width ?? view.innerWidth;
        const height = bounds?.height ?? view.innerHeight;
        const state = {
            visible: eligible && width > 1 && height > 1,
            sharedBank: !!this.sharedBank, width, height, dpr: view.devicePixelRatio, bounds, settings: this.settings,
        };
        const key = JSON.stringify(state);
        if (key !== this.renderWorkerState || reset) {
            this.renderWorkerState = key;
            this.renderWorker.postMessage({...state, reset});
        }
    }
    resize() {
        if (!this.root || !this.ctx || this.doc.hidden)
            return false;
        const w = this.areaBounds?.width ?? (Number(this.win.innerWidth) || this.doc.documentElement.clientWidth);
        const h = this.areaBounds?.height ?? (Number(this.win.innerHeight) || this.doc.documentElement.clientHeight);
        // Minimized CEF windows can briefly report an empty viewport.
        if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 1 || h <= 1)
            return false;
        const dpr = Math.min(1.6, Math.max(1, Number(this.win.devicePixelRatio) || 1));
        if (w === this.width && h === this.height && dpr === this.dpr)
            return true;
        const oldWidth = this.width, oldHeight = this.height;
        this.width = w;
        this.height = h;
        this.dpr = dpr;
        this.root.width = Math.round(w * this.dpr);
        this.root.height = Math.round(h * this.dpr);
        this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        if (oldWidth > 0 && oldHeight > 0) {
            // Preserve coverage on both shrink and restore, instead of clamping
            // particles into the old small rectangle (or onto its edges).
            for (const p of this.particles) {
                const fraction = p.x / oldWidth;
                p.x = (this.activeSeason === 'winter' ? clamp(fraction, 0, 1) : fraction) * w;
                p.y *= h / oldHeight;
            }
            for (const leaf of this.leaves) {
                leaf.x *= w / oldWidth;
                leaf.y = h - (oldHeight - leaf.y);
            }
            if (this.activeSeason === 'winter' && this.particles.length && (w !== oldWidth || h !== oldHeight))
                this.adjustWinterCoverage();
        }
        return true;
    }
    setAreaBounds(bounds) {
        const previous = this.areaBounds;
        this.areaBounds = bounds;
        for (const key of ['left', 'top', 'width', 'height']) {
            if (bounds && bounds[key] !== previous?.[key])
                this.root.style.setProperty('--seasons-' + key, bounds[key] + 'px');
            else if (!bounds && previous)
                this.root.style.removeProperty('--seasons-' + key);
        }
    }
    refresh(force = false, reset = false) {
        if (!this.started)
            return;
        if (!this.root || !this.css) {
            this.attach();
            return;
        }
        if (!this.root.isConnected || !this.css.isConnected) {
            this.stopRenderWorker();
            this.root = null;
            this.css = null;
            this.ctx = null;
            this.attach();
            return;
        }
        this.reduced = !!this.win.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
        const target = this.settings.mode === 'off' ? null : 'winter';
        const { scope } = this.settings;
        const contentOnly = scope === 'library-content';
        const nativeSnow = LINUX_X11_BUILD && scope === 'everywhere';
        const available = !nativeSnow && !this.doc.hidden && !this.reduced && Boolean(target);
        const webPage = WEB_HOSTS.has(this.win.location?.hostname);
        const inLibrary = available && !webPage && isLibraryWindow(this.win, this.doc, this.master);
        const menuPopup = !webPage && (this.win.name?.startsWith('menu_') ||
            this.win.name?.startsWith('contextmenu_') ||
            this.doc.documentElement?.classList.contains('_14wqdluDeDnnEcg3OSLEmd') ||
            this.doc.documentElement?.classList.contains('_75X6HzwBhoc-') ||
            this.doc.body?.classList.contains('ContextMenuPopupBody'));
        const width = this.win.innerWidth, height = this.win.innerHeight;
        let bounds = null;
        if (contentOnly && inLibrary)
            bounds = libraryContentBounds(this.win, this.doc, width, height);
        else if (available && menuPopup && scope === 'everywhere') {
            const menu = this.doc.querySelector('.PP7LM0Ow1K5qkR8WElLpt.visible, .tWKaLgB0owM-.visible, .apbdBQdS9vE-.visible, .YdiQsZuXg2E-, .apbdBQdS9vE-, .tWKaLgB0owM-, .contextMenu.visible, [role="menu"]');
            if (menu && this.win.getComputedStyle(menu).visibility !== 'hidden') {
                const contents = menu.querySelector('._2EstNjFIIZm_WUSKm5Wt7n, .OFr-eEHnljA-, .contextMenuContents, .MenuPopup');
                const surface = surfaceBounds(this.win, [contents, menu], width, height);
                // Clip to the painted menu surface, including when its corners are square.
                if (surface)
                    bounds = {...surface, menu: true};
            }
        }
        const menuClock = !!bounds?.menu;
        if (menuClock !== !!this.useMenuClock) {
            this.cancelFrame();
            this.useMenuClock = menuClock;
            this.lastTick = this.nextSnowFrame = 0;
            // Steam may reuse a full-window popup for a much smaller menu.
            if (menuClock) {
                this.particles.length = 0;
                this.spawnBucket = 0;
            }
        }
        this.setAreaBounds(bounds);
        const desktopAcrossSteam = available && scope === 'everywhere' && !webPage && !menuPopup &&
            isDesktopShell(this.win, this.doc, this.master);
        if (desktopAcrossSteam || this.webLayer)
            this.observeBrowserWrapper();
        const browserShell = desktopAcrossSteam && isBrowserShell(this.win, this.doc, this.master);
        this.sharedBank = !!this.webSnowBank?.fx.ctx && scope === 'everywhere' && !!target && this.settings.accumulation;
        this.webSnowBank?.update(this.sharedBank && available, browserShell);
        // Occluding Steam with a native menu must not reorder the web view.
        const desktopCoversWeb = this.webLayer?.update(Boolean(target) && scope === 'everywhere' &&
            !this.reduced && isBrowserShell(this.win, this.doc, this.master));
        const canCoverPendingWeb = browserShell && this.webLayer && !this.webLayer.surface;
        const sidebarClip = browserShell && !desktopCoversWeb && !canCoverPendingWeb
            ? browserSidebarClip(this.doc, width, height) : '';
        if (this.root.style.getPropertyValue('--seasons-sidebar-clip') !== sidebarClip) {
            if (sidebarClip)
                this.root.style.setProperty('--seasons-sidebar-clip', sidebarClip);
            else
                this.root.style.removeProperty('--seasons-sidebar-clip');
        }
        const eligible = available && (scope === 'everywhere'
            ? webPage || (menuPopup ? Boolean(bounds) :
                !browserShell || desktopCoversWeb || canCoverPendingWeb || Boolean(sidebarClip))
            : inLibrary && (!contentOnly || Boolean(bounds)));
        // Steam can publish MainWindowInstance after the initial canvas is attached.
        if (target === 'winter' && eligible && !this.renderWorker && !this.renderWorkerFailed &&
            typeof SNOW_WORKER_SOURCE === 'string' && isDesktopShell(this.win, this.doc, this.master)) {
            const canvas = this.root.cloneNode(false);
            if (this.startRenderWorker(canvas)) {
                this.cancelFrame();
                this.root.replaceWith(canvas);
                this.root = canvas;
                this.ctx = null;
                this.particles = [];
            } else {
                this.renderWorkerFailed = true;
            }
        }
        const wasVisible = this.visible;
        this.visible = eligible;
        // Keep the last frame if a native popup briefly occludes the window.
        if (!this.doc.hidden || this.reduced || !target || reset)
            this.root.style.display = eligible ? 'block' : 'none';
        if (this.renderWorker) {
            this.syncRenderWorker(eligible, bounds, reset);
            return;
        }
        const drawable = eligible && this.resize();
        const bannerEffect = target === 'summer' && this.settings.summerNight;
        this.banner = eligible && inLibrary && bannerEffect
            ? this.doc.querySelector('.AppDetailsMain .TopCapsule, .AppDetailsTransitionGroup .TopCapsule') : null;
        if (target !== this.activeSeason || reset) {
            this.activeSeason = target;
            this.particles = [];
            this.leaves = [];
            this.bank.fill(0);
            this.spawnBucket = 0;
            this.lastTick = 0;
            this.nextSnowFrame = 0;
            this.elapsed = 0;
            this.winterMotion = null;
        }
        if (drawable && this.winterFrame) {
            const frame = this.winterFrame;
            this.winterFrame = null;
            if (target === 'winter')
                this.restoreWinterFrame(frame);
        }
        if (drawable && this.particles.length === 0 && (reset || !wasVisible || this.lastTick === 0) &&
            !(target === 'summer' && this.settings.summerNight && this.banner)) {
            // Steam can initialize the effect while the view is still hidden.
            this.seedParticles();
        }
        const limit = this.settings.count;
        if (force && target !== 'winter' && this.particles.length > limit)
            this.particles.length = limit;
        if (!eligible) {
            this.cancelFrame();
            this.lastTick = 0;
            this.nextSnowFrame = 0;
        }
        else if (this.raf === null) {
            // Paint before returning from WebKit startup so the first frame already has snow.
            if (webPage && drawable && (reset || !wasVisible))
                this.draw(this.win.performance.now());
            else
                this.requestFrame();
        }
    }
    seedParticles() {
        if (this.areaBounds?.menu && this.activeSeason === 'winter') {
            this.spawnBucket = 0;
            const count = this.winterParticleCount();
            const columns = Math.max(1, Math.round(Math.sqrt(count * this.width / this.height)));
            const rows = Math.ceil(count / columns);
            for (let i = 0; i < count; i++) {
                const particle = this.makeParticle(false);
                particle.x = (i % columns + rnd(.15, .85)) * this.width / columns;
                particle.y = (Math.floor(i / columns) + rnd(.1, .9)) * this.height / rows;
                particle.menuColumn = i % columns;
                particle.menuColumns = columns;
                this.particles.push(particle);
            }
            return;
        }
        const count = this.activeSeason === 'winter'
            ? this.winterParticleCount()
            : Math.ceil(this.settings.count * .65);
        for (let i = 0; i < count; i++)
            this.particles.push(this.makeParticle(true));
    }
    winterParticleCount() {
        const area = this.width * this.height;
        const areaScale = area / SNOW_REFERENCE_AREA;
        let densityScale = clamp(areaScale, 1, SNOW_MAX_AREA_SCALE);
        if (this.areaBounds?.menu)
            densityScale = Math.min(areaScale * MENU_SNOW_DENSITY_MULTIPLIER, SNOW_MAX_AREA_SCALE);
        else if (WEB_HOSTS.has(this.win.location?.hostname))
            densityScale = Math.min(area, 2560 * 1440) / WEB_SNOW_REFERENCE_AREA;
        return Math.max(1, Math.round(this.settings.count * SNOW_DENSITY * densityScale));
    }
    adjustWinterCoverage() {
        if (this.areaBounds?.menu) return;
        const count = this.winterParticleCount();
        if (this.particles.length > count) {
            const previous = this.particles;
            this.particles = Array.from({length: count}, (_, i) =>
                previous[Math.floor(i * previous.length / count)]);
        }
        while (this.particles.length < count)
            this.particles.push(this.makeParticle(true));
    }
    restoreWinterFrame(frame) {
        const fields = ['x', 'y', 'z', 'size', 'vx', 'vy', 'phase', 'freq', 'wobble', 'spin', 'angle', 'alpha', 'type'];
        if (!Array.isArray(frame.particles) || !Number.isFinite(frame.elapsed))
            return;
        this.elapsed = clamp(frame.elapsed, 0, 1e7);
        this.particles = frame.particles.slice(0, this.winterParticleCount())
            .filter(p => p && fields.every(field => Number.isFinite(p[field])) && p.size > 0 && p.size < 16)
            .map(p => ({
                ...Object.fromEntries(fields.map(field => [field, p[field]])),
                x: clamp(p.x, -.2, 1.2) * this.width,
                y: clamp(p.y, -.2, 1.2) * this.height,
                color: '#edf6ff',
            }));
        this.adjustWinterCoverage();
        if (Array.isArray(frame.bank) && frame.bank.length === this.bank.length)
            this.bank = frame.bank.map(height => Number.isFinite(height) ? clamp(height, 0, 27) : 0);
    }
    cancelFrame() {
        if (this.raf === null)
            return;
        if (this.menuTimerHost) {
            this.menuTimerHost.clearTimeout(this.raf);
            this.menuTimerHost = null;
        } else if (this.usedTimeout)
            this.win.clearTimeout(this.raf);
        else
            this.win.cancelAnimationFrame?.(this.raf);
        this.raf = null;
    }
    requestFrame() {
        if (!this.started || !this.visible || this.raf !== null)
            return;
        if (this.useMenuClock) {
            // A native menu can stop receiving animation frames while hovered.
            // Schedule only visible menus from the persistent client window.
            const host = this.master;
            this.menuTimerHost = host;
            this.raf = host.setTimeout(() => {
                this.raf = null;
                this.menuTimerHost = null;
                if (this.win.closed || !this.started || !this.visible) return;
                this.draw(host.performance.now());
            }, 17);
            return;
        }
        if (typeof this.win.requestAnimationFrame === 'function') {
            this.usedTimeout = false;
            this.raf = this.win.requestAnimationFrame((t) => { this.raf = null; this.draw(t); });
        }
        else {
            this.usedTimeout = true;
            this.raf = this.win.setTimeout(() => { this.raf = null; this.draw(Date.now()); }, 33);
        }
    }
    makeParticle(warmup = false) {
        const season = this.activeSeason || 'winter';
        const layeredSnow = season === 'winter' && this.hasLayeredSnow(this.settings);
        const depth = this.settings.depth ? Math.random() : .58;
        const z = layeredSnow
            ? depth < .36 ? rnd(.08, .27) : depth < .95 ? rnd(.45, .68) : rnd(.86, .98)
            : this.settings.depth ? Math.pow(depth, .85) : depth;
        if (season === 'rain') {
            return {
                x: rnd(0, this.width),
                y: warmup ? rnd(0, this.height) : rnd(-55, -8),
                z, size: rnd(15, 23) + z * z * 38,
                vy: rnd(240, 325) * (.65 + z * .9),
                alpha: rnd(.29, .46) * (.35 + z * .65),
            };
        }
        const flake = season === 'winter' && Math.random() < (layeredSnow ? (z > .85 ? .6 : 0) : .045);
        const size = (season === 'winter' ? (flake ? rnd(1.35, 2.45) : rnd(.85, 1.35)) : season === 'summer' ? rnd(2.1, 4.1) :
            season === 'spring' ? rnd(4.5, 8.2) : rnd(4.3, 9.2)) * (.55 + z * 1.42);
        const speed = (season === 'winter' ? rnd(16, 29) : season === 'summer' ? rnd(3, 9) :
            season === 'spring' ? rnd(16, 31) : rnd(24, 49)) * (.43 + z * .9);
        const alpha = season === 'winter'
            ? rnd(.62, .96) * (layeredSnow ? .40 + z * .60 : .58 + z * .42)
            : (season === 'summer' ? rnd(.57, .98) : rnd(.48, .95)) * (.42 + z * .58);
        const color = season === 'autumn' ? LEAF_COLORS[Math.floor(rnd(0, LEAF_COLORS.length))] :
            season === 'spring' ? PETAL_COLORS[Math.floor(rnd(0, PETAL_COLORS.length))] :
                season === 'summer' ? FIREFLY_COLORS[Math.floor(rnd(0, FIREFLY_COLORS.length))] : '#edf6ff';
        return {
            x: season === 'winter' && warmup ? rnd(0, this.width) : rnd(-20, this.width + 20),
            y: season === 'winter' && this.areaBounds?.menu ? 0 :
                season === 'summer' ? (warmup ? rnd(0, this.height) : rnd(this.height + 4, this.height + 36)) :
                warmup ? (season === 'winter' ? rnd(0, this.height) : rnd(-12, this.height + 15)) : rnd(-40, -5),
            z, size, vy: season === 'summer' ? -speed : speed, vx: 0,
            phase: rnd(0, Math.PI * 2), freq: rnd(.7, 2.1),
            wobble: season === 'summer' ? rnd(5, 13) : rnd(2.5, 9) * (1.1 - z * .5),
            spin: season === 'winter' ? rnd(-1.2, 1.2) : season === 'summer' ? rnd(-.4, .4) : rnd(-2.0, 2.0),
            angle: rnd(0, 6.283), alpha, color, type: flake ? SNOW_FLAKE : Math.floor(rnd(0, 4))
        };
    }
    snowBankLimit() {
        return this.settings.preset === 'festive' ? 27 : 19;
    }
    snowBank(x, size) {
        if (!this.settings.accumulation || this.areaBounds?.menu)
            return;
        const center = Math.round(clamp(x / this.width, 0, 1) * (this.bank.length - 1));
        const impact = clamp(size * .15, .15, 1.2);
        const cap = this.snowBankLimit();
        for (let k = -3; k <= 3; k++) {
            const i = center + k;
            if (i < 0 || i >= this.bank.length)
                continue;
            const gain = impact * Math.exp(-k * k / 5);
            this.bank[i] = Math.min(cap * SNOW_BANK_PROFILE[i], this.bank[i] + gain);
        }
    }
    settleSnowBank(dt) {
        const cap = this.snowBankLimit();
        for (let i = 0; i < this.bank.length; i++) {
            const height = this.bank[i];
            const settled = Math.max(0, height - dt * (.018 + .003 * height));
            this.bank[i] = Math.min(cap * SNOW_BANK_PROFILE[i], settled);
        }
    }
    settleLeaf(p) {
        if (!this.settings.accumulation)
            return;
        const size = p.size * .67;
        const left = this.areaBounds?.bottomLeft || 0;
        const right = this.areaBounds?.bottomRight || 0;
        if ((left && p.x < left + size) || (right && p.x > this.width - right - size))
            return;
        if (this.leaves.length >= 115)
            this.leaves.shift();
        // Lightweight decorative scattering; never a solid overlay over the UI.
        this.leaves.push({ x: clamp(p.x, 0, this.width), y: this.height - rnd(1.5, 9.0), size,
            angle: p.angle, color: p.color, alpha: p.alpha * .8, type: p.type });
    }
    draw(time) {
        if (!this.started || !this.visible || !this.ctx || !this.root)
            return;
        if (this.doc.hidden) {
            this.refresh(false);
            return;
        }
        // CEF may restore a window without delivering resize before its next frame.
        if (!this.resize()) {
            this.requestFrame();
            return;
        }
        if (this.activeSeason === 'winter' && this.lastTick === 0 && !this.particles.length)
            this.refresh(false);
        const winter = this.activeSeason === 'winter';
        // Schedule against the previous deadline so fractional refresh intervals do not accumulate drift.
        if (winter ? time + .5 < this.nextSnowFrame : this.lastTick && time - this.lastTick < 31) {
            this.requestFrame();
            return;
        }
        const dt = this.lastTick ? clamp((time - this.lastTick) / 1000, 0, .06) : winter ? 1 / 60 : .033;
        if (winter) {
            const scheduled = this.nextSnowFrame || time;
            this.nextSnowFrame = (time - scheduled >= SNOW_FRAME_INTERVAL ? time : scheduled) + SNOW_FRAME_INTERVAL;
        }
        this.lastTick = time;
        this.elapsed += dt;
        const ctx = this.ctx, season = this.activeSeason;
        if (!season) {
            this.requestFrame();
            return;
        }
        ctx.clearRect(0, 0, this.width, this.height);
        const clip = this.areaBounds?.clip ?? (this.areaBounds?.menu ? 0 : null);
        if (clip !== null) {
            // Clip the particles in the canvas so Steam can composite a plain transparent layer.
            ctx.save();
            ctx.beginPath();
            const inset = this.areaBounds?.menu ? Math.min(2, this.width / 4, this.height / 4) : 0;
            ctx.roundRect(inset, inset, this.width - 2 * inset, this.height - 2 * inset, clip);
            ctx.clip();
        }
        const s = this.settings;
        const banner = this.banner?.isConnected ? this.banner.getBoundingClientRect() : null;
        if (season === 'summer' && s.summerNight && banner) {
            this.paintNight(ctx, banner);
            if (clip !== null)
                ctx.restore();
            this.requestFrame();
            return;
        }
        let gust = Math.sin(this.elapsed * .21) * .55 + Math.sin(this.elapsed * .67) * .22;
        if (season === 'autumn' && s.goldenGusts) {
            const progress = (this.elapsed % 15 - 7) / 3.5;
            if (progress > 0 && progress < 1)
                gust += 2.2 * Math.sin(Math.PI * progress) ** 2;
        }
        const targetWind = (.21 + gust) * s.wind;
        let wind = targetWind, fallSpeed = s.speed, opacity = s.opacity, gentleDrift = 0;
        if (season === 'winter') {
            const gentleTarget = s.preset === 'atmosphere' ? 1 : 0;
            const motion = this.winterMotion ??= { wind: s.wind, fallSpeed, opacity, gentleDrift: gentleTarget };
            const blend = 1 - Math.exp(-dt * 2.8);
            wind = motion.wind += (s.wind - motion.wind) * (1 - Math.exp(-dt / 1.8));
            fallSpeed = motion.fallSpeed += (fallSpeed - motion.fallSpeed) * blend;
            opacity = motion.opacity += (opacity - motion.opacity) * blend;
            gentleDrift = motion.gentleDrift += (gentleTarget - motion.gentleDrift) * blend;
        }
        // Depth determines both motion speed and apparent size. Keep the count strictly capped.
        // Summer's fireflies should look sparse and believable, not like dense snowfall.
        const desiredCount = season === 'winter' ? this.winterParticleCount() :
            season === 'summer' ? Math.ceil(s.count * .62) : s.count;
        this.spawnBucket += dt * (season === 'winter' ? Math.min(110, 4 + desiredCount * .75) : 4 + s.count * .75);
        while (season !== 'winter' && this.particles.length > desiredCount)
            this.particles.pop();
        while (this.particles.length < desiredCount && this.spawnBucket >= 1) {
            this.particles.push(this.makeParticle(false));
            this.spawnBucket--;
        }
        this.spawnBucket = Math.min(2, this.spawnBucket);
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            const parallax = .45 + p.z * 1.25;
            if (season === 'rain') {
                const slope = .15 + wind * .12;
                p.y += p.vy * fallSpeed * dt;
                p.x += p.vy * fallSpeed * slope * dt;
                if (p.y - p.size > this.height) {
                    this.particles.splice(i, 1);
                    continue;
                }
                // Wrap offscreen so wind doesn't leave a rain-free strip along the left edge.
                if (p.x > this.width + 20)
                    p.x -= this.width + 40;
                if (p.x < -20)
                    p.x += this.width + 40;
                ctx.globalAlpha = p.alpha * s.opacity;
                this.paintRain(ctx, p, slope);
                continue;
            }
            if (season === 'winter') {
                // A breeze crosses the window gradually and reaches depth layers at different times.
                const gustPhase = this.elapsed * .16 - 2.4 * p.y / this.height - 1.25 * p.z
                    - gentleDrift * (.8 * p.x / this.width + .65 * p.z);
                const breeze = .14 + .42 * Math.sin(gustPhase) + .09 * Math.sin(gustPhase * 2 + p.phase);
                const targetVX = wind * (15 - 2 * gentleDrift) * parallax * breeze;
                const responseTime = 1.3 + .8 * (1 - p.z) + .55 * gentleDrift;
                const acceleration = clamp((targetVX - p.vx) / responseTime, -6, 6);
                p.vx += acceleration * dt;
                const phase = p.phase + this.elapsed * p.freq * .43;
                const sway = Math.sin(phase);
                const flutter = sway + .22 * Math.sin(phase * 1.7 + p.phase);
                p.x += (p.vx + flutter * (p.wobble + 4 * p.z) * fallSpeed) * dt;
                p.y += p.vy * fallSpeed * (1 + sway * .13) * dt;
                p.angle += (p.spin * .28 + sway * .23) * dt;
                if (p.y >= this.height - 1) {
                    if (this.areaBounds?.menu) {
                        const next = this.makeParticle(false);
                        if (p.menuColumns) {
                            next.menuColumn = p.menuColumn;
                            next.menuColumns = p.menuColumns;
                            next.x = (next.menuColumn + rnd(.1, .9)) * this.width / next.menuColumns;
                        }
                        this.particles[i] = next;
                        continue;
                    }
                    if (this.sendToFooter)
                        this.sendToFooter(p);
                    else if (this.sharedBank) {
                        const landing = [p.x / this.width, p.size];
                        if (this.webSnowBank) this.webSnowBank.land(...landing);
                        else this.reportLanding?.(landing);
                    } else this.snowBank(p.x, p.size);
                    this.particles.splice(i, 1);
                    continue;
                }
                if (this.areaBounds?.menu) {
                    p.x = (p.x + this.width) % this.width;
                } else if (p.x > this.width + 90)
                    p.x = -45;
                else if (p.x < -90)
                    p.x = this.width + 40;
            }
            else if (season === 'summer') {
                // Golden-hour fireflies drift slowly *upward* with independently pulsing light.
                const sway = Math.sin(this.elapsed * p.freq * .65 + p.phase) * p.wobble;
                const breeze = wind * 8 * parallax;
                p.x += (sway + breeze + Math.cos(this.elapsed * .23 + p.phase) * 5) * dt;
                p.y += (p.vy * fallSpeed + Math.cos(this.elapsed * .78 + p.phase) * 3.5) * dt;
                p.angle += p.spin * dt;
                if (p.y < -40 || p.x > this.width + 70 || p.x < -70) {
                    this.particles.splice(i, 1);
                    continue;
                }
            }
            else {
                // Petals flutter and float; autumn leaves tumble under stronger gusts.
                const spring = season === 'spring';
                const sway = Math.sin(this.elapsed * p.freq + p.phase);
                const horizontal = wind * (spring ? 16 : 29) * parallax;
                p.vx += (horizontal - p.vx) * Math.min(1, dt * (spring ? .78 : 1.25));
                p.x += (p.vx + sway * (spring ? 14 : 20) * parallax) * dt;
                p.y += (p.vy * fallSpeed * (spring ? .88 : 1) + Math.cos(this.elapsed * p.freq * .7 + p.phase) * (spring ? 4.8 : 3.2)) * dt;
                p.angle += p.spin * dt * (spring ? 1.25 : 1.8);
                if (p.y >= this.height - 1) {
                    this.settleLeaf(p);
                    this.particles.splice(i, 1);
                    continue;
                }
                if (p.x > this.width + 90)
                    p.x = -45;
                else if (p.x < -90)
                    p.x = this.width + 40;
            }
            // Fake depth-of-field: distant particles are dimmer, smaller, and bloom less.
            ctx.globalAlpha = clamp(p.alpha * opacity, 0, 1);
            if (season === 'winter' && p.type !== SNOW_FLAKE) {
                ctx.fillStyle = p.z < .35 ? '#e5f0ff' : '#f6f9ff';
                ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
                continue;
            }
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            if (season === 'winter')
                this.paintSnow(ctx, p);
            else if (season === 'summer')
                this.paintGlow(ctx, p);
            else
                this.paintLeaf(ctx, p, season === 'spring');
            ctx.restore();
        }
        ctx.globalAlpha = 1;
        if (s.accumulation) {
            if (season === 'winter' && !this.areaBounds?.menu) {
                this.settleSnowBank(dt);
                this.paintBank(ctx);
            } else if (season === 'autumn' || season === 'spring')
                this.paintSettled(ctx);
        }
        if (clip !== null)
            ctx.restore();
        this.requestFrame();
    }
    paintNight(ctx, banner) {
        if (banner.width < 2 || banner.height < 2)
            return;
        const left = banner.left - (this.areaBounds?.left ?? 0);
        const top = banner.top - (this.areaBounds?.top ?? 0);
        const count = Math.min(12, Math.ceil(this.settings.count / 10));
        const time = this.elapsed * this.settings.speed;
        for (let i = 0; i < count; i++) {
            const phase = i * 2.4;
            const wave = Math.sin(time * .72 + phase);
            const edge = .07 + .12 * ((i * .618) % 1);
            const x = left + banner.width * (i % 2 ? 1 - edge : edge) +
                Math.sin(time * .38 + phase) * Math.min(10, banner.width * .03);
            const y = top + banner.height * (.16 + .68 * ((i * .381) % 1)) +
                Math.cos(time * .31 + phase) * Math.min(8, banner.height * .05);
            ctx.save();
            ctx.translate(x, y);
            ctx.globalAlpha = this.settings.opacity * (.08 + .85 * ((wave + 1) / 2) ** 2);
            this.paintGlow(ctx, { size: 2.3 + i % 3 * .65, freq: .2, phase, color: FIREFLY_COLORS[i % FIREFLY_COLORS.length] });
            ctx.restore();
        }
    }
    paintRain(ctx, p, slope) {
        const x = p.x - p.size * slope;
        const y = p.y - p.size;
        const trail = ctx.createLinearGradient(x, y, p.x, p.y);
        trail.addColorStop(0, 'rgba(145,176,205,0)');
        trail.addColorStop(.64, 'rgba(174,203,227,.44)');
        trail.addColorStop(1, 'rgba(221,239,252,.94)');
        ctx.strokeStyle = trail;
        ctx.lineWidth = .55 + p.z * p.z * .85;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
    }
    paintSnow(ctx, p) {
        const r = p.size;
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = Math.max(.65, r * .13);
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const angle = Math.PI * i / 3;
            const x = Math.cos(angle) * r;
            const y = Math.sin(angle) * r;
            ctx.moveTo(0, 0);
            ctx.lineTo(x, y);
            if (r >= 4) {
                const fork = .5;
                ctx.moveTo(x * fork, y * fork);
                ctx.lineTo(x * .81 - y * .26, y * .81 + x * .26);
                ctx.moveTo(x * fork, y * fork);
                ctx.lineTo(x * .81 + y * .26, y * .81 - x * .26);
            }
        }
        ctx.stroke();
    }
    paintGlow(ctx, p) {
        // The pulse is deliberately asynchronous between particles, with a warm core.
        const pulse = .62 + .38 * Math.sin(this.elapsed * (1.0 + p.freq * .4) + p.phase);
        const r = p.size * (1.5 + .55 * pulse);
        ctx.globalAlpha *= .65 + .35 * pulse;
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2.25);
        gradient.addColorStop(0, p.color);
        gradient.addColorStop(.17, 'rgba(255,236,163,.82)');
        gradient.addColorStop(.40, 'rgba(237,220,143,.20)');
        gradient.addColorStop(1, 'rgba(255,208,105,0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, r * 2.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(.6, p.size * .24), 0, Math.PI * 2);
        ctx.fill();
    }
    paintLeaf(ctx, p, spring) {
        const r = p.size;
        // Alternating edge-on and face-on silhouettes suggest falling in 3D.
        ctx.scale(r, r * (.45 + .5 * Math.abs(Math.cos(p.angle * 2 + p.phase))));
        ctx.fillStyle = p.color;
        ctx.strokeStyle = spring ? 'rgba(255,236,247,.78)' : 'rgba(112,53,24,.58)';
        ctx.lineWidth = spring ? .065 : .07;
        ctx.beginPath();
        if (spring) {
            // Rounded cherry petals, subtly varied by seed type.
            if (p.type === 0) {
                ctx.moveTo(0, -1);
                ctx.bezierCurveTo(.88, -1.12, 1.32, -.1, .42, .80);
                ctx.quadraticCurveTo(0, 1.20, -.35, .83);
                ctx.bezierCurveTo(-1.1, .05, -.75, -.9, 0, -1);
            }
            else if (p.type === 1) {
                ctx.moveTo(0, -1);
                ctx.bezierCurveTo(1, -.45, .95, .48, 0, 1);
                ctx.bezierCurveTo(-1.07, .25, -.88, -.64, 0, -1);
            }
            else {
                ctx.moveTo(0, -1);
                ctx.bezierCurveTo(.58, -1.20, 1.25, -.18, .55, .42);
                ctx.bezierCurveTo(.26, .98, -.14, 1.11, -.38, .62);
                ctx.bezierCurveTo(-1.25, -.05, -.65, -1.15, 0, -1);
            }
        }
        else if (p.type === 0) {
            // Elm/birch leaf.
            ctx.moveTo(0, -1);
            ctx.quadraticCurveTo(1.26, -.63, .75, .29);
            ctx.quadraticCurveTo(.38, .94, 0, 1);
            ctx.quadraticCurveTo(-.84, .25, -.73, -.35);
            ctx.quadraticCurveTo(-.35, -.85, 0, -1);
        }
        else if (p.type === 1) {
            // Broad oak leaf with three pairs of lobes.
            ctx.moveTo(0, -1);
            ctx.bezierCurveTo(.35, -.85, .25, -.66, .65, -.62);
            ctx.bezierCurveTo(1.12, -.44, .48, -.21, .84, -.07);
            ctx.bezierCurveTo(1.1, .12, .55, .35, .65, .54);
            ctx.quadraticCurveTo(.29, .9, 0, 1);
            ctx.quadraticCurveTo(-.31, .9, -.65, .54);
            ctx.bezierCurveTo(-.54, .35, -1.1, .12, -.84, -.07);
            ctx.bezierCurveTo(-.48, -.21, -1.12, -.44, -.65, -.62);
            ctx.bezierCurveTo(-.25, -.66, -.35, -.85, 0, -1);
        }
        else {
            // Maple silhouette from the original v2 design.
            for (let i = 0; i < MAPLE_PATH.length; i++) {
                const v = MAPLE_PATH[i];
                if (i === 0)
                    ctx.moveTo(v[0], v[1]);
                else
                    ctx.lineTo(v[0], v[1]);
            }
            ctx.closePath();
        }
        ctx.fill();
        ctx.stroke();
        // Narrow central vein adds shape without demanding detail or extra sprites.
        ctx.strokeStyle = spring ? 'rgba(255,255,255,.30)' : 'rgba(111,61,27,.36)';
        ctx.lineWidth = .045;
        ctx.beginPath();
        ctx.moveTo(0, -.70);
        ctx.lineTo(0, .68);
        ctx.stroke();
    }
    paintSettled(ctx) {
        for (const leaf of this.leaves) {
            ctx.globalAlpha = leaf.alpha * this.settings.opacity * .52;
            ctx.save();
            ctx.translate(leaf.x, leaf.y);
            ctx.rotate(leaf.angle);
            ctx.fillStyle = leaf.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, leaf.size * .88, leaf.size * .30, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.globalAlpha = 1;
    }
    paintBank(ctx, heights = this.bank, w = this.width, h = this.height) {
        if (this.sendToFooter || this.sharedBank || this.suppressSnowBank) return;
        // Translucent shallow drifts, drawn in the bottom 0-27 px only.
        let max = 0;
        for (const h of heights)
            if (h > max)
                max = h;
        if (max < .4)
            return;
        const webPage = WEB_HOSTS.has(this.win.location?.hostname);
        // The viewport can include the browser's scrollbar gutter.
        const right = webPage ? Math.min(w, this.doc.documentElement.clientWidth || w) : w;
        const taperWidth = Math.min(28, right);
        const depth = Math.ceil(max / 4) * 4 + 8;
        if (this.bankGradient?.ctx !== ctx || this.bankGradient.height !== h ||
            this.bankGradient.depth !== depth || this.bankGradient.width !== w) {
            const gradient = ctx.createLinearGradient(0, h - depth, 0, h);
            gradient.addColorStop(0, 'rgba(228,244,255,.62)');
            gradient.addColorStop(1, 'rgba(187,217,240,.38)');
            this.bankGradient = { ctx, height: h, width: w, depth, gradient };
        }
        ctx.fillStyle = this.bankGradient.gradient;
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let i = 0; i < heights.length; i++) {
            const x = (i / (heights.length - 1)) * w;
            if (x >= right && webPage)
                break;
            const prev = heights[Math.max(0, i - 1)], next = heights[Math.min(heights.length - 1, i + 1)];
            const smoothed = (prev + heights[i] * 2 + next) * .25;
            const taper = webPage ? Math.min(1, (right - x) / taperWidth) : 1;
            ctx.lineTo(x, h - smoothed * SNOW_BANK_RELIEF[i] * taper);
        }
        ctx.lineTo(right, h);
        ctx.closePath();
        ctx.fill();
    }
}

// Steam Atmosphere | Millennium Starlight shared-frontend entry.
const SNOW_WORKER_SOURCE = null;
// Uses the same plugin ID as v1.1 so updating only requires replacing its .star.
const react=window.SP_REACT;
const {definePlugin,Field,DialogButton}=window.MILLENNIUM_API;
const h=react.createElement;
const SETTINGS_KEY='steam-seasons-millennium-settings-v2';
const SCOPE_OPTIONS=[
  ['library-content','Library Content'],['library-window','Library Only'],['everywhere','Across Steam']
];
const PRESET_OPTIONS=[['minimal','Minimal'],['atmosphere','Atmosphere'],['festive','Festive']];
const PRESET_HINTS={
  minimal:'Sparse, slow snow with a light breeze.',
  atmosphere:'Steady snowfall with gentle drift.',
  festive:'Dense, brighter snowfall with soft gusts.',
  custom:'Uses your density, speed, wind and opacity settings.',
};
const COUNT_OPTIONS=[24,40,55,72,90,110,125,160];
const SPEED_OPTIONS=[.55,.75,1,1.25,1.5,1.9];
const WIND_OPTIONS=[0,.3,.45,.75,1.3,2];
const OPACITY_OPTIONS=[.28,.42,.55,.72,.85,1];

function clipOutsideWebSurface(surface, layer) {
    const position = (value, start, size) => `${clamp((value - start) / size, 0, 1) * 100}%`;
    const left = position(surface.left, layer.left, layer.width);
    const right = position(surface.right, layer.left, layer.width);
    const top = position(surface.top, layer.top, layer.height);
    const bottom = position(surface.bottom, layer.top, layer.height);
    return `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0,
        ${left} ${top}, ${left} ${bottom}, ${right} ${bottom}, ${right} ${top}, ${left} ${top})`;
}

const WEB_PAINT_ATTR = 'data-seasons-web-paint';

function isViewportPaint(paint) {
    return paint.position === 'fixed' && paint.pointerEvents === 'none' &&
        (paint.backgroundImage !== 'none' || paint.backgroundColor !== 'rgba(0, 0, 0, 0)' ||
            paint.backdropFilter !== 'none');
}

class DesktopSnowLayer {
  constructor(engine, browser){
    this.engine=engine;
    this.browser=browser;
    this.enabled=false;
    this.fullscreen=false;
    this.surface=null;
    this.orderFrame=null;
    this.orderTimer=null;
    this.paintElements=new Set();
    const {win,doc}=engine;
    this.surfaceObserver=win.ResizeObserver ? new win.ResizeObserver(this.scheduleOrder) : null;
    this.paintObserver=win.MutationObserver ? new win.MutationObserver(this.scheduleOrder) : null;
    win.addEventListener('resize',this.scheduleOrder);
    win.addEventListener('window_details_changed',this.scheduleOrder);
    doc.addEventListener('visibilitychange',this.scheduleOrder);
    this.style=engine.doc.createElement('style');
    this.browserStyles=`
      :is(html, body, body *):has(${DESKTOP_WEB_SURFACE}) { background: transparent !important; }
      :is(${DESKTOP_BROWSER_SELECTOR}):has(${DESKTOP_WEB_SURFACE}) {
        background: transparent !important;
      }
      ${DESKTOP_WEB_SURFACE} {
        background: transparent !important;
        -valve-app-region: pass-through !important;
      }
      /* Millennium draws this panel in the Steam shell, above the native browser. */
      .MillenniumDesktopSidebar_Overlay, .MillenniumDesktopSidebar {
        -valve-app-region: no-drag !important;
      }
    `;
    this.browser.on('message',this.onMessage);
    this.browser.on('start-request',this.scheduleOrder);
    this.browser.on('start-loading',this.scheduleOrder);
    this.browser.on('finished-request',this.onNavigation);
  }
  scheduleOrder=()=>{
    const {win,doc}=this.engine;
    if(!this.enabled || doc.hidden)
      return;
    if(this.orderFrame===null){
      this.orderFrame=win.requestAnimationFrame(()=>{
        this.orderFrame=null;
        this.restoreOrder();
      });
    }
    win.clearTimeout(this.orderTimer);
    win.clearTimeout(this.lateOrderTimer);
    // Steam also updates the native view after the viewport has finished resizing.
    this.orderTimer=win.setTimeout(()=>{
      this.orderTimer=null;
      this.restoreOrder();
    },100);
    this.lateOrderTimer=win.setTimeout(()=>{
      this.lateOrderTimer=null;
      this.restoreOrder();
    },450);
  };
  restoreOrder(){
    if(!this.enabled || this.fullscreen || this.engine.doc.hidden)
      return;
    this.updateBackdropCutout();
    try { this.browser.SetWindowStackingOrder(2); }
    catch (_) { /* Steam may be recreating this browser view. */ }
  }
  updateBackdropCutout(){
    const {win,doc}=this.engine;
    const surface=this.surface?.getBoundingClientRect();
    const viewport={left:0,top:0,width:win.innerWidth,height:win.innerHeight};
    if(!surface?.width || !surface.height || !viewport.width || !viewport.height)
      return;
    const targets=new Map();
    const add=(element,pseudo,rect)=>{
      if(!targets.has(element)) targets.set(element,[]);
      targets.get(element).push([pseudo,rect]);
    };
    for(let element=this.surface.parentElement,branch=this.surface;element;branch=element,element=element.parentElement){
      for(const pseudo of ['::before','::after']){
        const paint=win.getComputedStyle(element,pseudo);
        if(isViewportPaint(paint) && paint.content!=='none' && paint.content!=='normal' &&
            paint.top==='0px' && paint.left==='0px' && paint.right==='0px' && paint.bottom==='0px'){
          add(element,pseudo,viewport);
        }
      }
      for(const layer of element.children){
        if(layer===branch || layer===this.engine.root || !isViewportPaint(win.getComputedStyle(layer))) continue;
        const rect=layer.getBoundingClientRect();
        if(rect.left<=0 && rect.top<=0 && rect.right>=viewport.width && rect.bottom>=viewport.height)
          add(layer,'',rect);
      }
    }
    for(const layer of this.paintElements){
      if(!targets.has(layer)) layer.removeAttribute(WEB_PAINT_ATTR);
    }
    this.paintElements=new Set(targets.keys());
    const rules=[];
    let index=0;
    for(const [element,layers] of targets){
      const key=String(index++);
      if(element.getAttribute(WEB_PAINT_ATTR)!==key) element.setAttribute(WEB_PAINT_ATTR,key);
      for(const [pseudo,rect] of layers){
        rules.push(`[${WEB_PAINT_ATTR}="${key}"]${pseudo}{clip-path:${clipOutsideWebSurface(surface,rect)} !important;}`);
      }
    }
    const css=this.browserStyles+rules.join('\n');
    if(this.style.textContent!==css) this.style.textContent=css;
  }
  cancelOrder(){
    const {win}=this.engine;
    if(this.orderFrame!==null) win.cancelAnimationFrame(this.orderFrame);
    if(this.orderTimer!==null) win.clearTimeout(this.orderTimer);
    if(this.lateOrderTimer!==null) win.clearTimeout(this.lateOrderTimer);
    this.orderFrame=null;
    this.orderTimer=null;
    this.lateOrderTimer=null;
  }
  onNavigation=()=>{
    this.fullscreen=false;
    this.scheduleOrder();
    this.sendState();
  };
  onMessage=(name, value)=>{
    if(name!==WEB_SNOW_MESSAGE) return;
    if(value==='fullscreen'){
      this.fullscreen=true;
      if(this.enabled){
        this.cancelOrder();
        try { this.browser.SetWindowStackingOrder(1); }
        catch (_) {}
        this.clearPaintCutout();
      }
      return;
    }
    if(value==='fullscreen-exit'){
      this.fullscreen=false;
      if(this.enabled){
        this.style.textContent=this.browserStyles;
        if(!this.style.isConnected) this.engine.doc.head.appendChild(this.style);
        this.paintObserver?.observe(this.engine.doc.head,{childList:true});
        this.paintObserver?.observe(this.engine.doc.body,{childList:true,attributes:true,attributeFilter:['class']});
        this.scheduleOrder();
        this.sendState();
      }
      return;
    }
    if(value==='request'){
      if(this.enabled && !this.fullscreen)
        this.scheduleOrder();
      this.sendState();
    }
  };
  sendState(){
    try { this.browser.PostMessage(WEB_SNOW_MESSAGE,this.enabled?'desktop':'page'); }
    catch (_) { /* A navigation can replace the web document before delivery. */ }
  }
  update(visible){
    const surface=visible ? this.engine.doc.querySelector(DESKTOP_WEB_SURFACE) : null;
    if(surface!==this.surface){
      this.surfaceObserver?.disconnect();
      this.surface=surface;
      if(surface){
        this.surfaceObserver?.observe(surface);
        this.scheduleOrder();
      }
    }
    const enabled=Boolean(surface);
    if(enabled===this.enabled)
      return this.enabled;
    if(enabled){
      this.style.textContent=this.browserStyles;
      this.engine.doc.head.appendChild(this.style);
      try {
        this.updateBackdropCutout();
        this.browser.SetWindowStackingOrder(2);
      }
      catch (_) {
        this.clearPaintCutout();
        return false;
      }
      this.paintObserver?.observe(this.engine.doc.head,{childList:true});
      this.paintObserver?.observe(this.engine.doc.body,{childList:true,attributes:true,attributeFilter:['class']});
    }else{
      this.cancelOrder();
      try { this.browser.SetWindowStackingOrder(1); }
      catch (_) { /* The browser may already have been destroyed. */ }
      this.clearPaintCutout();
    }
    this.enabled=enabled;
    this.sendState();
    return this.enabled;
  }
  clearPaintCutout(){
    this.paintObserver?.disconnect();
    this.style.remove();
    for(const layer of this.paintElements) layer.removeAttribute(WEB_PAINT_ATTR);
    this.paintElements.clear();
  }
  stop(){
    this.update(false);
    this.surfaceObserver?.disconnect();
    const {win,doc}=this.engine;
    win.removeEventListener('resize',this.scheduleOrder);
    win.removeEventListener('window_details_changed',this.scheduleOrder);
    doc.removeEventListener('visibilitychange',this.scheduleOrder);
    try {
      this.browser.off('message',this.onMessage);
      this.browser.off('start-request',this.scheduleOrder);
      this.browser.off('start-loading',this.scheduleOrder);
      this.browser.off('finished-request',this.onNavigation);
    }
    catch (_) { /* Steam may already have destroyed this browser view. */ }
  }
}

class WebSnowBank {
  constructor(engine,browser){
    this.engine=engine;
    this.browser=browser;
    this.canvas=engine.doc.createElement('canvas');
    this.canvas.setAttribute('aria-hidden','true');
    this.canvas.style.cssText='position:fixed;left:0;bottom:0;width:100%;height:28px;z-index:2147480000;pointer-events:none;display:none';
    const fx=this.fx=new SeasonalEffects(engine.win,engine.doc,engine.settings);
    fx.root=this.canvas;
    fx.ctx=this.canvas.getContext('2d');
    fx.activeSeason='winter';
    fx.started=true;
    // Only particles crossing the browser boundary enter this strip.
    fx.winterParticleCount=()=>0;
    fx.adjustWinterCoverage=()=>{};
    fx.refresh=()=>{};
    this.enabled=false;
    engine.doc.documentElement.appendChild(this.canvas);
    browser.on('message',this.onMessage);
  }
  land(u,size){
    if(this.enabled && Number.isFinite(u) && Number.isFinite(size))
      this.fx.snowBank(u*this.fx.width,size);
  }
  update(enabled,browserShell){
    this.browserShell=browserShell;
    const fx=this.fx;
    this.enabled=enabled && Boolean(fx.ctx);
    if(!this.enabled){ this.hide(); return; }
    fx.settings=this.engine.settings;
    const {win,doc}=this.engine;
    const rect=doc.querySelector(DESKTOP_WEB_SURFACE)?.getBoundingClientRect();
    const gap=rect?.height>0 ? win.innerHeight-rect.bottom : 0;
    const height=gap>0 && gap<win.innerHeight/2 ? gap : 40;
    this.left=rect?.left || 0;
    this.span=rect?.width || win.innerWidth;
    this.canvas.style.height=height+'px';
    fx.areaBounds={width:win.innerWidth,height};
    if(!this.canvas.isConnected) doc.documentElement.appendChild(this.canvas);
    this.canvas.style.display='block';
    fx.visible=true;
    fx.requestFrame();
  }
  onMessage=(name,value,url)=>{
    if(!this.browserShell || name!==WEB_SNOW_BANK_MESSAGE || !this.enabled || typeof value!=='string' || value.length>1200) return;
    try{
      if(!WEB_HOSTS.has(new URL(url).hostname)) return;
      const fx=this.fx;
      if(value!=='active'){
        const data=JSON.parse(value);
        if(!Array.isArray(data) || data.length!==12 ||
           !data.every(n=>Number.isFinite(n) && Math.abs(n)<1000000) || fx.particles.length>=1200) return;
        const [u,z,size,vy,vx,phase,freq,wobble,spin,angle,alpha,type]=data;
        if(u<0 || u>1 || z<0 || z>1 || size<=0 || size>16 || vy<=0 || vy>100) return;
        fx.particles.push({x:this.left+u*this.span,y:0,z,size,vy,vx,
          phase:phase-fx.elapsed*freq*.43,freq,wobble,spin,angle,alpha,type});
      }
    }catch(_){}
  };
  hide(){
    const fx=this.fx;

    fx.visible=false;
    fx.cancelFrame();
    fx.particles.length=0;
    if(!this.engine.sharedBank) fx.bank.fill(0);
    fx.lastTick=fx.nextSnowFrame=0;
    this.canvas.style.display='none';
  }
  stop(){
    this.hide();
    this.canvas.remove();
    try{this.browser.off('message',this.onMessage);}catch(_){}
  }
}

class WindowEffectsManager {
  constructor(master){
    this.master=master;this.engines=new Map();this.scanTimer=null;
    this.windowScanTimer=null;this.pendingPopups=new Set();
    this.running=false;this.settings=readSettings(master);
    this.pendingSettingsWrite=Promise.resolve();
  }
  start(){
    if(this.running)return;
    this.running=true;this.scan();this.syncWebSettings();
    this.scanTimer=this.master.setInterval(()=>this.scan(),2200);
    try {
      const hook=this.master.Millennium?.AddWindowCreateHook;
      if(typeof hook==='function')hook.call(this.master.Millennium,popup=>{
        if(!this.running)return;
        this.pendingPopups.add(popup);
        if(this.windowScanTimer!==null)return;
        // Let Steam finish attaching and classifying the popup before we inspect its document.
        this.windowScanTimer=this.master.setTimeout(()=>{
          this.windowScanTimer=null;
          for(const popup of this.pendingPopups)this.inspectPopup(popup,w=>this.addWindow(w));
          this.pendingPopups.clear();
          this.scan();
        },150);
      });
    }catch(_){}
  }
  stop(){
    this.running=false;
    if(this.scanTimer!==null)this.master.clearInterval(this.scanTimer);
    this.scanTimer=null;
    if(this.windowScanTimer!==null)this.master.clearTimeout(this.windowScanTimer);
    this.windowScanTimer=null;
    this.pendingPopups.clear();
    for(const e of this.engines.values())this.removeEngine(e);
    this.engines.clear();
  }
  getSettings(){return {...this.settings};}
  syncWebSettings(){
    const config=this.master.MILLENNIUM_API?.pluginConfig;
    if (!config) return;
    const settings=this.getSettings();
    if(LINUX_X11_BUILD)
      settings.reducedMotion=Boolean(this.master.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
    this.pendingSettingsWrite=this.pendingSettingsWrite
      .then(()=>config.set(pluginName,SYNC_KEY,settings))
      .catch(error=>console.warn('Steam Atmosphere could not sync WebKit settings',error));
  }
  setSettings(patch){
    this.settings=normalizeSettings({...this.settings,...patch});
    try{this.master.localStorage.setItem(SETTINGS_KEY,JSON.stringify(this.settings));}catch(_){}
    this.syncWebSettings();
    for(const e of this.engines.values())e.setSettings(this.settings);
    this.scan();
    return this.getSettings();
  }
  inspectPopup(obj,add,seen=new Set(),depth=0){
    if(!obj||(typeof obj!=='object'&&typeof obj!=='function')||seen.has(obj)||depth>3)return;
    seen.add(obj);
    try{
      if(obj.window===obj&&obj.document){add(obj);return;}
      if(obj.document?.defaultView){add(obj.document.defaultView);return;}
      if(obj.ownerDocument?.defaultView){add(obj.ownerDocument.defaultView);return;}
    }catch(_){}
    if(depth===3)return;
    if(Array.isArray(obj)){
      for(const item of obj.slice(0,40))this.inspectPopup(item,add,seen,depth+1);
      return;
    }
    if(obj instanceof Map||obj instanceof Set){
      for(const item of [...obj.values()].slice(0,40))this.inspectPopup(item,add,seen,depth+1);
      return;
    }
    const keys=['m_popup','m_window','m_Popup','window','popup','m_elContainer',
      'm_rgPopups','m_mapPopups','m_popups','m_mapWindows','m_rgWindows','m_renderWindow',
      'm_browserWindow','m_Window','m_popupWindow','m_PopupWindow'];
    for(const key of keys){
      let value;try{value=obj[key];}catch(_){continue;}
      if(value&&value!==obj)this.inspectPopup(value,add,seen,depth+1);
    }
  }
  addWindow(win){
    try{
      if(!win||win.closed||this.engines.has(win)||!win.document||!win.document.documentElement)return;
      if(WEB_HOSTS.has(win.location?.hostname))return;
      const doc=win.document;
      if(win.name==='hoverpopup'||doc.documentElement.classList.contains('HoverPopup')||
          doc.body?.classList.contains('HoverPopupBody'))return;
      const href=String(win.location?.href||'');
      if(/^https?:/i.test(href)&&!/steamloopback|steamcommunity\.com|steamstatic\.com|steamcdn/i.test(href))return;
      const e=new SeasonalEffects(win,doc,this.settings,this.master);
      this.engines.set(win,e);e.start();
    }catch(_){}
  }
  removeEngine(engine){
    try {
      engine.webLayer?.stop();
      engine.webSnowBank?.stop();
    }
    finally { engine.stop(); }
  }
  syncDesktopLayer(win, engine){
    const browser=(win.MainWindowBrowserManager || this.master.MainWindowBrowserManager)?.m_browser;
    if(!browser || typeof browser.PostMessage!=='function' || typeof browser.on!=='function' ||
        typeof browser.off!=='function' || !isDesktopShell(win,engine.doc,this.master))
      return;
    const platform=clientPlatform(win);
    if(platform==='linux' && !LINUX_X11_BUILD){
      if(engine.webSnowBank?.browser!==browser){
        const bank=engine.webSnowBank?.fx.bank;
        engine.webSnowBank?.stop();
        engine.webSnowBank=new WebSnowBank(engine,browser);
        if(bank) engine.webSnowBank.fx.bank=bank;
        engine.refresh();
      }
      return;
    }
    // Changing Steam's browser stacking can black out web views on Linux.
    if(platform!=='windows' || typeof browser.SetWindowStackingOrder!=='function') return;
    if(engine.webLayer?.browser===browser)
      return;
    engine.webLayer?.stop();
    engine.webLayer=new DesktopSnowLayer(engine,browser);
    engine.refresh(false);
  }
  scan(){
    if(!this.running)return;
    this.addWindow(this.master);
    let manager;
    try{manager=this.master.g_PopupManager;}catch(_){}
    if(manager){
      this.inspectPopup(manager,w=>this.addWindow(w));
      for(const fn of ['GetPopups','GetAllPopups']){
        try{if(typeof manager[fn]==='function')this.inspectPopup(manager[fn](),w=>this.addWindow(w));}catch(_){}
      }
      try{
        for(const key of Object.keys(manager).slice(0,100))
          if(/popup|window|browser/i.test(key))this.inspectPopup(manager[key],w=>this.addWindow(w));
      }catch(_){}
    }
    for(const [win,e] of this.engines){
      let documentOpen=false;
      try{
        documentOpen=!win.closed && Boolean(win.document?.documentElement);
      }catch(_){}
      if(documentOpen){
        try { this.syncDesktopLayer(win,e); } catch (_) {}
      }else{
        this.removeEngine(e);
        this.engines.delete(win);
      }
    }
  }
}

function SettingsPanel({manager}){
  const [s,update]=react.useState(()=>manager.getSettings());
  const [advanced,setAdvanced]=react.useState(false);
  const cycle=(name,options)=>{
    const idx=options.findIndex(x=>x===s[name]);
    const chosen=options[(idx+1)%options.length];
    update(manager.setSettings({[name]:chosen}));
  };
  const step = (name, options, direction) => {
    const current = manager.getSettings()[name];
    const chosen = direction > 0
      ? options.find(value => value > current)
      : options.findLast(value => value < current);
    if (chosen !== undefined)
      update(manager.setSettings({[name]:chosen, preset:'custom'}));
  };
  const toggle=(name)=>update(manager.setSettings({[name]:!s[name]}));
  const labeled=(options,v)=>options.find(([key])=>key===v)?.[1]||String(v);
  const row=(title,desc,value,click,decrease)=>{
    const button=h(DialogButton,{onClick:click},value);
    return h(Field,{label:title,description:desc,bottomSeparator:'standard'},
      decrease ? h('span',{onContextMenuCapture:event=>{
        event.preventDefault();
        event.stopPropagation();
        decrease();
      }},button) : button);
  };
  const numericRow=(title,desc,value,name,options)=>row(title,desc,value,
    ()=>step(name,options,1),()=>step(name,options,-1));
  return h(react.Fragment,null,
    row('Snow','Turn snowfall on or off.',
      s.mode==='off'?'Off':'On',()=>cycle('mode',['winter','off'])),
    row('Preset',PRESET_HINTS[s.preset],
      s.preset==='custom'?'Custom':labeled(PRESET_OPTIONS,s.preset),()=>cycle('preset',PRESET_OPTIONS.map(([key])=>key))),
    row('Where to Show','Choose the library content pane, the full library window, or Steam client screens and pages.',
      labeled(SCOPE_OPTIONS,s.scope),()=>cycle('scope',SCOPE_OPTIONS.map(x=>x[0]))),
    row('Accumulation','Let snow collect and slowly settle along the bottom edge.',
      s.accumulation?'On':'Off',()=>toggle('accumulation')),
    row('Advanced','Fine-tune the animation. Left-click to increase a value, right-click to decrease it.',
      advanced?'Hide':'Show',()=>setAdvanced(value=>!value)),
    advanced && h(react.Fragment,null,
      numericRow('Particle Count','Adjust the density of the snowfall.',
        `${s.count}`,'count',COUNT_OPTIONS),
      numericRow('Particle Speed','Adjust how quickly the particles move.',
        `${Math.round(s.speed*100)}%`,'speed',SPEED_OPTIONS),
      numericRow('Wind','Adjust gust strength and horizontal drift.',
        `${Math.round(s.wind*100)}%`,'wind',WIND_OPTIONS),
      numericRow('Opacity','Adjust how visible the snow is.',
        `${Math.round(s.opacity*100)}%`,'opacity',OPACITY_OPTIONS),
      row('Depth','Make distant particles smaller and dimmer than nearby ones.',
        s.depth?'On':'Off',()=>toggle('depth'))
    )
  );
}

const pluginDefault=definePlugin(()=>{
  const manager=new WindowEffectsManager(window);
  manager.start();
  return {
    title:'Steam Atmosphere',
    icon:h('span',{style:{fontSize:'16px'},'aria-hidden':true},'❄'),
    content:h(SettingsPanel,{manager}),
    onDismount(){manager.stop();}
  };
});

    return {default: pluginDefault};
  })();
  return __bundle;
};
(async () => {
  const PluginModule=PluginEntryPointMain();
  Object.assign(window.PLUGIN_LIST[pluginName], {
    ...PluginModule,
    __millennium_internal_plugin_name_do_not_use_or_change__: pluginName
  });
  const props=await PluginModule.default();
  if (props && props.content!==undefined && props.icon!==undefined) {
    window.MILLENNIUM_SIDEBAR_NAVIGATION_PANELS[pluginName]=props;
  }
  if (typeof MILLENNIUM_BACKEND_IPC!=='undefined' && MILLENNIUM_BACKEND_IPC.postMessage) {
    MILLENNIUM_BACKEND_IPC.postMessage(1, {pluginName: pluginName});
  }
})();
