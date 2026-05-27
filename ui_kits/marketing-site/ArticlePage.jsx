/* global React, SectionHeader */

const ARTICLES = [
  { img: "hero-workshop.jpg", date: "March 2025", source: "a day Magazine", title: "Thirty-five years of binding sorghum", excerpt: "Inside the family workshop where every broom is signed on the binding thread." },
  { img: "hero-artisan.jpg", date: "January 2025", source: "The Continuum", title: "How a hand-broom outlasts a vacuum", excerpt: "Why the old way — pollen-free sorghum on hardwood — still cleans best." },
  { img: "product-collection.png", date: "October 2024", source: "DesignWanted", title: "Baan Boon's quiet design language", excerpt: "On craft, restraint, and exporting Thai broom-making to 12 countries." },
  { img: "product-3.jpg", date: "August 2024", source: "Casa Living Korea", title: "The handbrush as everyday object", excerpt: "A photo essay on the smallest broom in our collection." },
];

function ArticlePage({ logoDataUrl }) {
  return (
    <main className="bb-page">
      <SectionHeader accent="— articles & press.">OUR INTERVIEW</SectionHeader>
      <p className="bb-lead">Selected press and interviews from over the years.</p>

      <article className="bb-article bb-article--feature">
        <div className="bb-article__img" style={{ backgroundImage: `url(../../assets/${ARTICLES[0].img})` }} />
        <div className="bb-article__body">
          <span className="bb-eyebrow">{ARTICLES[0].source} · {ARTICLES[0].date}</span>
          <h3 className="bb-article__title">{ARTICLES[0].title}</h3>
          <p className="bb-article__excerpt">{ARTICLES[0].excerpt}</p>
          <a className="bb-link" href="#">Read the interview →</a>
        </div>
      </article>

      <div className="bb-article-grid">
        {ARTICLES.slice(1).map((a) => (
          <article key={a.title} className="bb-article">
            <div className="bb-article__img" style={{ backgroundImage: `url(../../assets/${a.img})`, aspectRatio: "4/3" }} />
            <div className="bb-article__body">
              <span className="bb-eyebrow">{a.source} · {a.date}</span>
              <h4 className="bb-article__title">{a.title}</h4>
              <p className="bb-article__excerpt">{a.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

Object.assign(window, { ArticlePage });
