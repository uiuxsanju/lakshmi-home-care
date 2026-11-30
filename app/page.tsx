import {
  ShieldCheck,
  Leaf,
  Clock,
  Sparkles,
  Snowflake,
  PaintRoller,
  LayoutGrid,
  Sofa,
  Check,
  Phone,
  MapPin,
  BadgeIndianRupee,
  Users,
  Wrench,
  ThumbsUp,
  Instagram,
  Bath,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import Header from "@/components/Header";
import BookingForm from "@/components/BookingForm";
import Gallery from "@/components/Gallery";
import Faq from "@/components/Faq";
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

const catIcons = {
  sparkles: Sparkles,
  snowflake: Snowflake,
  paint: PaintRoller,
  ceiling: LayoutGrid,
  sofa: Sofa,
};

const whyIcons = [Users, Wrench, Leaf, Clock, BadgeIndianRupee, ThumbsUp];

const rupee = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const SHOW = 6;

export default function Home() {
  return (
    <>
      <Header />

      <main id="top">
        {/* ───────── HERO ───────── */}
        <section className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="container hero-grid">
          <div className="hero-inner">
            <span className="pill pill-glass">
              <MapPin size={15} /> Serving all locations in Vizag
            </span>
            <h1>
              Clean Spaces,
              <br />
              <em>Better Living.</em>
            </h1>
            <p className="hero-lead">
              Premium deep cleaning, AC service, painting, ceilings and interiors for homes and offices in Visakhapatnam.
              Trained team, professional machines, honest fixed prices.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-wa btn-lg" href={waLink(bookMessage("Home Deep Cleaning"))} target="_blank" rel="noopener">
                <WhatsAppIcon size={22} /> Book on WhatsApp
              </a>
              <a className="btn btn-glass btn-lg" href={`tel:+91${business.phone}`}>
                <Phone size={19} /> {business.phoneDisplay}
              </a>
            </div>
            <ul className="hero-trust">
              <li>
                <BadgeIndianRupee /> No GST · No hidden charges
              </li>
              <li>
                <ShieldCheck /> Trained & reliable staff
              </li>
              <li>
                <Leaf /> Eco-friendly products
              </li>
            </ul>
          </div>
          <figure className="hero-figure">
            <img
              src="/images/hero-lakshmi-team.webp"
              srcSet="/images/hero-lakshmi-team-900.webp 900w, /images/hero-lakshmi-team.webp 1536w"
              sizes="(max-width: 900px) 100vw, 640px"
              alt="Lakshmi Home Care Services team cleaning a living room in branded uniforms"
              width={1536}
              height={1024}
              fetchPriority="high"
            />
            <figcaption>
              <span className="fc-dot" /> Our trained team at work
            </figcaption>
          </figure>
          </div>
        </section>

        {/* ───────── PRICE HIGHLIGHTS ───────── */}
        <section className="highlights">
          <div className="container">
            <div className="hl-grid">
              {[
                { icon: Sparkles, t: "2BHK Deep Cleaning", p: "₹4,000", href: "#packages" },
                { icon: Bath, t: "Washroom Cleaning", p: "₹450", href: "#prices" },
                { icon: Snowflake, t: "AC Jet Service", p: "₹650", href: "#prices" },
                { icon: PaintRoller, t: "Painting & Interiors", p: "Free quote", href: "#services" },
              ].map(({ icon: I, t, p, href }) => (
                <a key={t} href={href} className="hl">
                  <span className="hl-icon">
                    <I />
                  </span>
                  <span className="hl-text">
                    <small>{t}</small>
                    <strong>
                      {p.startsWith("₹") && <em>from </em>}
                      {p}
                    </strong>
                  </span>
                  <ArrowUpRight className="hl-arrow" size={18} />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── SERVICES ───────── */}
        <section id="services" className="section">
          <div className="container">
            <div className="section-head">
              <span className="kicker">Our services</span>
              <h2>
                Everything your home needs, <em>under one roof</em>
              </h2>
              <p>From a sparkling deep clean to a complete interior makeover, for homes, apartments, offices and shops across Vizag.</p>
            </div>

            <div className="svc-grid">
              {categories.map((c, i) => {
                const I = catIcons[c.icon];
                return (
                  <article key={c.id} className={i === 0 ? "svc svc-wide" : "svc"}>
                    <div className="svc-media">
                      <img src={c.image} alt={c.title} loading="lazy" />
                      <span className="svc-badge">{c.from ? `from ${c.from}` : "Free quote"}</span>
                    </div>
                    <div className="svc-body">
                      <div className="svc-title">
                        <span className="svc-icon">
                          <I size={20} />
                        </span>
                        <h3>{c.title}</h3>
                      </div>
                      <p>{c.blurb}</p>
                      <ul className="chips">
                        {c.items.map((it) => (
                          <li key={it}>
                            <a href={waLink(bookMessage(it))} target="_blank" rel="noopener">
                              {it}
                            </a>
                          </li>
                        ))}
                      </ul>
                      <a
                        className="svc-cta"
                        href={waLink(`Hi Lakshmi Home Care 👋\nI need ${c.from ? "to book" : "a quote for"} *${c.title}*.\nArea in Vizag: \nDetails: `)}
                        target="_blank"
                        rel="noopener"
                      >
                        <WhatsAppIcon size={18} /> {c.from ? "Book now" : "Get a free quote"} <ArrowRight size={16} />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ───────── SPECIALISED CLEANING ───────── */}
        <section className="section section-soft">
          <div className="container">
            <div className="section-head row-head">
              <div>
                <span className="kicker">Specialised cleaning</span>
                <h2>
                  Book just <em>what you need</em>
                </h2>
              </div>
              <p>Single-room and single-item cleaning, done with the same care as a full deep clean.</p>
            </div>
            <div className="spec-row">
              {specials.map((s) => (
                <a key={s.title} className="spec" href={waLink(bookMessage(s.title, s.from ? `from ${s.from}` : undefined))} target="_blank" rel="noopener">
                  <img src={s.image} alt={s.title} loading="lazy" />
                  <div className="spec-overlay">
                    {s.from && <span className="spec-price">from {s.from}</span>}
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <span className="spec-link">
                      <WhatsAppIcon size={16} /> Book on WhatsApp
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── PACKAGES ───────── */}
        <section id="packages" className="section">
          <div className="container">
            <div className="section-head">
              <span className="kicker">House deep cleaning</span>
              <h2>
                Fixed-price packages, <em>no surprises</em>
              </h2>
              <p>Everything listed is included. No GST, no taxes, no hidden charges.</p>
            </div>

            <div className="packages">
              {packages.map((p) => (
                <article key={p.id} className={p.popular ? "pkg popular" : "pkg"}>
                  {p.popular && <span className="badge">★ Most booked</span>}
                  <header>
                    <span className="pkg-tag">{p.subtitle}</span>
                    <h3>{p.title}</h3>
                  </header>
                  <div className="pkg-price">
                    {rupee(p.price)}
                    <span>/ house</span>
                  </div>
                  <ul>
                    {p.includes.slice(0, SHOW).map((i) => (
                      <li key={i}>
                        <Check size={16} /> {i}
                      </li>
                    ))}
                  </ul>
                  {p.includes.length > SHOW && (
                    <details className="pkg-more">
                      <summary>+ {p.includes.length - SHOW} more included</summary>
                      <ul>
                        {p.includes.slice(SHOW).map((i) => (
                          <li key={i}>
                            <Check size={16} /> {i}
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                  <a className={p.popular ? "btn btn-wa btn-block" : "btn btn-dark btn-block"} href={waLink(bookMessage(p.title, rupee(p.price)))} target="_blank" rel="noopener">
                    <WhatsAppIcon size={18} /> Book this package
                  </a>
                </article>
              ))}
            </div>
            <p className="note">
              Villa, bigger home or office?{" "}
              <a href={waLink(bookMessage("Custom deep cleaning quote"))} target="_blank" rel="noopener">
                Get a custom quote <ArrowRight size={14} />
              </a>
            </p>
          </div>
        </section>

        {/* ───────── PRICE LIST ───────── */}
        <section id="prices" className="section section-dark">
          <div className="container">
            <div className="section-head light">
              <span className="kicker">Price list</span>
              <h2>
                Washroom & AC, <em>clearly priced</em>
              </h2>
              <p>What you see is what you pay. Tap the WhatsApp icon to book any service.</p>
            </div>

            <div className="price-grid">
              <div className="price-panel">
                <div className="panel-media">
                  <img src="/images/washroom.webp" alt="Clean washroom" loading="lazy" />
                </div>
                <div className="panel-body">
                  <div className="panel-title">
                    <Bath /> <h3>Washroom Cleaning</h3>
                  </div>
                  <p className="panel-sub">Removes germs & bacteria · Fresh fragrance · Eco-friendly</p>
                  <PriceList items={washroomPrices} />
                </div>
              </div>

              <div className="price-panel">
                <div className="panel-media">
                  <img src="/images/ac-service.webp" alt="AC technician at work" loading="lazy" />
                </div>
                <div className="panel-body">
                  <div className="panel-title">
                    <Snowflake /> <h3>AC Services</h3>
                  </div>
                  <p className="panel-sub">Stay cool, stay comfortable · Expert technicians</p>
                  <PriceList items={acPrices} />
                  <p className="fine">Repairs & board complaints: price after inspection.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── WHY US ───────── */}
        <section id="why-us" className="section">
          <div className="container why-grid">
            <div className="why-media">
              <img src="/images/living-room.webp" alt="A clean, bright living room" loading="lazy" />
              <div className="why-float">
                <strong>100%</strong>
                <span>Customer satisfaction is our priority</span>
              </div>
            </div>
            <div>
              <div className="section-head left">
                <span className="kicker">Why choose us</span>
                <h2>
                  Clean homes, <em>happy families</em>
                </h2>
                <p>We bring the right people, professional equipment and safe products, and we show up on time.</p>
              </div>
              <div className="why-cards">
                {whyUs.map((w, i) => {
                  const I = whyIcons[i];
                  return (
                    <div key={w.title} className="why">
                      <span className="why-icon">
                        <I size={20} />
                      </span>
                      <div>
                        <h3>{w.title}</h3>
                        <p>{w.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ───────── HOW IT WORKS ───────── */}
        <section className="section section-soft">
          <div className="container">
            <div className="section-head">
              <span className="kicker">Simple booking</span>
              <h2>
                Booked in <em>3 easy steps</em>
              </h2>
            </div>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className="step-num">0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── BOOKING ───────── */}
        <section id="book" className="section book">
          <div className="container book-grid">
            <div className="book-info">
              <span className="kicker">Book your slot</span>
              <h2>
                Book on WhatsApp <em>in 30 seconds</em>
              </h2>
              <p>Fill in the form and WhatsApp opens with everything ready to send. We reply with a confirmed slot.</p>
              <ul className="contact-list">
                <li>
                  <span className="ci ci-wa">
                    <WhatsAppIcon size={20} />
                  </span>
                  <div>
                    <small>WhatsApp</small>
                    <a href={waLink("Hi Lakshmi Home Care 👋")} target="_blank" rel="noopener">
                      +91 {business.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li>
                  <span className="ci">
                    <Phone size={20} />
                  </span>
                  <div>
                    <small>Call us</small>
                    <a href={`tel:+91${business.phone}`}>+91 {business.phoneDisplay}</a>
                  </div>
                </li>
                <li>
                  <span className="ci">
                    <MapPin size={20} />
                  </span>
                  <div>
                    <small>Service area</small>
                    <span>All locations in Vizag</span>
                  </div>
                </li>
                <li>
                  <span className="ci">
                    <Clock size={20} />
                  </span>
                  <div>
                    <small>Hours</small>
                    <span>{business.hours}</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="book-card">
              <h3 className="book-card-title">Request a booking</h3>
              <BookingForm />
            </div>
          </div>
        </section>

        {/* ───────── GALLERY ───────── */}
        <section id="gallery" className="section section-soft">
          <div className="container">
            <div className="section-head row-head">
              <div>
                <span className="kicker">Latest offers</span>
                <h2>
                  From our <em>Instagram</em>
                </h2>
              </div>
              <a className="btn btn-outline" href={business.instagram} target="_blank" rel="noopener">
                <Instagram size={18} /> {business.instagramHandle}
              </a>
            </div>
            <Gallery />
          </div>
        </section>

        {/* ───────── FAQ ───────── */}
        <section className="section">
          <div className="container narrow">
            <div className="section-head">
              <span className="kicker">FAQ</span>
              <h2>
                Questions? <em>We&apos;ve got answers</em>
              </h2>
            </div>
            <Faq />
          </div>
        </section>

        {/* ───────── CTA BANNER ───────── */}
        <section className="cta-banner">
          <img src="/images/interiors.webp" alt="" loading="lazy" />
          <div className="cta-shade" aria-hidden="true" />
          <div className="container cta-inner">
            <h2>
              Ready for a <em>spotless home?</em>
            </h2>
            <p>Message us now and get your slot confirmed today.</p>
            <div className="hero-ctas center">
              <a className="btn btn-wa btn-lg" href={waLink("Hi Lakshmi Home Care 👋 I'd like to book a service.")} target="_blank" rel="noopener">
                <WhatsAppIcon size={22} /> Chat on WhatsApp
              </a>
              <a className="btn btn-glass btn-lg" href={`tel:+91${business.phone}`}>
                <Phone size={19} /> Call now
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ───────── FOOTER ───────── */}
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <div className="brand light">
              <img src="/logo.png" alt="" width={48} height={48} />
              <span>
                <strong>LAKSHMI</strong>
                <small>Home Care Services</small>
              </span>
            </div>
            <p className="footer-tag">{business.tagline}. Professional cleaning, AC, painting, ceiling & interior services across Visakhapatnam.</p>
            <div className="socials">
              <a href={business.instagram} target="_blank" rel="noopener" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href={waLink("Hi Lakshmi Home Care 👋")} target="_blank" rel="noopener" aria-label="WhatsApp">
                <WhatsAppIcon size={20} />
              </a>
              <a href={`tel:+91${business.phone}`} aria-label="Call">
                <Phone size={20} />
              </a>
            </div>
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
                    {p.title} · {rupee(p.price)}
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
              <li>Visakhapatnam, Andhra Pradesh</li>
              <li>All locations in Vizag</li>
            </ul>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </span>
          <span>Photos: Pexels</span>
        </div>
      </footer>

      {/* Floating WhatsApp (desktop) + sticky action bar (mobile) */}
      <a className="wa-float" href={waLink("Hi Lakshmi Home Care 👋 I'd like to book a service.")} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <WhatsAppIcon size={30} />
        <span className="wa-float-label">Chat with us</span>
      </a>
      <div className="mobile-bar">
        <a href={`tel:+91${business.phone}`} className="mb-call">
          <Phone size={20} /> Call
        </a>
        <a href={waLink("Hi Lakshmi Home Care 👋 I'd like to book a service.")} target="_blank" rel="noopener" className="mb-wa">
          <WhatsAppIcon size={20} /> Book on WhatsApp
        </a>
      </div>
    </>
  );
}

function PriceList({ items }: { items: { name: string; note?: string; price: string }[] }) {
  return (
    <ul className="price-list">
      {items.map((p) => (
        <li key={p.name}>
          <div>
            <strong>{p.name}</strong>
            {p.note && <small>{p.note}</small>}
          </div>
          <span className="amt">{p.price}</span>
          <a className="mini-wa" href={waLink(bookMessage(p.name, p.price))} target="_blank" rel="noopener" aria-label={`Book ${p.name} on WhatsApp`}>
            <WhatsAppIcon size={18} />
          </a>
        </li>
      ))}
    </ul>
  );
}
