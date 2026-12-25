'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { createRenderer } from './render';
import Traveler from './Traveler';
import styles from './fall.module.css';

// Reserve the scroll distance before first paint, without hiding static
// content when scripting or session storage is unavailable.
const DECIDE = `try {
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !location.hash && !sessionStorage.getItem('fell') &&
      'WebGL2RenderingContext' in window)
    document.documentElement.dataset.fall = 'falling';
} catch {}`;
const lines = [
  [0, .17, 'Nothing to see here. Just space.'],
  [.18, .38, 'Okay, and that.'],
  [.39, .56, "It's probably fine."],
  [.56, .85, 'Ope.'],
] as const;
function ease(a: number, b: number, t: number) {
  const x = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
}

export default function Fall({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const mount = useRef<HTMLDivElement>(null);
  const traveler = useRef<HTMLDivElement>(null);
  const captions = useRef<HTMLDivElement>(null);
  const skip = useRef<HTMLButtonElement>(null);
  const again = useRef<HTMLButtonElement>(null);
  const landing = useRef<HTMLDivElement>(null);
  const first = useRef<boolean | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const screen = stage.current!;
    // A transferred canvas cannot be reused after a Strict Mode remount.
    let surface = document.createElement('canvas');
    mount.current!.append(surface);
    const replay = again.current!;
    const jump = skip.current!;
    const hero = landing.current!;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    function renderer() {
      if (surface.transferControlToOffscreen && typeof Worker !== 'undefined') {
        const worker = new Worker(new URL('./cut.worker.ts', import.meta.url));
        worker.onerror = worker.onmessage = fallback;
        const canvas = surface.transferControlToOffscreen();
        worker.postMessage({ canvas, mobile: innerWidth < 700 }, [canvas]);
        return {
          draw(...args: number[]) { worker.postMessage(args); },
          dispose() { worker.terminate(); },
        };
      }
      const gl = surface.getContext('webgl2', { alpha: false, antialias: false });
      return gl && createRenderer(gl, innerWidth < 700);
    }
    let view: ReturnType<typeof renderer> = null;
    let frame = 0;
    let distance = 0;
    let active = false;

    const suit = traveler.current!;
    const head = suit.querySelector('[data-head]')!;
    const feet = suit.querySelector('[data-feet]')!;
    const ribbons = suit.querySelector('[data-ribbons]')!;
    const body = suit.querySelector('[data-body]')!;
    function paint() {
      frame = 0;
      if (!active || document.hidden || !view) return;
      // The track has one extra viewport for the sticky stage. Its bottom
      // margin cancels that viewport, so the real page scrolls in underneath.
      const w = screen.clientWidth;
      const h = screen.clientHeight;
      distance = hero.offsetTop;
      const t = Math.min(1, Math.max(0, scrollY / Math.max(1, distance)));
      const landed = scrollY >= distance - .5;
      // Open the shadow like an iris. The real HTML is already in place;
      // the mask only affects the black sheet above it.
      const open = ease(.87, 1, t);
      // Pin the paper beneath the iris, centered on the printed shadow.
      const rise = open ? Math.max(0, distance - scrollY) : 0;
      hero.style.transform = rise ? `translateY(-${rise}px)` : '';
      const cx = w < 760 ? .57 * w : .74 * w;
      const exitY = 69 + (w < 760 ? w * .365 : Math.min(w * .245, 460));
      const reach = Math.hypot(cx, Math.max(exitY, h - exitY)) * open;
      const emerging = reach > .43 * h;
      const state = landed ? 'landed' : emerging ? 'emerging' : 'falling';
      if (root.dataset.fall !== state) root.dataset.fall = state;
      screen.inert = emerging;
      hero.inert = !emerging;
      screen.style.maskImage = open && !landed
        ? `radial-gradient(circle at ${cx}px ${exitY}px, transparent ${reach}px, black ${reach + 2}px)`
        : '';
      screen.style.setProperty('--hint', String(1 - ease(.08, .16, t)));
      if (landed) return;
      const fade = 1 - ease(.815, .868, t);
      surface.style.opacity = String(fade);
      captions.current!.style.visibility = traveler.current!.style.visibility = fade ? '' : 'hidden';
      if (!fade) return;

      const size = Math.min(w * .156, h * .108);
      const radius = size * Math.exp(2.28 * t - .59 * (1 - ease(0, .53, t)) + .23 * ease(.51, .76, t) + 1.35 * ease(.755, .865, t));
      const cy = h * (.438 + .065 * ease(.32, .76, t)) + radius * .21 * ease(.69, .86, t);
      view.draw(t, w, h, radius, cy, devicePixelRatio);

      // Spiral in from the lower right. Turn head-first before stretching,
      // then disappear inside the silhouette, ahead of the camera.
      const approach = ease(.04, .685, t);
      const pull = ease(.56, .834, t);
      const x = w / 2 + Math.min(w * .34, h * .45) * (1 - .54 * approach - .46 * pull);
      const y = h * (.616 - .27 * approach + .08 * pull);
      const angle = 27 + 241 * ease(0, .56, t) + 92 * pull;
      const scale = (1 - .28 * approach) * (1 - ease(.801, .85, t));
      // Separate the rigid ends. Only the pen strokes between them elongate.
      const length = pull * 139;
      head.setAttribute('transform', `translate(0 ${-length})`);
      feet.setAttribute('transform', `translate(0 ${length})`);
      ribbons.setAttribute('transform', `translate(0 78) scale(1 ${1 + length / 31}) translate(0 -78)`);
      ribbons.setAttribute('opacity', String(ease(0, .11, pull)));
      body.setAttribute('opacity', String(1 - ease(.055, .22, pull)));
      suit.style.transform =
        `translate3d(${x}px,${y}px,0) translate(-50%,-50%) rotate(${angle}deg) scale(${scale})`;
      lines.forEach(([start, end], i) => {
        const opacity = (start ? ease(start, start + .045, t) : 1) * (1 - ease(end - .045, end, t));
        (captions.current!.children[i] as HTMLElement).style.opacity = String(opacity);
      });
    }

    function update() {
      if (!active || frame || document.hidden) return;
      if (root.dataset.fall === 'landed' && scrollY >= distance) return;
      frame = requestAnimationFrame(paint);
    }
    function resize() {
      if (active && !document.hidden && !frame) frame = requestAnimationFrame(paint);
    }
    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (active) history.scrollRestoration = 'auto';
      active = false;
      if (view) {
        view.dispose();
        view = null;
        surface.remove();
        surface = document.createElement('canvas');
        mount.current?.append(surface);
      }
      delete root.dataset.fall;
      hero.style.transform = '';
      hero.inert = false;
      replay.hidden = true;
    }
    function start() {
      if (motion.matches) return stop();
      if (!view) {
        try {
          view = renderer();
        } catch {
          return stop();
        }
        if (!view) return stop();
      }
      active = true;
      // Reloading this entry omits the entire track. Restoring its scroll
      // offset would drop the visitor thousands of pixels into the site.
      history.scrollRestoration = 'manual';
      root.dataset.fall = 'falling';
      replay.hidden = false;
      try { sessionStorage.setItem('fell', '1'); } catch {}
      paint();
    }
    function restart() {
      start();
      window.scrollTo({ top: 0, behavior: 'instant' });
      paint();
      jump.focus({ preventScroll: true });
    }
    function finish() {
      window.scrollTo({ top: hero.offsetTop, behavior: 'instant' });
      paint();
      hero.focus({ preventScroll: true });
    }
    function fallback() {
      const y = active ? Math.max(0, scrollY - hero.offsetTop) : scrollY;
      stop();
      window.scrollTo(0, y);
    }
    function preference() {
      if (motion.matches) fallback();
      else replay.hidden = !('WebGL2RenderingContext' in window);
    }

    first.current ??= !!root.dataset.fall;
    if (first.current) start();
    else {
      history.scrollRestoration = 'auto';
      if (!motion.matches) replay.hidden = !('WebGL2RenderingContext' in window);
    }
    jump.addEventListener('click', finish);
    replay.addEventListener('click', restart);
    screen.addEventListener('webglcontextlost', fallback, true);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', resize);
    motion.addEventListener('change', preference);
    return () => {
      stop();
      jump.removeEventListener('click', finish);
      replay.removeEventListener('click', restart);
      screen.removeEventListener('webglcontextlost', fallback, true);
      surface.remove();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', resize);
      motion.removeEventListener('change', preference);
    };
  }, []);

  return (
    <>
      <div className={styles.track}>
        <div ref={stage} className={styles.stage}>
          <div className={styles.surface} ref={mount} aria-hidden="true" />
          <script dangerouslySetInnerHTML={{ __html: DECIDE }} />
          <div className={styles.traveler} ref={traveler}><Traveler /></div>
          <div className={styles.lines} ref={captions}>
            {lines.map(([, , text]) => <p key={text}>{text}</p>)}
          </div>
          <span className={styles.cue} aria-hidden="true">Scroll
            <svg viewBox="0 0 16 28" fill="none" stroke="currentColor">
              <path d="M8 0v26m-6-7 6 7 6-7" />
            </svg>
          </span>
          <button type="button" className={styles.skip} ref={skip}>Skip the fall</button>
        </div>
      </div>
      <div className={styles.landing} ref={landing} tabIndex={-1}>
        {children}
        <button type="button" className={styles.again} ref={again} hidden>Fall in again</button>
      </div>
    </>
  );
}
