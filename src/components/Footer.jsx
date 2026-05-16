export default function Footer() {
  const handleAnchor = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer" id="footer">
      <div className="footer-divider"/>

     
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <span className="footer-copy">© 2026 Vinayak Maurya. All rights reserved.</span>
          <span className="footer-made">Built with ✦ passion &amp; code</span>
        </div>
      </div>
    </footer>
  );
}
