import React, { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import '../styles/LogoLoop.css';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const SMOOTH_TAU = 0.25;
const GLIDE_TAU = 0.8;
const DRAG_THRESHOLD = 6;
const MAX_FLING = 4000;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const toCssLength = (value) => (typeof value === 'number' ? `${value}px` : (value ?? undefined));

const smootherstep = (t) => t * t * t * (t * (t * 6 - 15) + 10);

const fadeMask = (size) => {
  const span = clamp(size, 0, 0.5) * 100;
  if (span <= 0) return undefined;
  const stops = [];
  for (let i = 0; i <= 12; i++) {
    stops.push(`rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${((span * i) / 12).toFixed(3)}%`);
  }
  for (let i = 12; i >= 0; i--) {
    stops.push(`rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${(100 - (span * i) / 12).toFixed(3)}%`);
  }
  return `linear-gradient(to right, ${stops.join(', ')})`;
};

export const LogoLoop = memo(
  ({
    logos = [],
    speed = 90,
    direction = 'left',
    width = '100%',
    logoHeight = 44,
    gap = 48,
    hoverSpeed = 0,
    fadeOut = true,
    fadeOutWidth = 0.1,
    scaleOnHover = true,
    draggable = true,
    ariaLabel = 'Partner logos',
    className = '',
    style,
  }) => {
    const rootRef = useRef(null);
    const trackRef = useRef(null);
    const [copies, setCopies] = useState(2);

    const configRef = useRef({
      speed,
      dirSign: direction === 'right' ? -1 : 1,
      hoverSpeed,
      draggable,
    });

    configRef.current = {
      speed,
      dirSign: direction === 'right' ? -1 : 1,
      hoverSpeed,
      draggable,
    };

    useIsomorphicLayoutEffect(() => {
      const root = rootRef.current;
      const track = trackRef.current;
      if (!root || !track) return;

      const query =
        typeof window.matchMedia === 'function'
          ? window.matchMedia('(prefers-reduced-motion: reduce)')
          : null;

      const st = {
        offset: 0,
        velocity: 0,
        period: 0,
        hovered: false,
        focused: false,
        drag: null,
        glide: false,
        suppressUntil: 0,
        visible: typeof IntersectionObserver === 'undefined',
        raf: 0,
        last: 0,
        reduced: !!query?.matches,
        destroyed: false,
      };

      const measure = () => {
        const firstList = track.children[0];
        if (!firstList) return;
        const period = firstList.getBoundingClientRect().width;
        const containerWidth = root.getBoundingClientRect().width;
        if (period > 0) {
          st.period = period;
          const neededCopies = Math.max(2, Math.ceil(containerWidth / period) + 2);
          setCopies((prev) => (prev !== neededCopies ? neededCopies : prev));
        }
      };

      const frame = (now) => {
        st.raf = 0;
        if (st.destroyed || st.period <= 0) return;

        const cfg = configRef.current;
        const dt = st.last ? clamp((now - st.last) / 1000, 0, 0.1) : 0;
        st.last = now;

        const paused = st.focused || (st.hovered && cfg.hoverSpeed !== undefined);
        const activeSpeed = st.focused ? 0 : (cfg.hoverSpeed ?? 0);
        const target = st.reduced
          ? 0
          : paused
            ? activeSpeed * cfg.dirSign
            : cfg.speed * cfg.dirSign;

        if (!st.drag?.active) {
          const tau = st.glide ? GLIDE_TAU : SMOOTH_TAU;
          st.velocity += (target - st.velocity) * (1 - Math.exp(-dt / tau));
          if (st.glide && Math.abs(st.velocity - target) < 2) st.glide = false;
          if (Math.abs(st.velocity - target) < 0.01) st.velocity = target;
          st.offset += st.velocity * dt;
        }

        const P = st.period;
        st.offset = ((st.offset % P) + P) % P;
        track.style.transform = `translate3d(${(-st.offset).toFixed(2)}px, 0px, 0px)`;

        if (st.visible && !st.destroyed) {
          st.raf = requestAnimationFrame(frame);
        }
      };

      const wake = () => {
        if (st.raf || st.destroyed || !st.visible) return;
        st.last = 0;
        st.raf = requestAnimationFrame(frame);
      };

      const onEnter = () => {
        st.hovered = true;
      };

      const onLeave = () => {
        st.hovered = false;
      };

      const onDown = (e) => {
        if (!configRef.current.draggable || (e.pointerType === 'mouse' && e.button !== 0)) return;
        st.drag = {
          id: e.pointerId,
          startX: e.clientX,
          anchor: 0,
          offset: st.offset,
          active: false,
          samples: [],
        };
      };

      const onMove = (e) => {
        const d = st.drag;
        if (!d || e.pointerId !== d.id) return;
        const deltaX = e.clientX - d.startX;

        if (!d.active) {
          if (Math.abs(deltaX) < DRAG_THRESHOLD) return;
          d.active = true;
          d.anchor = deltaX;
          d.offset = st.offset;
          st.glide = false;
          st.velocity = 0;
          try {
            root.setPointerCapture(e.pointerId);
          } catch {}
          root.setAttribute('data-dragging', '');
        }

        const P = st.period || 1;
        const next = d.offset - (deltaX - d.anchor);
        st.offset = ((next % P) + P) % P;

        const now = performance.now();
        d.samples.push([now, deltaX]);
        while (d.samples.length > 2 && now - d.samples[0][0] > 100) d.samples.shift();
      };

      const endDrag = (e, cancelled) => {
        const d = st.drag;
        if (!d || e.pointerId !== d.id) return;
        st.drag = null;
        if (!d.active) return;

        root.removeAttribute('data-dragging');
        try {
          root.releasePointerCapture(e.pointerId);
        } catch {}

        const now = performance.now();
        st.suppressUntil = now + 350;
        let v = 0;
        if (!cancelled && d.samples.length > 1) {
          const [t0, x0] = d.samples[0];
          const [t1, x1] = d.samples[d.samples.length - 1];
          if (t1 > t0 && now - t1 < 80) {
            v = clamp((-(x1 - x0) / (t1 - t0)) * 1000, -MAX_FLING, MAX_FLING);
          }
        }
        st.velocity = v;
        st.glide = Math.abs(v) > 30;
      };

      const onUp = (e) => endDrag(e, false);
      const onCancel = (e) => endDrag(e, true);
      const onClick = (e) => {
        if (performance.now() < st.suppressUntil) {
          e.preventDefault();
          e.stopPropagation();
          st.suppressUntil = 0;
        }
      };

      const onFocusIn = () => {
        st.focused = true;
      };
      const onFocusOut = (e) => {
        if (!root.contains(e.relatedTarget)) st.focused = false;
      };

      const onMotion = () => {
        st.reduced = !!query?.matches;
      };

      measure();
      wake();

      const resizeObserver =
        typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
      resizeObserver?.observe(root);
      if (track.children[0]) resizeObserver?.observe(track.children[0]);

      const intersectionObserver =
        typeof IntersectionObserver !== 'undefined'
          ? new IntersectionObserver(
              (entries) => {
                st.visible = entries[entries.length - 1].isIntersecting;
                if (st.visible) wake();
              },
              { threshold: 0.05 }
            )
          : null;
      intersectionObserver?.observe(root);

      root.addEventListener('pointerenter', onEnter);
      root.addEventListener('pointerleave', onLeave);
      root.addEventListener('pointerdown', onDown);
      root.addEventListener('pointermove', onMove);
      root.addEventListener('pointerup', onUp);
      root.addEventListener('pointercancel', onCancel);
      root.addEventListener('lostpointercapture', onCancel);
      root.addEventListener('click', onClick, true);
      root.addEventListener('focusin', onFocusIn);
      root.addEventListener('focusout', onFocusOut);
      query?.addEventListener?.('change', onMotion);

      return () => {
        st.destroyed = true;
        if (st.raf) cancelAnimationFrame(st.raf);
        resizeObserver?.disconnect();
        intersectionObserver?.disconnect();
        root.removeEventListener('pointerenter', onEnter);
        root.removeEventListener('pointerleave', onLeave);
        root.removeEventListener('pointerdown', onDown);
        root.removeEventListener('pointermove', onMove);
        root.removeEventListener('pointerup', onUp);
        root.removeEventListener('pointercancel', onCancel);
        root.removeEventListener('lostpointercapture', onCancel);
        root.removeEventListener('click', onClick, true);
        root.removeEventListener('focusin', onFocusIn);
        root.removeEventListener('focusout', onFocusOut);
        query?.removeEventListener?.('change', onMotion);
      };
    }, [logos.length, gap, logoHeight]);

    const maskImage = useMemo(() => (fadeOut ? fadeMask(fadeOutWidth) : undefined), [fadeOut, fadeOutWidth]);

    if (!logos.length) return null;

    return (
      <div
        ref={rootRef}
        className={`logoloop ${scaleOnHover ? 'logoloop--scale-hover' : ''} ${className}`.trim()}
        data-draggable={draggable}
        role="region"
        aria-label={ariaLabel}
        style={{
          width: toCssLength(width),
          '--logoloop-gap': toCssLength(gap),
          '--logoloop-logoHeight': toCssLength(logoHeight),
          maskImage,
          WebkitMaskImage: maskImage,
          ...style,
        }}
      >
        <div ref={trackRef} className="logoloop__track">
          {Array.from({ length: copies }).map((_, copyIndex) => (
            <ul
              key={copyIndex}
              className="logoloop__list"
              aria-hidden={copyIndex > 0 ? 'true' : undefined}
            >
              {logos.map((item, itemIndex) => {
                const content = item.node ? (
                  item.node
                ) : (
                  <img
                    src={item.src}
                    alt={copyIndex === 0 ? (item.alt || item.title || '') : ''}
                    className="logoloop__img"
                    draggable={false}
                    loading="lazy"
                  />
                );

                return (
                  <li key={`${copyIndex}-${item.title || itemIndex}`} className="logoloop__item">
                    <div className="logoloop__content">
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="logoloop__link"
                          aria-label={item.title || item.alt}
                          tabIndex={copyIndex > 0 ? -1 : undefined}
                        >
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    );
  }
);

LogoLoop.displayName = 'LogoLoop';
export default LogoLoop;