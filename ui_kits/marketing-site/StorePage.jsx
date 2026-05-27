/* global React, SectionHeader */

const STORES = [
  { region: "Bangkok", name: "Atelier Pichita", area: "Ari", note: "Mon–Sat · 10:00–19:00" },
  { region: "Bangkok", name: "Slowcombo", area: "Charoenkrung", note: "Daily · 11:00–20:00" },
  { region: "Bangkok", name: "Casa Pagoda", area: "Ekkamai", note: "Tue–Sun · 11:00–19:00" },
  { region: "Chiang Mai", name: "Sop Moei Arts", area: "Old City", note: "Wed–Mon · 10:00–18:00" },
  { region: "Chiang Mai", name: "The Goodcery", area: "Nimman", note: "Daily · 09:00–20:00" },
  { region: "International", name: "Postalco Tokyo", area: "Shibuya, Japan", note: "By appointment" },
  { region: "International", name: "Tortoise General Store", area: "Venice, USA", note: "Daily · 11:00–18:00" },
];

function StorePage() {
  const regions = ["Bangkok", "Chiang Mai", "International"];
  return (
    <main className="bb-page">
      <SectionHeader accent="— our stores.">OUR STORES</SectionHeader>

      <p className="bb-lead">Baan Boon brooms are stocked at a small set of carefully chosen partners — independent design shops and craft galleries, in Thailand and abroad. Visit any to see the work in person, or order directly via Line.</p>

      {regions.map((r) => (
        <section key={r} className="bb-store-region">
          <h3 className="bb-store-region__title">{r}</h3>
          <ul className="bb-store-list">
            {STORES.filter((s) => s.region === r).map((s) => (
              <li key={s.name} className="bb-store">
                <div className="bb-store__row">
                  <span className="bb-store__name">{s.name}</span>
                  <span className="bb-store__area">{s.area}</span>
                  <span className="bb-store__note">{s.note}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}

Object.assign(window, { StorePage });
