import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroAnimationFrame, useHeroReady } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
const W = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };
function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
function JumpyTextFxHero(props) {
    const { rootRef, reducedMotion, heading = 'happy little letters', bounceHeight = 10, bouncePeriod = 1.6, introHeight = 80, textColor = '#ffffff', fontSize = 96, headingFontFamily = 'Bricolage Grotesque', headingFontWeight = '700', transparentBackground = false, bgColor = '#0a0c14', } = props;
    const weight = W[String(headingFontWeight)] ?? '700';
    useHeroReady(props);
    React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit')
        return; try {
        loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] });
    }
    catch { /* */ } }, [headingFontFamily]);
    const letters = React.useMemo(() => Array.from(String(heading || '')), [heading]);
    const refs = React.useRef([]);
    const t = React.useRef(0);
    useHeroAnimationFrame(rootRef, ({ delta }) => {
        if (reducedMotion)
            return;
        t.current += delta;
        const N = letters.length;
        const introDur = 1.2;
        const period = Math.max(0.2, bouncePeriod);
        for (let i = 0; i < N; i++) {
            const el = refs.current[i];
            if (!el)
                continue;
            const stag = i * 0.04;
            const introLocal = Math.max(0, Math.min(1, (t.current - stag) / introDur));
            // Intro height eases out cubically so the letter doesn't
            // arrive at y=0 with leftover velocity. The previous build
            // used a linear `(1 - introLocal) * introHeight`, then at
            // introLocal=1 flipped on the idle `sin` bounce — which
            // could read any value in ±bounceHeight on that exact
            // frame, producing a visible one-frame jump out of the
            // intro into the idle. We now blend both at all times: the
            // idle amplitude is weighted by `introLocal²` so it fades
            // in as the intro completes, and there's no mode switch.
            const introY = (1 - easeOutCubic(introLocal)) * introHeight;
            const idleWeight = introLocal * introLocal;
            const wob = Math.sin(((t.current - stag) * (Math.PI * 2)) / period) * bounceHeight * idleWeight;
            // `overshoot` peaks mid-intro and decays to zero at the
            // end — gives the playful arrival without disturbing the
            // settled idle.
            const overshoot = Math.sin(introLocal * Math.PI) * (1 - introLocal) * 8;
            el.style.transform = `translateY(${-introY + wob + overshoot}px)`;
            el.style.opacity = `${introLocal}`;
        }
    });
    const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { background: transparentBackground ? 'transparent' : bgColor } }), _jsx("crazygl-content", { children: _jsx("div", { className: "crazygl-jtfx-h", style: { fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(20, fontSize)}px`, color: textColor }, children: letters.map((ch, i) => (_jsx("span", { ref: (el) => { refs.current[i] = el; }, className: "crazygl-jtfx-c", children: ch === ' ' ? ' ' : ch }, i))) }) })] }));
}
export default function JumpyTextFx(props) { return _jsx(CrazyGLWrapper, { hero: JumpyTextFxHero, metadata: metadata, ...props }); }
export { metadata };
