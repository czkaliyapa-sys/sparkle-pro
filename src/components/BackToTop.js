'use client';
import { useEffect } from 'react';

export default function BackToTop() {
  useEffect(() => {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    const onScroll = () => btn.classList.toggle('visible', window.scrollY > 200);
    window.addEventListener('scroll', onScroll);
    btn.addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return <a href="#" id="back-to-top" aria-label="Back to top"><i className="fas fa-chevron-up"></i></a>;
}
