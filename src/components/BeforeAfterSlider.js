'use client';
import { useEffect, useRef } from 'react';

export default function BeforeAfterSlider({ before, after, altBefore, altAfter }) {
  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    const afterEl = slider.querySelector('.spm-ba-after');
    const dividerEl = slider.querySelector('.spm-ba-divider');
    const handleEl = slider.querySelector('.spm-ba-handle');
    let isDragging = false;

    const setPos = (x) => {
      const rect = slider.getBoundingClientRect();
      const pct = Math.min(Math.max((x - rect.left) / rect.width * 100, 2), 98);
      if (afterEl) {
        afterEl.style.width = pct + '%';
        const img = afterEl.querySelector('img');
        if (img) img.style.width = (10000 / pct) + '%';
      }
      if (dividerEl) dividerEl.style.left = pct + '%';
      if (handleEl) handleEl.style.left = pct + '%';
    };

    // Touch state: decide between a vertical page-scroll and a horizontal slider drag
    // so the user is never "trapped" on the slider while scrolling the page.
    let startX = 0, startY = 0, decided = false, touchDragging = false;

    const onDown = (e) => { isDragging = true; setPos(e.clientX); e.preventDefault(); };
    const onMove = (e) => { if (isDragging) setPos(e.clientX); };
    const onUp = () => { isDragging = false; };

    const onTouchStart = (e) => {
      startX = e.touches[0].clientX; startY = e.touches[0].clientY;
      decided = false; touchDragging = false;
    };
    const onTouchMove = (e) => {
      const t = e.touches[0];
      if (!decided) {
        const dx = Math.abs(t.clientX - startX), dy = Math.abs(t.clientY - startY);
        if (dx < 8 && dy < 8) return;        // too small to tell yet
        decided = true;
        touchDragging = dx > dy;             // horizontal intent → drag, else let page scroll
        if (touchDragging) setPos(startX);
      }
      if (touchDragging) { e.preventDefault(); setPos(t.clientX); }
    };
    const onTouchEnd = () => { decided = false; touchDragging = false; };

    slider.addEventListener('mousedown', onDown);
    slider.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('mousemove', onMove);
    slider.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchend', onTouchEnd);
    return () => {
      slider.removeEventListener('mousedown', onDown);
      slider.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('mousemove', onMove);
      slider.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, []);

  return (
    <div className="spm-ba-slider" ref={sliderRef} style={{ touchAction: 'pan-y' }}>
      <img loading="lazy" src={before} alt={altBefore || 'Before cleaning'} />
      <div className="spm-ba-after">
        <img loading="lazy" src={after} alt={altAfter || 'After cleaning'} />
      </div>
      <div className="spm-ba-divider"></div>
      <div className="spm-ba-handle"><i className="fas fa-arrows-left-right"></i></div>
      <span className="spm-ba-label spm-ba-label-before">Before</span>
      <span className="spm-ba-label spm-ba-label-after">After</span>
    </div>
  );
}
