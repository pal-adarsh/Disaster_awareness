/**
 * Hero Radar & Pointer Spotlight (Canvas 2D)
 * Follows advanced-visual-effects guidelines:
 * - One calm hero effect per page, DPR capped at 2
 * - Pauses when offscreen (IntersectionObserver) or tab hidden
 * - Honors prefers-reduced-motion and ?fx=off fallback
 * - Pointer spotlight enabled only on (hover: hover) and (pointer: fine)
 */
(function initHeroEffects() {
    const hero = document.querySelector('.hero');
    const canvas = document.getElementById('hero-radar-canvas');
    if (!hero || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const params = new URLSearchParams(window.location.search);
    const fxOff = params.get('fx') === 'off';
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isVisible = true;
    let lastTime = performance.now();
    let elapsed = 0;

    function resize() {
        const rect = hero.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = Math.max(1, Math.floor(rect.width));
        height = Math.max(1, Math.floor(rect.height));
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame(t) {
        ctx.clearRect(0, 0, width, height);
        const cx = width * 0.82;
        const cy = height * 0.45;
        const maxR = Math.max(width, height) * 0.55;

        // Static subtle reference rings
        ctx.lineWidth = 1;
        for (let i = 1; i <= 4; i++) {
            const r = (maxR / 4) * i;
            ctx.strokeStyle = 'rgba(45, 212, 191, 0.12)';
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
        }

        // Expanding pulse rings (delta-time driven)
        if (!fxOff && !reducedMotionQuery.matches) {
            for (let p = 0; p < 2; p++) {
                const phase = ((t * 0.18) + p * 0.5) % 1;
                const radius = phase * maxR;
                const alpha = (1 - phase) * 0.22;
                ctx.strokeStyle = `rgba(45, 212, 191, ${alpha.toFixed(3)})`;
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.arc(cx, cy, radius, 0, Math.PI * 2);
                ctx.stroke();
            }
        }
    }

    function tick(now) {
        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;
        elapsed = (elapsed + dt) % 600;
        drawFrame(elapsed);

        if (isVisible && !document.hidden && !fxOff && !reducedMotionQuery.matches) {
            rafId = requestAnimationFrame(tick);
        } else {
            rafId = null;
        }
    }

    function startLoop() {
        if (fxOff || reducedMotionQuery.matches) {
            drawFrame(0);
            return;
        }
        if (rafId === null && isVisible && !document.hidden) {
            lastTime = performance.now();
            rafId = requestAnimationFrame(tick);
        }
    }

    function stopLoop() {
        if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
    }

    const resizeObserver = new ResizeObserver(() => {
        resize();
        if (fxOff || reducedMotionQuery.matches) drawFrame(0);
    });
    resizeObserver.observe(hero);

    const intersectionObserver = new IntersectionObserver((entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
        else stopLoop();
    }, { threshold: 0.05 });
    intersectionObserver.observe(hero);

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopLoop();
        else startLoop();
    });

    // Pointer-reactive spotlight (desktop fine pointer only, rAF-throttled)
    let pointerRaf = null;
    let targetX = 75;
    let targetY = 30;
    if (finePointerQuery.matches && !fxOff && !reducedMotionQuery.matches) {
        hero.addEventListener('pointermove', (e) => {
            const rect = hero.getBoundingClientRect();
            targetX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
            targetY = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
            if (pointerRaf === null) {
                pointerRaf = requestAnimationFrame(() => {
                    hero.style.setProperty('--mx', `${targetX.toFixed(1)}%`);
                    hero.style.setProperty('--my', `${targetY.toFixed(1)}%`);
                    pointerRaf = null;
                });
            }
        });
    }

    resize();
    startLoop();
})();
