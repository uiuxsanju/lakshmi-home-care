import { Check, Minus, Phone, MapPin, Clock, Instagram, ArrowUpRight, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Logo from "@/components/Logo";
import BookingForm from "@/components/BookingForm";
import Gallery from "@/components/Gallery";
import Faq from "@/components/Faq";
import Reveal from "@/components/Reveal";
import ServiceIndex from "@/components/ServiceIndex";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import {
  business,
  packages,
  washroomPrices,
  acPrices,
  categories,
  specials,
  whyUs,
  steps,
  waLink,
  bookMessage,
} from "@/lib/data";

const rupee = (n: number) => `₹${n.toLocaleString("en-IN")}`;

// Rows for the comparison table. "2 washrooms…"/"3 washrooms…" become one row that shows the count.
const WASH = /^(\d+) washrooms machine deep cleaning$/i;
const rowKey = (inc: string) => (WASH.test(inc) ? "Washrooms, machine deep cleaning" : inc);
const allInclusions = Array.from(new Set(packages.flatMap((p) => p.includes.map(rowKey))));
const cell = (includes: string[], row: string) => {
  const hit = includes.find((i) => rowKey(i) === row);
  if (!hit) return null;
  const m = hit.match(WASH);
  return m ? m[1] : true;
};

const ticker = [
  "Home deep cleaning",
  "Washrooms",
  "Kitchen & chimney",
  "Sofa & mattress",
  "AC service & gas filling",
  "Interior & exterior painting",
  "POP & false ceilings",
  "Modular kitchens",
  "Office cleaning",
];

export default function Home() {
  const hello = "Hi Lakshmi Home Care 👋 I'd like to book a service.";

  return (
    <>
      <Reveal />
      <Header />

      <main id="top">
        {/* ───────── HERO ───────── */}
        <section className="hero">
          <div className="container">
            <div className="hero-top">
              <p className="eyebrow" data-reveal>
                <span className="dot" /> Home care in Visakhapatnam · All areas
              </p>
              <h1 data-reveal>
                Clean spaces, <em>better</em> living.
              </h1>
            </div>

            <div className="hero-grid">
              <div className="hero-copy" data-reveal>
                <p className="lead">
                  Deep cleaning, AC service, painting, ceilings and interiors, done by our own uniformed team. Fixed prices,
                  no GST, and booking takes one WhatsApp message.
                </p>
                <div className="cta-row">
                  <a className="btn btn-primary" href={waLink(bookMessage("Home Deep Cleaning"))} target="_blank" rel="noopener">
                    <WhatsAppIcon size={19} /> Book on WhatsApp
                  </a>
                  <a className="btn btn-line" href={`tel:+91${business.phone}`}>
                    <Phone size={17} /> {business.phoneDisplay}
                  </a>
                </div>
                <dl className="hero-facts">
                  <div>
                    <dt>2BHK deep clean</dt>
                    <dd>{rupee(4000)}</dd>
                  </div>
                  <div>
                    <dt>Washroom</dt>
                    <dd>₹450</dd>
                  </div>
                  <div>
                    <dt>AC service</dt>
                    <dd>₹650</dd>
                  </div>
                </dl>
              </div>

              <figure className="hero-photo" data-reveal>
                <img
                  src="/images/hero-lakshmi-team.webp"
                  srcSet="/images/hero-lakshmi-team-900.webp 900w, /images/hero-lakshmi-team.webp 1536w"
                  sizes="(max-width: 900px) 100vw, 60vw"
                  alt="Lakshmi Home Care Services team cleaning a living room in branded uniforms"
                  width={1536}
                  height={1024}
                  fetchPriority="high"
                />
                <figcaption>Our team, in uniform, at a home in Vizag.</figcaption>
              </figure>
            </div>
          </div>

          <div className="ticker" aria-hidden="true">
            <div className="ticker-track">
              {[...ticker, ...ticker].map((t, i) => (
                <span key={i}>
                  {t} <i>✦</i>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── SERVICES (index list) ───────── */}
        <section id="services" className="section">
          <div className="container">
            <header className="sec-head" data-reveal>
              <span className="sec-no">01</span>
              <h2>What we do</h2>
              <p>Five trades, one team. Tap any service to book it on WhatsApp.</p>
            </header>
            <ServiceIndex />
          </div>
        </section>

        {/* ───────── PACKAGES (comparison table) ───────── */}
        <section id="packages" className="section section-paper">
          <div className="container">
            <header className="sec-head" data-reveal>
              <span className="sec-no">02</span>
              <h2>House deep cleaning</h2>
              <p>Fixed price per house. Everything ticked is included. No GST, no taxes, no hidden charges.</p>
            </header>

            <div className="table-wrap" data-reveal>
              <table className="pkg-table">
                <thead>
                  <tr>
                    <th scope="col" className="sticky-col">
                      <span className="th-label">What&apos;s included</span>
                    </th>
                    {packages.map((p) => (
                      <th scope="col" key={p.id} className={p.popular ? "is-pop" : ""}>
                        <span className="pop-tag">{p.popular ? "Most booked" : "\u00a0"}</span>
                        <span className="pkg-name">{p.title.replace(" House", "")}</span>
                        <span className="pkg-sub">{p.subtitle}</span>
                        <span className="pkg-amt">{rupee(p.price)}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {allInclusions.map((inc) => (
                    <tr key={inc}>
                      <th scope="row" className="sticky-col">
                        {inc}
                      </th>
                      {packages.map((p) => (
                        <td key={p.id} className={p.popular ? "is-pop" : ""}>
                          {(() => {
                            const v = cell(p.includes, inc);
                            if (v === null) return <Minus size={15} className="no" aria-label="Not included" />;
                            if (v === true) return <Check size={17} className="yes" aria-label="Included" />;
                            return <span className="count">{v}</span>;
                          })()}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th className="sticky-col" />
                    {packages.map((p) => (
                      <td key={p.id} className={p.popular ? "is-pop" : ""}>
                        <a className="btn btn-primary btn-sm" href={waLink(bookMessage(p.title, rupee(p.price)))} target="_blank" rel="noopener">
                          Book
                        </a>
                      </td>
                    ))}
                  </tr>
                </tfoot>
              </table>
            </div>
            <ol className="pkg-mobile">
              {packages.map((p) => (
                <li key={p.id} data-reveal>
                  <div className="pm-head">
                    <div>
                      <h3>{p.title.replace(" House", "")}</h3>
                      <span className="pkg-sub">{p.subtitle}</span>
                    </div>
                    <span className="pm-price">{rupee(p.price)}</span>
                  </div>
                  {p.popular && <span className="pm-pop">Most booked</span>}
                  <p className="pm-inc">{p.includes.join(" · ")}</p>
                  <a className="btn btn-primary" href={waLink(bookMessage(p.title, rupee(p.price)))} target="_blank" rel="noopener">
                    <WhatsAppIcon size={17} /> Book {p.title.replace(" House", "")}
                  </a>
                </li>
              ))}
            </ol>
            <p className="table-note">
              Villa, bigger home or office?{" "}
              <a className="btn btn-primary btn-sm" href={waLink(bookMessage("Custom deep cleaning quote"))} target="_blank" rel="noopener">
                <WhatsAppIcon size={16} /> Ask for a custom quote
              </a>
            </p>
          </div>
        </section>

        {/* ───────── PRICE LIST (menu) ───────── */}
        <section id="prices" className="section section-ink">
          <div className="container">
            <header className="sec-head light" data-reveal>
              <span className="sec-no">03</span>
              <h2>Price list</h2>
              <p>What you see is what you pay. Tap a price to book it.</p>
            </header>

            <div className="menu">
              <div className="menu-col" data-reveal>
                <img className="menu-img" src="/images/washroom.webp" alt="A freshly cleaned washroom" loading="lazy" />
                <h3>Washrooms</h3>
                <MenuList items={washroomPrices} />
              </div>
              <div className="menu-col" data-reveal>
                <img className="menu-img" src="/images/ac-repair.webp" alt="AC technician servicing a split AC" loading="lazy" />
                <h3>Air conditioners</h3>
                <MenuList items={acPrices} />
                <p className="menu-note">Repairs and board complaints are priced after inspection.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── SPECIALISED (collage) ───────── */}
        <section className="section">
          <div className="container">
            <header className="sec-head" data-reveal>
              <span className="sec-no">04</span>
              <h2>Just one room? Sure.</h2>
              <p>Book a single job, done with the same care as a full deep clean.</p>
            </header>
            <div className="collage">
              {specials.map((s, i) => (
                <a key={s.title} className={`tile tile-${i + 1}`} href={waLink(bookMessage(s.title, s.from ? `from ${s.from}` : undefined))} target="_blank" rel="noopener" data-reveal>
                  <div className="tile-img">
                    <img src={s.image} alt={s.title} loading="lazy" />
                  </div>
                  <div className="tile-cap">
                    <h3>
                      {s.title}
                      {s.from && <span> · from {s.from}</span>}
                    </h3>
                    <p>{s.text}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── WHY US (statement + list) ───────── */}
        <section id="why-us" className="section section-paper">
          <div className="container why">
            <div className="why-left" data-reveal>
              <span className="sec-no">05</span>
              <h2 className="statement">
                We clean your home like it&apos;s our own, and you know the price <em>before</em> we start.
              </h2>
              <img className="why-img" src="/images/living-room.webp" alt="A clean, bright living room" loading="lazy" />
            </div>
            <ol className="why-list">
              {whyUs.map((w, i) => (
                <li key={w.title} data-reveal>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── PROCESS (timeline) ───────── */}
        <section className="section">
          <div className="container">
            <header className="sec-head" data-reveal>
              <span className="sec-no">06</span>
              <h2>How booking works</h2>
            </header>
            <ol className="timeline">
              {steps.map((s, i) => (
                <li key={s.title} data-reveal>
                  <span className="t-step">Step {i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── BOOKING ───────── */}
        <section id="book" className="section section-green">
          <div className="container book">
            <div className="book-info" data-reveal>
              <span className="sec-no">07</span>
              <h2>Book your slot</h2>
              <p>Fill this in and WhatsApp opens with your details ready to send. We reply with a confirmed time.</p>
              <dl className="contact">
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a href={waLink("Hi Lakshmi Home Care 👋")} target="_blank" rel="noopener">
                      +91 {business.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Call</dt>
                  <dd>
                    <a href={`tel:+91${business.phone}`}>+91 {business.phoneDisplay}</a>
                  </dd>
                </div>
                <div>
                  <dt>Area</dt>
                  <dd>
                    <MapPin size={15} /> All locations in Vizag
                  </dd>
                </div>
                <div>
                  <dt>Hours</dt>
                  <dd>
                    <Clock size={15} /> {business.hours}
                  </dd>
                </div>
              </dl>
            </div>
            <div className="book-form" data-reveal>
              <BookingForm />
            </div>
          </div>
        </section>

        {/* ───────── OFFERS ───────── */}
        <section id="gallery" className="section">
          <div className="container">
            <header className="sec-head sec-head-row" data-reveal>
              <div>
                <span className="sec-no">08</span>
                <h2>Latest offers</h2>
              </div>
              <a className="link-arrow" href={business.instagram} target="_blank" rel="noopener">
                <Instagram size={16} /> {business.instagramHandle} <ArrowUpRight size={15} />
              </a>
            </header>
            <Gallery />
          </div>
        </section>

        {/* ───────── FAQ ───────── */}
        <section className="section section-paper">
          <div className="container faq-wrap">
            <header className="faq-head" data-reveal>
              <span className="sec-no">09</span>
              <h2>Questions</h2>
              <p>
                Something else? <a href={waLink("Hi Lakshmi Home Care 👋 I have a question:")} target="_blank" rel="noopener">Ask us on WhatsApp</a>.
              </p>
            </header>
            <Faq />
          </div>
        </section>
      </main>

      {/* ───────── FOOTER ───────── */}
      <footer className="footer">
        <div className="container">
          <div className="foot-cta">
            <h2>
              Ready when <em>you</em> are.
            </h2>
            <div className="cta-row">
              <a className="btn btn-primary" href={waLink(hello)} target="_blank" rel="noopener">
                <WhatsAppIcon size={19} /> Chat on WhatsApp
              </a>
              <a className="btn btn-line light" href={`tel:+91${business.phone}`}>
                <Phone size={17} /> Call {business.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="foot-grid">
            <div className="foot-brand">
              <Logo size={96} full />
              <p>
                <strong>Lakshmi Home Care Services</strong>
                <br />
                {business.tagline}. Visakhapatnam, Andhra Pradesh.
              </p>
            </div>
            <div>
              <h4>Services</h4>
              <ul>
                {categories.map((c) => (
                  <li key={c.id}>
                    <a href="#services">{c.title}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Packages</h4>
              <ul>
                {packages.map((p) => (
                  <li key={p.id}>
                    <a href="#packages">
                      {p.title.replace(" House", "")} · {rupee(p.price)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li>
                  <a href={`tel:+91${business.phone}`}>+91 {business.phoneDisplay}</a>
                </li>
                <li>
                  <a href={business.instagram} target="_blank" rel="noopener">
                    Instagram
                  </a>
                </li>
                <li>All locations in Vizag</li>
              </ul>
            </div>
          </div>

          <div className="foot-mark" aria-hidden="true">
            Lakshmi<span>.</span>
          </div>

          <div className="foot-bottom">
            <span>
              © {new Date().getFullYear()} {business.name}
            </span>
            <span>No GST · No taxes · No hidden charges</span>
          </div>
        </div>
      </footer>

      <a className="wa-float" href={waLink(hello)} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <WhatsAppIcon size={28} />
      </a>
      <div className="mobile-bar">
        <a href={`tel:+91${business.phone}`} className="mb-call">
          <Phone size={18} /> Call
        </a>
        <a href={waLink(hello)} target="_blank" rel="noopener" className="mb-wa">
          <WhatsAppIcon size={19} /> Book on WhatsApp <ArrowRight size={16} />
        </a>
      </div>
    </>
  );
}

function MenuList({ items }: { items: { name: string; note?: string; price: string }[] }) {
  return (
    <ul className="menu-list">
      {items.map((p) => (
        <li key={p.name}>
          <a href={waLink(bookMessage(p.name, p.price))} target="_blank" rel="noopener">
            <span className="m-name">
              {p.name}
              {p.note && <small>{p.note}</small>}
            </span>
            <span className="m-dots" aria-hidden="true" />
            <span className="m-price">{p.price}</span>
            <span className="m-book">
              <WhatsAppIcon size={14} /> Book
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
