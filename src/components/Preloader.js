'use client';
import { useEffect, useState } from 'react';

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 1300);
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;

  return (
    <div id="spm-preloader" style={{ opacity: visible ? 1 : 0 }}>
      <div className="spm-loader-logo"><span>SPARKLE</span> PRO</div>
      <div className="spm-spinner"></div>
    </div>
  );
}
