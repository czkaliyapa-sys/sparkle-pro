'use client';
export default function Topbar() {
  return (
    <div className="spm-topbar d-none d-md-block">
      <div className="container">
        <div className="d-flex align-items-center justify-content-between">
          <div className="spm-top-info">
            <span><i className="fas fa-map-marker-alt"></i> Corby/Kettering, Northamptonshire</span>
            <a href="tel:+447577688685"><span><i className="fas fa-phone"></i> +44 7577 688685</span></a>
            <a href="mailto:info@sparkle-pro.co.uk"><span><i className="fas fa-envelope"></i> info@sparkle-pro.co.uk</span></a>
          </div>
          <div className="spm-top-social">
            <a href="https://www.facebook.com/share/1CkZBJoebF/?mibextid=wwXIfr" target="_blank" rel="noopener" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            <a href="https://www.tiktok.com/@sparklepromaintenance_uk?_r=1&_t=ZN-95rXhtjRYXu" target="_blank" rel="noopener" aria-label="TikTok"><i className="fab fa-tiktok"></i></a>
            <a href="https://www.instagram.com/sparklepromaintenance_uk?igsh=b253aHJleWluZXJz" target="_blank" rel="noopener" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            <a href="https://wa.me/447577688685" target="_blank" rel="noopener" aria-label="WhatsApp"><i className="fab fa-whatsapp"></i></a>
          </div>
        </div>
      </div>
    </div>
  );
}
