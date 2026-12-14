// The desktop thread owns the canvas element and routes. The worker only renders.
const viewport = {
    requestAnimationFrame: self.requestAnimationFrame?.bind(self),
    cancelAnimationFrame: self.cancelAnimationFrame?.bind(self),
    setTimeout: self.setTimeout.bind(self),
    clearTimeout: self.clearTimeout.bind(self),
};
const effects = new SeasonalEffects(viewport, {hidden:false}, DEFAULTS);
effects.reportLanding = landing => self.postMessage({landing});
effects.refresh = () => {
    if (effects.visible && !effects.particles.length)
        effects.seedParticles();
};

self.onmessage = ({data}) => {
    if (data.surface) {
        effects.root = data.surface;
        effects.ctx = data.surface.getContext('2d', {alpha:true});
        if (!effects.ctx)
            throw new Error('Steam Atmosphere worker could not open a 2D context');
        effects.started = true;
        self.postMessage('ready');
        return;
    }

    viewport.innerWidth = data.width;
    viewport.innerHeight = data.height;
    viewport.devicePixelRatio = data.dpr;
    effects.sharedBank = data.sharedBank;
    effects.areaBounds = data.bounds;
    const season = data.settings.mode === 'winter' ? 'winter' : null;
    if (data.reset || season !== effects.activeSeason) {
        effects.particles = [];
        effects.bank.fill(0);
        effects.elapsed = 0;
        effects.spawnBucket = 0;
        effects.winterMotion = null;
        effects.activeSeason = season;
    }
    effects.visible = data.visible && Boolean(season);
    if (!effects.visible) {
        effects.cancelFrame();
        effects.lastTick = effects.nextSnowFrame = 0;
    } else {
        effects.resize();
    }
    effects.setSettings(data.settings);
    if (effects.visible)
        effects.requestFrame();
};
