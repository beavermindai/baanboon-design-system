/* global React */

function Footer() {
  return (
    <footer className="bb-footer">
      <div className="bb-footer__logo">
        <img src="../../assets/logo.png" alt="Baan Boon" />
      </div>
      <div className="bb-footer__cols">
        <div className="bb-footer__col">
          <p className="bb-footer__brand">Baan Boon Brooms</p>
          <p className="bb-footer__thai">บ้านบูรณ์</p>
        </div>
        <div className="bb-footer__col">
          <p className="bb-footer__eye">For contact and ordering</p>
          <p>Line : <a href="https://lin.ee/xOK4J6Q" target="_blank" rel="noopener">@baanboonbrooms</a></p>
          <p>Email : <a href="mailto:baanboon@somboonphol.com">baanboon@somboonphol.com</a></p>
        </div>
        <div className="bb-footer__col">
          <div className="bb-footer__socials">
            <a href="https://lin.ee/xOK4J6Q" target="_blank" rel="noopener" aria-label="Line">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C6.5 3 2 6.6 2 11c0 4 3.6 7.3 8.6 8 .4.1.9.2 1 .6.1.3 0 .8 0 1.2l-.2.9c0 .3-.2 1.1.9.6 1.1-.5 6-3.5 8.2-6 1.5-1.7 2.5-3.5 2.5-5.3 0-4.4-4.5-8-10-8z"/></svg>
            </a>
            <a href="https://www.facebook.com/brooms.baanboon" target="_blank" rel="noopener" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.5V14h2.6v8h3.4z"/></svg>
            </a>
            <a href="https://www.instagram.com/baanboon.brooms/?hl=en" target="_blank" rel="noopener" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            </a>
          </div>
        </div>
      </div>
      <p className="bb-footer__copy">© Somboonphol Craft Co., Ltd., Thailand</p>
    </footer>
  );
}

Object.assign(window, { Footer });
