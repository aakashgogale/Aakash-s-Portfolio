import { useEffect, useRef } from 'react';
import { gsap, hasFinePointer, prefersReducedMotion } from '../lib/motion';
import '../styles/Cursor.css';

/**
 * Contextual cursor bubble. Any element with data-cursor="Label" shows a
 * label that trails the pointer; everything else keeps the native cursor.
 * Mouse/trackpad only.
 */
export default function Cursor() {
  const ref = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !hasFinePointer()) return undefined;

    const reduced = prefersReducedMotion();
    const xTo = gsap.quickTo(el, 'x', { duration: reduced ? 0 : 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: reduced ? 0 : 0.45, ease: 'power3.out' });
    let active = null;

    const show = (label) => {
      labelRef.current.textContent = label;
      gsap.to(el, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.8)', overwrite: 'auto' });
    };
    const hide = () => {
      gsap.to(el, { scale: 0, opacity: 0, duration: 0.3, ease: 'power2.out', overwrite: 'auto' });
    };

    const onMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onOver = (e) => {
      const target = e.target.closest?.('[data-cursor]');
      if (target === active) return;
      active = target;
      if (target) show(target.dataset.cursor);
      else hide();
    };

    const onLeaveWindow = () => {
      active = null;
      hide();
    };

    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeaveWindow);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeaveWindow);
      gsap.killTweensOf(el);
    };
  }, []);

  return (
    <div ref={ref} className="cursor-bubble" aria-hidden="true">
      <span ref={labelRef} className="cursor-bubble-label" />
    </div>
  );
}
