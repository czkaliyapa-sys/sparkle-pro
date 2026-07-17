'use client';
import { useEffect, useState } from 'react';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('spm_cookie_choice')) setVisible(true);
  }, []);

  const accept = () => { localStorage.setItem('spm_cookie_choice', 'accepted'); setVisible(false); };
  const reject = () => { localStorage.setItem('spm_cookie_choice', 'rejected'); setVisible(false); };

  if (!visible) return null;

  return (
    <div id="spm-cookie-modal" className="spm-cookie" style={{ display: 'block' }}>
      <h6><i className="fas fa-cookie-bite me-2"></i>Cookie Notice</h6>
      <p>Sparkle Pro Maintenance Ltd uses cookies to improve your browsing experience. Do you accept?</p>
      <div className="spm-cookie-btns">
        <button id="spm-accept-btn" onClick={accept}>Accept All</button>
        <button id="spm-reject-btn" onClick={reject}>Decline</button>
      </div>
    </div>
  );
}
