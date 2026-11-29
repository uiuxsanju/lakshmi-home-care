"use client";

import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { posters } from "@/lib/data";

export default function Gallery() {
  const [idx, setIdx] = useState<number | null>(null);

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") setIdx((i) => (i === null ? i : (i + 1) % posters.length));
      if (e.key === "ArrowLeft") setIdx((i) => (i === null ? i : (i - 1 + posters.length) % posters.length));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [idx]);

  return (
    <>
      <div className="gallery">
        {posters.map((p, i) => (
          <button key={p.src} className="gallery-item" onClick={() => setIdx(i)} aria-label={`Open ${p.alt}`}>
            <img src={p.src} alt={p.alt} loading="lazy" />
          </button>
        ))}
      </div>

      {idx !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setIdx(null)}>
          <button className="lb-btn lb-close" aria-label="Close" onClick={() => setIdx(null)}>
            <X />
          </button>
          <button
            className="lb-btn lb-prev"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setIdx((idx - 1 + posters.length) % posters.length);
            }}
          >
            <ChevronLeft />
          </button>
          <img src={posters[idx].src} alt={posters[idx].alt} onClick={(e) => e.stopPropagation()} />
          <button
            className="lb-btn lb-next"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setIdx((idx + 1) % posters.length);
            }}
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </>
  );
}
