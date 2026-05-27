/* global React */

function SectionHeader({ children, accent }) {
  return (
    <div className="bb-section-head">
      <h2 className="bb-section-head__title">{children}</h2>
      {accent && <p className="bb-section-head__accent">{accent}</p>}
      <div className="bb-section-head__rule" />
    </div>
  );
}

function AboutPage() {
  return (
    <main className="bb-page">
      <SectionHeader accent="— our story.">OUR STORY</SectionHeader>

      <div className="bb-hero-pair">
        <img src="../../assets/hero-artisan.jpg" alt="Sorting sorghum" />
        <img src="../../assets/hero-workshop.jpg" alt="Binding a broom" />
      </div>

      <div className="bb-prose">
        <p>Baan Boon is a manufacturer and exporter of natural handcrafted sorghum brooms and brushes.</p>
        <p>With our expertise in handmade brooms and brushes, our local artisans have gently crafted these sorghum brooms and brushes for more than <strong>35 years</strong>. What makes our brooms unique from others are quality and design. We select high-quality sorghum that is long-lasting and pollen-free.</p>
        <p>In the past three decades, we have created more than <strong>1,000 designs</strong> which were made and exported to more than <strong>12 countries</strong> such as Japan, South Korea, Taiwan, the United States, the United Kingdom, Italy, Sweden, Switzerland, France, Germany, Australia, etc.</p>
        <p>At Baan Boon, we treat all of our employees like a family. Most of our employees have been working with us since the beginning. We also continuously encourage local workforce to support the community's employability and artisanal skills.</p>
      </div>

      <div className="bb-illustration-break">
        <img src="../../assets/broom-bid.png" alt="" />
      </div>

      <SectionHeader accent="— our product.">OUR PRODUCT</SectionHeader>
      <div className="bb-prose">
        <p>Our sorghum brooms &amp; brushes save environment as they are pollen-free. With high cleaning capacity, they can be used on all kinds of floor surface: wood, marble, cemented, carpeted, etc.</p>
        <p>It also can be used for different purposes: for indoor and outdoor cleaning, sweeping or cleaning on a table, bed, furniture, car seats, shoes, computer keyboards, etc. without using a vacuum or any electricity energy.</p>
      </div>

      <div className="bb-recognition">
        <div className="bb-recognition__line"></div>
        <h3 className="bb-recognition__title">In 2007, we received the Seal of Excellence for Handicrafts (South East Asia) Programme awarded by UNESCO and AHPADA.</h3>
        <div className="bb-recognition__seals">
          <img src="../../assets/unesco-logo.png" alt="UNESCO" />
          <img src="../../assets/ahpada-logo.png" alt="AHPADA" />
        </div>
      </div>
    </main>
  );
}

Object.assign(window, { AboutPage, SectionHeader });
