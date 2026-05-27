/* global React */
const { useState } = React;

function NavBar({ active, onNav }) {
  const items = ["About Us", "Product", "Store", "Service", "Article", "Contact Us"];
  return (
    <nav className="bb-nav">
      <a className="bb-nav__logo" href="#" onClick={(e) => { e.preventDefault(); onNav("About Us"); }}>
        <img src="../../assets/logo.png" alt="Baan Boon" />
      </a>
      <ul className="bb-nav__links">
        {items.map((n) => (
          <li key={n}>
            <a href="#" className={active === n ? "is-active" : ""} onClick={(e) => { e.preventDefault(); onNav(n); }}>{n}</a>
          </li>
        ))}
      </ul>
      <div className="bb-nav__socials">
        <a href="https://www.facebook.com/brooms.baanboon" target="_blank" rel="noopener" aria-label="Facebook">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.5V14h2.6v8h3.4z"/></svg>
        </a>
        <a href="https://www.instagram.com/baanboon.brooms/?hl=en" target="_blank" rel="noopener" aria-label="Instagram">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
        </a>
      </div>
    </nav>
  );
}

Object.assign(window, { NavBar });
