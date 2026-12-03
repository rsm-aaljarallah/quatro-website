/*
 * Hero: the name, measured.
 * The name is set as a wordmark on the proof's dot grid. Once the display face has loaded,
 * its real metrics (ascender, cap height, x-height, baseline, descender) are read from the
 * font with canvas measureText and drawn as orange guides with readouts in units of 1000.
 * The guides are decoration (aria-hidden); the page reads the same without them.
 */

import { useEffect, useRef, useState } from "react";

type Guide = { key: string; label: string; y: number; units: number };
type Metrics = { guides: Guide[]; size: number; width: number; height: number };

const DISPLAY_FACE = '"Hedvig Letters Serif"';

function useFontGuides(nameRef: React.RefObject<HTMLHeadingElement | null>, baseRef: React.RefObject<HTMLSpanElement | null>, boxRef: React.RefObject<HTMLDivElement | null>) {
  const [metrics, setMetrics] = useState<Metrics | null>(null);

  useEffect(() => {
    let cancelled = false;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    const measure = () => {
      const name = nameRef.current;
      const base = baseRef.current;
      const box = boxRef.current;
      if (!name || !base || !box || !ctx) return;
      if (window.matchMedia("(max-width: 60rem)").matches) {
        setMetrics(null);
        return;
      }
      const size = parseFloat(getComputedStyle(name).fontSize);
      ctx.font = `400 ${size}px ${DISPLAY_FACE}`;
      const cap = ctx.measureText("H");
      const ex = ctx.measureText("x");
      const word = ctx.measureText(name.textContent || "");
      const boxTop = box.getBoundingClientRect().top;
      const baseline = base.getBoundingClientRect().bottom - boxTop;
      const ascent = word.fontBoundingBoxAscent ?? size * 0.8;
      const descent = word.fontBoundingBoxDescent ?? size * 0.25;
      const units = (px: number) => Math.round((px / size) * 1000);
      if (cancelled) return;
      setMetrics({
        size: Math.round(size),
        width: Math.round(word.width),
        height: Math.round(box.getBoundingClientRect().height),
        guides: [
          { key: "asc", label: "Ascender", y: baseline - ascent, units: units(ascent) },
          { key: "cap", label: "Cap height", y: baseline - cap.actualBoundingBoxAscent, units: units(cap.actualBoundingBoxAscent) },
          { key: "x", label: "x-height", y: baseline - ex.actualBoundingBoxAscent, units: units(ex.actualBoundingBoxAscent) },
          { key: "base", label: "Baseline", y: baseline, units: 0 },
          { key: "desc", label: "Descender", y: baseline + descent, units: -units(descent) },
        ],
      });
    };

    const ready = (document as any).fonts?.load
      ? (document as any).fonts.load(`400 64px ${DISPLAY_FACE}`).then(() => (document as any).fonts.ready)
      : Promise.resolve();
    ready.then(measure).catch(() => undefined);

    let frame = 0;
    const onResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, [nameRef, baseRef, boxRef]);

  return metrics;
}

export default function HeroSection() {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const baseRef = useRef<HTMLSpanElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const metrics = useFontGuides(nameRef, baseRef, boxRef);

  const scrollTo = (e: React.MouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="hero proof" aria-labelledby="hero-name">
      <div className="container hero__inner">
        <div className="hero__mark" ref={boxRef}>
          {metrics && (
            <div className="guides" aria-hidden="true">
              <div className="guide-caption">
                <span>Hedvig Letters Serif, in units of 1000</span>
                <span className="num">
                  Set at {metrics.size}px, {metrics.width}px wide
                </span>
              </div>
              {metrics.guides.map((g, i) => (
                <div key={g.key} className="guide" style={{ top: `${g.y}px`, animationDelay: `${i * 70}ms` }}>
                  <span className="guide__readout">
                    {g.label} {g.units}
                  </span>
                </div>
              ))}
            </div>
          )}
          <h1 id="hero-name" ref={nameRef} className="hero__name">
            Abdullah Aljarallah
            <span ref={baseRef} className="hero__baseline" aria-hidden="true" />
          </h1>
        </div>

        <div className="hero__foot">
          <p className="hero__statement">
            I uncover value with data.
          </p>
          <div className="hero__side">
            <p className="hero__line">
              Marketing science, measurement and applied AI. MSBA candidate at UC San Diego.
            </p>
            <div className="actions">
              <a href="#projects" onClick={(e) => scrollTo(e, "projects")} className="btn btn--primary crop">
                See my work
              </a>
              <a href="/Abdullah_Aljarallah_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn crop">
                Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
