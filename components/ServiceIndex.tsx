"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { categories, waLink, bookMessage } from "@/lib/data";
import WhatsAppIcon from "./WhatsAppIcon";

export default function ServiceIndex() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  // While scrolling, the row crossing the middle of the screen drives the photo.
  useEffect(() => {
    const rows = Array.from(listRef.current?.querySelectorAll<HTMLElement>(".svc-row") ?? []);
    if (!rows.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <div className="svc-index">
      <ol className="svc-list" ref={listRef}>
        {categories.map((c, i) => (
          <li
            key={c.id}
            className={i === active ? "svc-row is-active" : "svc-row"}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            data-index={i}
          >
            <span className="svc-no">{String(i + 1).padStart(2, "0")}</span>
            <div className="svc-main">
              <div className="svc-head">
                <h3>{c.title}</h3>
                <span className="svc-price">{c.from ? <>from <b>{c.from}</b></> : "Quote on visit"}</span>
              </div>
              <img className="svc-thumb" src={c.image} alt={c.title} loading="lazy" />
              <p>{c.blurb}</p>
              <ul className="svc-items">
                {c.items.map((it) => (
                  <li key={it}>
                    <a href={waLink(bookMessage(it))} target="_blank" rel="noopener">
                      {it}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                className="btn btn-primary svc-cta"
                href={waLink(`Hi Lakshmi Home Care 👋\nI need ${c.from ? "to book" : "a quote for"} *${c.title}*.\nArea in Vizag: \nDetails: `)}
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon size={18} /> {c.from ? "Book on WhatsApp" : "Ask for a quote"} <ArrowUpRight size={16} />
              </a>
            </div>
          </li>
        ))}
      </ol>

      <div className="svc-stage" aria-hidden="true">
        {categories.map((c, i) => (
          <img key={c.id} src={c.image} alt="" className={i === active ? "is-active" : ""} loading="lazy" />
        ))}
      </div>
    </div>
  );
}
