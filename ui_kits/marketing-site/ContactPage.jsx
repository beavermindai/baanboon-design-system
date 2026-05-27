/* global React, SectionHeader */
const { useState: useStateContact } = React;

function ContactPage() {
  const [form, setForm] = useStateContact({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useStateContact(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <main className="bb-page bb-page--narrow">
      <SectionHeader accent="— say hello.">CONTACT US</SectionHeader>

      <div className="bb-contact-grid">
        <div className="bb-contact-info">
          <p className="bb-contact-info__brand">Baan Boon Brooms</p>
          <p className="bb-contact-info__thai">บ้านบูรณ์</p>
          <p className="bb-contact-info__copy">For wholesale, custom designs, or to visit the workshop — drop us a line. We answer in English, Thai, or Japanese.</p>

          <dl className="bb-contact-info__list">
            <div><dt>Line</dt><dd><a href="https://lin.ee/xOK4J6Q" target="_blank" rel="noopener">@baanboonbrooms</a></dd></div>
            <div><dt>Email</dt><dd><a href="mailto:baanboon@somboonphol.com">baanboon@somboonphol.com</a></dd></div>
            <div><dt>Instagram</dt><dd><a href="https://www.instagram.com/baanboon.brooms/?hl=en" target="_blank" rel="noopener">@baanboon.brooms</a></dd></div>
            <div><dt>Facebook</dt><dd><a href="https://www.facebook.com/brooms.baanboon" target="_blank" rel="noopener">brooms.baanboon</a></dd></div>
          </dl>
        </div>

        {sent ? (
          <div className="bb-contact-thanks">
            <span className="bb-script">Thanks for submitting!</span>
            <p>We'll reply within a day or two. In the meantime, follow along on <a href="https://www.instagram.com/baanboon.brooms/?hl=en" target="_blank" rel="noopener">Instagram</a>.</p>
          </div>
        ) : (
          <form className="bb-contact-form" onSubmit={submit}>
            <div className="bb-field-row">
              <div className="bb-field"><label>Name</label><input value={form.name} onChange={set("name")} required /></div>
              <div className="bb-field"><label>Email</label><input type="email" value={form.email} onChange={set("email")} required /></div>
            </div>
            <div className="bb-field"><label>Subject</label><input value={form.subject} onChange={set("subject")} /></div>
            <div className="bb-field"><label>Message</label><textarea rows="5" value={form.message} onChange={set("message")} required /></div>
            <button type="submit" className="bb-btn bb-btn--accent">SEND</button>
          </form>
        )}
      </div>
    </main>
  );
}

Object.assign(window, { ContactPage });
