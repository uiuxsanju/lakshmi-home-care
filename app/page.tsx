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
  Star,
  BadgeIndianRupee,
  Users,
  Wrench,
  ThumbsUp,
  Instagram,
  Bath,
  ArrowRight,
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

export default function Home() {
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>
            <MapPin size={14} /> Serving all locations in Vizag
          </span>
          <span className="hide-sm">
            <BadgeIndianRupee size={14} /> No GST · No taxes · No hidden charges
          </span>
          <a href={`tel:+91${business.phone}`}>
            <Phone size={14} /> {business.phoneDisplay}
          </a>
        </div>
      </div>

      <Header />

      <main id="top">
        {/* ───────── HERO ───────── */}
        <section className="hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">
                <Sparkles size={16} /> Professional cleaning services in Vizag
              </span>
              <h1>
                Clean Spaces,
                <br />
                <span className="grad">Better Living.</span>
              </h1>
              <p className="lead">
                Home deep cleaning, washroom & kitchen cleaning, AC service, painting, ceilings and interiors.
                Trained staff, eco-friendly products and honest prices. Book in one WhatsApp message.
              </p>
              <div className="hero-ctas">
                <a className="btn btn-wa btn-lg" href={waLink(bookMessage("Home Deep Cleaning"))} target="_blank" rel="noopener">
                  <WhatsAppIcon size={22} /> Book on WhatsApp
                </a>
                <a className="btn btn-outline btn-lg" href={`tel:+91${business.phone}`}>
                  <Phone size={20} /> Call {business.phoneDisplay}
                </a>
              </div>
              <ul className="trust">
                <li>
                  <ShieldCheck /> Trusted & reliable
                </li>
                <li>
                  <Leaf /> Eco-friendly products
                </li>
                <li>
                  <Clock /> On-time service
                </li>
                <li>
                  <Star /> 100% satisfaction
                </li>
              </ul>
            </div>

            <div className="hero-visual">
              <div className="price-card float-a">
                <small>2BHK deep cleaning</small>
                <strong>from ₹4,000</strong>
              </div>
              <img src="/posters/home-cleaning.jpg" alt="Lakshmi Home Cleaning Services poster" className="hero-img" />
              <div className="price-card float-b">
                <Snowflake size={18} />
                <span>
                  <small>AC service</small>
                  <strong>from ₹650</strong>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── QUICK STRIP ───────── */}
        <section className="strip">
          <div className="container strip-inner">
            {[
              { icon: Sparkles, t: "Deep Cleaning" },
              { icon: Bath, t: "Washrooms" },
              { icon: Snowflake, t: "AC Service" },
              { icon: PaintRoller, t: "Painting" },
              { icon: LayoutGrid, t: "Ceilings" },
              { icon: Sofa, t: "Interiors" },
            ].map(({ icon: I, t }) => (
              <a key={t} href="#services" className="strip-item">
                <I /> {t}
              </a>
            ))}
          </div>
        </section>

        {/* ───────── PACKAGES ───────── */}
        <section id="packages" className="section">
          <div className="container">
            <div className="section-head">
              <span className="kicker">House deep cleaning</span>
              <h2>Fixed-price packages for your home</h2>
              <p>Complete deep cleaning service. Prices include everything listed, with no GST and no taxes.</p>
            </div>

            <div className="packages">
              {packages.map((p) => (
                <article key={p.id} className={p.popular ? "pkg popular" : "pkg"}>
                  {p.popular && <span className="badge">Most booked</span>}
                  <header>
                    <h3>{p.title}</h3>
                    <p>{p.subtitle}</p>
                  </header>
                  <div className="pkg-price">
                    {rupee(p.price)}
                    <span>/ house</span>
                  </div>
                  <ul>
                    {p.includes.map((i) => (
                      <li key={i}>
                        <Check size={16} /> {i}
                      </li>
                    ))}
                  </ul>
                  <a className="btn btn-wa btn-block" href={waLink(bookMessage(p.title, rupee(p.price)))} target="_blank" rel="noopener">
                    <WhatsAppIcon size={18} /> Book this package
                  </a>
                </article>
              ))}
            </div>
            <p className="note">
              Bigger home, villa or office? <a href={waLink(bookMessage("Custom deep cleaning quote"))} target="_blank" rel="noopener">Ask for a custom quote on WhatsApp <ArrowRight size={14} /></a>
            </p>
          </div>
        </section>

        {/* ───────── PRICE LIST ───────── */}
        <section id="prices" className="section section-tint">
          <div className="container">
            <div className="section-head">
              <span className="kicker">Price list</span>
              <h2>Washroom & AC services</h2>
              <p>Transparent prices. What you see is what you pay.</p>
            </div>

            <div className="price-grid">
              <div className="price-panel">
                <div className="panel-title">
                  <Bath /> <h3>Washroom Cleaning</h3>
                </div>
                <p className="panel-sub">Removes germs & bacteria · Deep cleaning · Fresh fragrance · Safe & eco-friendly</p>
                <ul className="price-list">
                  {washroomPrices.map((p) => (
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
              </div>

              <div className="price-panel">
                <div className="panel-title">
                  <Snowflake /> <h3>AC Services</h3>
                </div>
                <p className="panel-sub">Stay cool, stay comfortable · Expert technicians</p>
                <ul className="price-list">
                  {acPrices.map((p) => (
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
                <p className="fine">Repairs & board complaints: price after inspection.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── ALL SERVICES ───────── */}
        <section id="services" className="section">
          <div className="container">
            <div className="section-head">
              <span className="kicker">Everything under one roof</span>
              <h2>Our services</h2>
              <p>For homes, apartments, offices and commercial spaces across Vizag.</p>
            </div>

            <div className="cats">
              {categories.map((c) => {
                const I = catIcons[c.icon];
                return (
                  <article key={c.id} className={`cat cat-${c.id}`}>
                    <div className="cat-icon">
                      <I />
                    </div>
                    <h3>{c.title}</h3>
                    <p>{c.blurb}</p>
                    <ul className="chips">
                      {c.items.map((i) => (
                        <li key={i}>
                          <a href={waLink(bookMessage(i))} target="_blank" rel="noopener">
                            {i}
                          </a>
                        </li>
                      ))}
                    </ul>
                    <a className="cat-cta" href={waLink(`Hi Lakshmi Home Care 👋\nI need a quote for *${c.title}*.\nArea in Vizag: \nDetails: `)} target="_blank" rel="noopener">
                      <WhatsAppIcon size={18} /> Get a quote <ArrowRight size={16} />
                    </a>
                  </article>
                );
              })}

              <article className="cat cat-cta-card">
                <h3>Not sure what you need?</h3>
                <p>Send us a photo of the space on WhatsApp and we&apos;ll suggest the right service and price.</p>
                <a className="btn btn-white" href={waLink("Hi Lakshmi Home Care 👋 I'm sending photos of my space. Please suggest a service and price.")} target="_blank" rel="noopener">
                  <WhatsAppIcon size={18} /> Chat with us
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* ───────── HOW IT WORKS ───────── */}
        <section className="section section-dark">
          <div className="container">
            <div className="section-head light">
              <span className="kicker">Simple booking</span>
              <h2>Booked in 3 easy steps</h2>
            </div>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className="step-num">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── WHY US ───────── */}
        <section id="why-us" className="section">
          <div className="container why-grid">
            <div className="section-head left">
              <span className="kicker">Why choose us</span>
              <h2>Clean homes, happy families</h2>
              <p>
                Your clean home is our priority. We bring the right people, the right equipment and safe products, and we
                show up on time.
              </p>
              <a className="btn btn-primary" href="#book">
                Book a service <ArrowRight size={18} />
              </a>
            </div>
            <div className="why-cards">
              {whyUs.map((w, i) => {
                const I = whyIcons[i];
                return (
                  <div key={w.title} className="why">
                    <I />
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ───────── GALLERY ───────── */}
        <section id="gallery" className="section section-tint">
          <div className="container">
            <div className="section-head">
              <span className="kicker">From our Instagram</span>
              <h2>Offers & services</h2>
              <p>
                Follow{" "}
                <a href={business.instagram} target="_blank" rel="noopener">
                  {business.instagramHandle}
                </a>{" "}
                for latest offers.
              </p>
            </div>
            <Gallery />
          </div>
        </section>

        {/* ───────── BOOKING ───────── */}
        <section id="book" className="section book">
          <div className="container book-grid">
            <div className="book-info">
              <span className="kicker">Book your slot</span>
              <h2>Book on WhatsApp in 30 seconds</h2>
              <p>Fill in the form and WhatsApp opens with everything ready to send. We reply with a confirmed slot.</p>
              <ul className="contact-list">
                <li>
                  <WhatsAppIcon size={22} />
                  <div>
                    <small>WhatsApp</small>
                    <a href={waLink("Hi Lakshmi Home Care 👋")} target="_blank" rel="noopener">
                      +91 {business.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li>
                  <Phone />
                  <div>
                    <small>Call us</small>
                    <a href={`tel:+91${business.phone}`}>+91 {business.phoneDisplay}</a>
                  </div>
                </li>
                <li>
                  <MapPin />
                  <div>
                    <small>Service area</small>
                    <span>All locations in Vizag</span>
                  </div>
                </li>
                <li>
                  <Clock />
                  <div>
                    <small>Hours</small>
                    <span>{business.hours}</span>
                  </div>
                </li>
              </ul>
            </div>
            <div className="book-card">
              <BookingForm />
            </div>
          </div>
        </section>

        {/* ───────── FAQ ───────── */}
        <section className="section">
          <div className="container narrow">
            <div className="section-head">
              <span className="kicker">FAQ</span>
              <h2>Questions? We&apos;ve got answers</h2>
            </div>
            <Faq />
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
            <h4>Popular</h4>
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
          <span>© {new Date().getFullYear()} {business.name}. All rights reserved.</span>
          <span>No GST · No taxes · No hidden charges</span>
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
          <WhatsAppIcon size={20} /> WhatsApp
        </a>
      </div>
    </>
  );
}
