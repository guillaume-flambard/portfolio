"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

/**
 * The homepage signature: technical marks, like the dimensions on a plan, measured live on this page by the
 * visitor's browser (grid width, heading contrast, button height, LCP of this visit). Nothing here is a
 * stored figure, and nothing is measured on the client screenshots.
 * Hidden below 900px and when the visitor switches it off; without JavaScript it renders nothing.
 */
type Mark = { key: "width" | "contrast" | "target" | "lcp"; text: string; top: number; left: number; width?: number };

function rgb(colour: string): [number, number, number] | null {
  const m = colour.match(/rgba?\(([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/);
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
}

function luminance([r, g, b]: [number, number, number]) {
  const f = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

export default function HeroMeasures() {
  const t = useTranslations("home.measures");
  const locale = useLocale();
  const root = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(true);
  const [lcp, setLcp] = useState<number | null>(null);
  const [marks, setMarks] = useState<Mark[]>([]);

  useEffect(() => {
    if (typeof PerformanceObserver === "undefined") return;
    try {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) setLcp(last.startTime);
      });
      observer.observe({ type: "largest-contentful-paint", buffered: true });
      return () => observer.disconnect();
    } catch {
      return undefined;
    }
  }, []);

  useEffect(() => {
    const host = root.current?.closest(".hero-grid");
    if (!host) return;
    const number = (value: number, digits: number) =>
      value.toLocaleString(locale === "fr" ? "fr-FR" : "en-GB", { maximumFractionDigits: digits, minimumFractionDigits: digits });

    const measure = () => {
      const box = host.getBoundingClientRect();
      const next: Mark[] = [];
      next.push({ key: "width", text: t("width", { value: number(Math.round(box.width), 0) }), top: -30, left: 0, width: box.width });

      const heading = host.querySelector<HTMLElement>("h1");
      const ground = rgb(getComputedStyle(document.body).backgroundColor);
      const ink = heading ? rgb(getComputedStyle(heading).color) : null;
      if (heading && ground && ink) {
        const [hi, lo] = [luminance(ink), luminance(ground)].sort((a, b) => b - a);
        const ratio = (hi + 0.05) / (lo + 0.05);
        const level = ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : "< AA";
        const r = heading.getBoundingClientRect();
        next.push({ key: "contrast", text: t("contrast", { value: number(ratio, 1), level }), top: r.bottom - box.top + 7, left: r.left - box.left });
      }

      const button = host.querySelector<HTMLElement>("[data-measure='target']");
      if (button) {
        const r = button.getBoundingClientRect();
        next.push({ key: "target", text: t("target", { value: Math.round(r.height) }), top: r.top - box.top - 31, left: r.left - box.left });
      }

      const stage = host.querySelector<HTMLElement>(".stage");
      if (stage && lcp !== null) {
        const r = stage.getBoundingClientRect();
        next.push({ key: "lcp", text: t("lcp", { value: number(lcp / 1000, 2) }), top: r.bottom - box.top - 26, left: r.left - box.left });
      }
      setMarks(next);
    };

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(host);
    return () => resize.disconnect();
  }, [lcp, locale, t]);

  return (
    <div ref={root} className="measures" data-on={on ? "true" : "false"}>
      <div className="measures-layer" aria-hidden="true">
        {marks.map((mark) =>
          mark.key === "width" ? (
            <span key={mark.key} className="measure-mark measure-dim" style={{ top: mark.top, left: mark.left, width: mark.width }}>
              {mark.text}
            </span>
          ) : (
            <span key={mark.key} className={`measure-mark measure-tag measure-${mark.key}`} style={{ top: mark.top, left: mark.left }}>
              {mark.text}
            </span>
          ),
        )}
      </div>
      <button type="button" className="measures-toggle" aria-pressed={on} onClick={() => setOn((value) => !value)} title={t("note")}>
        <span className="measures-switch" aria-hidden="true" />
        {t("toggle")}
      </button>
    </div>
  );
}
