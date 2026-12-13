"use client";

import { useEffect, useRef } from "react";

// Sekcija se pojavi isečena na delove koji se sklope u celinu
type Cut = "uspravno" | "vodoravno";

const PIECES = 6;
const DURATION = 1200;
const STAGGER = 70;

export function Reveal({ cut, children }: { cut: Cut; children: React.ReactNode }) {
  const content = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = content.current;
    const box = stage.current;
    if (!el || !box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Ono što je već na ekranu ne diramo
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;

    let timer = 0;
    const finish = () => {
      el.style.opacity = "";
      box.replaceChildren();
    };

    // Delovi su kopije sekcije, svaki prikazuje samo svoj isečak
    const assemble = () => {
      const width = el.offsetWidth;
      const height = Math.min(el.offsetHeight, window.innerHeight);
      const vertical = cut === "uspravno";
      const size = (vertical ? width : height) / PIECES;
      box.style.height = `${height}px`;

      for (let i = 0; i < PIECES; i++) {
        const piece = document.createElement("div");
        piece.style.cssText = vertical
          ? `position:absolute;overflow:hidden;top:0;height:${height}px;left:${i * size}px;width:${size + 1}px`
          : `position:absolute;overflow:hidden;left:0;width:${width}px;top:${i * size}px;height:${size + 1}px`;

        const inner = document.createElement("div");
        inner.style.cssText = `position:absolute;width:${width}px;left:${vertical ? -i * size : 0}px;top:${vertical ? 0 : -i * size}px`;

        const copy = el.cloneNode(true) as HTMLElement;
        copy.style.opacity = "1";
        copy.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
        copy.querySelectorAll("iframe").forEach((n) => n.replaceWith(Object.assign(document.createElement("div"), { className: n.className })));
        copy.querySelectorAll("img").forEach((n) => n.removeAttribute("loading"));

        inner.append(copy);
        piece.append(inner);
        box.append(piece);

        const offset = (i % 2 === 0 ? -1 : 1) * (vertical ? 140 : 220);
        piece.animate(
          [
            { transform: vertical ? `translateY(${offset}px)` : `translateX(${offset}px)`, opacity: 0 },
            { transform: "none", opacity: 1 },
          ],
          { duration: DURATION, delay: i * STAGGER, easing: "cubic-bezier(0.65, 0, 0.2, 1)", fill: "both" },
        );
      }
      timer = window.setTimeout(finish, DURATION + PIECES * STAGGER);
    };

    el.style.opacity = "0";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        // Skok preko menija duboko u sekciju: prikaži odmah
        if (el.getBoundingClientRect().top < -window.innerHeight / 2) finish();
        else assemble();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      finish();
    };
  }, [cut]);

  return (
    <div className="relative overflow-x-clip">
      <div ref={content}>{children}</div>
      <div ref={stage} className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden" aria-hidden="true" />
    </div>
  );
}
