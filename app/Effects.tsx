"use client";

import { useEffect, useRef } from "react";

export default function Effects() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: Array<() => void> = [];

    /* scroll reveal */
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reduce || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("in"));
    } else {
      revealEls.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add("in");
      });
      root.classList.add("fx");
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("in");
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0, rootMargin: "0px 0px -8% 0px" }
      );
      revealEls.filter((el) => !el.classList.contains("in")).forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    /* counters */
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    const format = (n: number) => Math.round(n).toLocaleString("en-IN");
    const runCounter = (el: HTMLElement) => {
      const target = Number(el.dataset.count || 0);
      const suffix = el.dataset.suffix || "";
      if (reduce) {
        el.textContent = format(target) + suffix;
        return;
      }
      const t0 = performance.now();
      const dur = 1600;
      const tick = (now: number) => {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = format(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if (!reduce && "IntersectionObserver" in window) {
      const cio = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              runCounter(en.target as HTMLElement);
              cio.unobserve(en.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      counters.forEach((el) => {
        el.textContent = "0" + (el.dataset.suffix || "");
        cio.observe(el);
      });
      cleanups.push(() => cio.disconnect());
    }

    /* scroll progress, compact navbar, parallax */
    const header = document.getElementById("site-header");
    const parallax = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = root.scrollHeight - window.innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
        if (header) header.dataset.compact = y > 60 ? "true" : "false";
        if (!reduce && y < window.innerHeight * 1.3) {
          parallax.forEach((el) => {
            const speed = Number(el.dataset.parallax || 0.2);
            el.style.transform = `translate3d(0, ${(y * speed).toFixed(1)}px, 0)`;
          });
        }
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    });

    /* drag to scroll */
    document.querySelectorAll<HTMLElement>("[data-drag]").forEach((el) => {
      let down = false;
      let startX = 0;
      let startLeft = 0;
      const onDown = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        down = true;
        startX = e.clientX;
        startLeft = el.scrollLeft;
        el.classList.add("grabbing");
      };
      const onMove = (e: PointerEvent) => {
        if (!down) return;
        el.scrollLeft = startLeft - (e.clientX - startX);
      };
      const onUp = () => {
        down = false;
        el.classList.remove("grabbing");
      };
      el.addEventListener("pointerdown", onDown);
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      cleanups.push(() => {
        el.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      });
    });

    /* magnetic buttons */
    if (finePointer && !reduce) {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          el.style.transform = `translate(${(dx * 0.22).toFixed(1)}px, ${(dy * 0.3).toFixed(1)}px)`;
        };
        const onLeave = () => {
          el.style.transform = "";
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        });
      });
    }

    /* video sirf screen par ho tab chale (low RAM laptop ke liye) */
    const vids = Array.from(document.querySelectorAll<HTMLVideoElement>("video[data-autopause]"));
    if (vids.length && "IntersectionObserver" in window) {
      const vio = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          const v = en.target as HTMLVideoElement;
          if (en.isIntersecting) v.play().catch(() => {});
          else v.pause();
        });
      });
      vids.forEach((v) => vio.observe(v));
      cleanups.push(() => vio.disconnect());
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <div
      ref={bar}
      aria-hidden="true"
      className="progress-bar pointer-events-none fixed left-0 top-0 z-[90] h-[3px] w-full origin-left bg-gradient-to-r from-orange-500 to-amber-400"
      style={{ transform: "scaleX(0)" }}
    />
  );
}