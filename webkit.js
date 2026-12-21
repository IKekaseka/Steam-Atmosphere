const config = window.MILLENNIUM_API?.pluginConfig;
if (LINUX_X11_BUILD || window.top !== window || !WEB_HOSTS.has(window.location.hostname) || !config)
    return;

const pluginId = 'dev.chatgpt.steamseasons';
const navigationKey = STORAGE_KEY + '-navigation';
const webSettingsKey = STORAGE_KEY + '-web-settings';
let initialSettings = { mode: 'off' };
let winterFrame = null;
let cached = null;
let settingsTime = 0;
try {
    const saved = JSON.parse(window.localStorage.getItem(webSettingsKey));
    if (saved && Date.now() - saved.time < 30000)
        cached = saved;
}
catch (_) { }
if (cached?.settings) {
    settingsTime = cached.time;
    if (cached.settings.scope === 'everywhere')
        initialSettings = normalizeSettings(cached.settings);
}
try {
    const saved = JSON.parse(window.sessionStorage.getItem(navigationKey));
    window.sessionStorage.removeItem(navigationKey);
    if (saved && Date.now() - saved.time < 10000) {
        const savedSettingsTime = saved.settingsTime ?? saved.time;
        if (savedSettingsTime > settingsTime && Date.now() - savedSettingsTime < 30000) {
            settingsTime = savedSettingsTime;
            initialSettings = saved.settings?.scope === 'everywhere'
                ? normalizeSettings(saved.settings) : { mode: 'off' };
        }
        if (initialSettings.mode !== 'off')
            winterFrame = saved.winterFrame;
    }
}
catch (_) { }

const platform = clientPlatform(window);
const effects = new SeasonalEffects(window, document, initialSettings);
effects.winterFrame = winterFrame;
const browserView = platform === 'windows' ? window.SteamClient?.BrowserView : null;
const desktopSnowKey = STORAGE_KEY + '-desktop-snow';
if (platform === 'linux') {
    const bankBridge = window.SteamClient?.BrowserView;
    if (typeof bankBridge?.PostMessageToParent === 'function') {
        const send = value => {
            try { bankBridge.PostMessageToParent(WEB_SNOW_BANK_MESSAGE, value); }
            catch (_) {}
        };
        effects.sendToFooter = p => {
            if (!effects.settings.accumulation || p.x < 0 || p.x > effects.width) return;
            send(JSON.stringify([p.x / effects.width, p.z, p.size, p.vy, p.vx,
                (p.phase + effects.elapsed * p.freq * .43) % (2 * Math.PI),
                p.freq, p.wobble, p.spin, p.angle, p.alpha, p.type]));
        };

    }
}
let nativeSubscription;
let startTimer;
let retryTimer;
function onDesktopLayer(name, state) {
    if (name !== WEB_SNOW_MESSAGE || (state !== 'desktop' && state !== 'page'))
        return;
    window.clearTimeout(startTimer);
    window.clearTimeout(retryTimer);
    if (state === 'desktop' || isFullscreen()) {
        try { window.sessionStorage.setItem(desktopSnowKey, 'true'); } catch (_) {}
        effects.stop();
    }
    else {
        try { window.sessionStorage.removeItem(desktopSnowKey); } catch (_) {}
        effects.start();
    }
}
const isFullscreen = () => Boolean(document.fullscreenElement || document.webkitFullscreenElement);
function syncFullscreen() {
    const fs = isFullscreen();
    if (fs) {
        window.clearTimeout(startTimer);
        window.clearTimeout(retryTimer);
        effects.stop();
        try { browserView?.PostMessageToParent?.(WEB_SNOW_MESSAGE, 'fullscreen'); } catch (_) {}
    }
    else {
        try { browserView?.PostMessageToParent?.(WEB_SNOW_MESSAGE, 'fullscreen-exit'); } catch (_) {}
        if (!nativeSubscription) effects.start();
    }
}
document.addEventListener('fullscreenchange', syncFullscreen);
document.addEventListener('webkitfullscreenchange', syncFullscreen);
function requestDesktopLayer() {
    try { browserView.PostMessageToParent(WEB_SNOW_MESSAGE, 'request'); }
    catch (_) { /* A standalone window may have no browser view parent. */ }
}
let pending = false;
let lastSettings = JSON.stringify(initialSettings);
let lastSyncTime = 0;
let lastCacheWrite = cached?.time || 0;
async function syncSettings() {
    // The native view can lose a state update during minimization or restoration.
    // Reconfirm ownership while visible so a fallback canvas cannot linger.
    if (nativeSubscription && !document.hidden && !isFullscreen())
        requestDesktopLayer();
    if (pending || (document.hidden && lastSyncTime))
        return;
    pending = true;
    try {
        const settings = await config.get(pluginId, SYNC_KEY);
        const next = settings?.scope === 'everywhere'
            ? normalizeSettings(settings) : { mode: 'off' };
        const key = JSON.stringify(next);
        lastSyncTime = Date.now();
        settingsTime = lastSyncTime;
        if (key !== lastSettings || lastSyncTime - lastCacheWrite >= 10000) {
            try {
                window.localStorage.setItem(webSettingsKey, JSON.stringify({ time: lastSyncTime, settings: next }));
                lastCacheWrite = lastSyncTime;
            }
            catch (_) { }
        }
        if (key !== lastSettings) {
            lastSettings = key;
            effects.setSettings(next);
        }
    }
    catch (_) { }
    finally {
        pending = false;
    }
}

window.addEventListener('pagehide', (event) => {
    if (!event.persisted) {
        window.clearTimeout(startTimer);
        window.clearTimeout(retryTimer);
        nativeSubscription?.unregister();
    }
    if (Date.now() - settingsTime >= 30000)
        return;
    const { activeSeason, particles, width, height, elapsed, bank } = effects;
    const frame = activeSeason === 'winter' && width > 1 && height > 1 ? {
        elapsed,
        bank,
        particles: particles.map(p => ({ ...p, x: p.x / width, y: p.y / height })),
    } : null;
    try {
        window.sessionStorage.setItem(navigationKey, JSON.stringify({
            time: Date.now(),
            settingsTime,
            settings: JSON.parse(lastSettings),
            winterFrame: frame,
        }));
    }
    catch (_) { }
});
if (typeof browserView?.RegisterForMessageFromParent === 'function' &&
    typeof browserView.PostMessageToParent === 'function') {
    try {
        let desktopWasDrawing = false;
        try { desktopWasDrawing = window.sessionStorage.getItem(desktopSnowKey) === 'true'; } catch (_) {}
        nativeSubscription = browserView.RegisterForMessageFromParent(onDesktopLayer);
        // The embedded Windows page may animate as a fallback. Only the Steam
        // window paints accumulation, even if a layer notification is lost.
        effects.suppressSnowBank = true;
        // A tab already covered by the desktop can wait longer for confirmation without a gap.
        startTimer = window.setTimeout(() => effects.start(), desktopWasDrawing ? 1900 : 150);
        retryTimer = window.setTimeout(requestDesktopLayer, 400);
        requestDesktopLayer();
        if (document.readyState !== 'complete')
            window.addEventListener('load', requestDesktopLayer, { once: true });
        window.addEventListener('pageshow', event => {
            if (event.persisted)
                requestDesktopLayer();
        });
    }
    catch (_) {
        window.clearTimeout(startTimer);
        effects.start();
    }
}
else
    effects.start();
document.addEventListener('visibilitychange', syncSettings);
window.setInterval(syncSettings, 1500);
syncSettings();
