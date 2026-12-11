"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/*
  Lightweight ReflectiveCard (CSS + video, no WebGL, no extra packages).
  Same props as the original, so <ReflectiveCard ... /> in page.tsx works as it is.
*/

export interface ReflectiveCardProps {
  name?: string;
  role?: string;
  badge?: string;
  status?: string;
  statusColor?: string;
  idLabel?: string;
  idValue?: string;
  children?: ReactNode;
  theme?: "dark" | "light";
  videoSrc?: string;
  webcam?: boolean;
  onWebcamError?: (error: Error) => void;
  tint?: string;
  metalness?: number;
  roughness?: number;
  blurStrength?: number;
  grayscale?: number;
  warp?: number;
  warpScale?: number;
  shine?: number;
  bevel?: number;
  glare?: number;
  enableTilt?: boolean;
  tiltStrength?: number;
  intro?: boolean;
  width?: number | string;
  height?: number | string;
  radius?: number;
  className?: string;
  style?: CSSProperties;
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const px = (v: number | string) => (typeof v === "number" ? `${v}px` : v);

export default function ReflectiveCard({
  name,
  role,
  badge,
  status,
  statusColor = "#f97316",
  idLabel,
  idValue,
  children,
  theme = "dark",
  videoSrc,
  webcam = false,
  onWebcamError,
  tint = "#ffffff",
  metalness = 1,
  roughness = 0.3,
  blurStrength = 6,
  grayscale = 0,
  warp = 0.6,
  warpScale = 1,
  shine = 1,
  bevel = 3,
  glare = 0.5,
  enableTilt = true,
  tiltStrength = 12,
  intro = true,
  width = "100%",
  height = "100%",
  radius = 24,
  className = "",
  style,
}: ReflectiveCardProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  /* ---- webcam (optional, off by default) ---- */
  useEffect(() => {
    if (!webcam) return;
    const v = videoRef.current;
    let stream: MediaStream | null = null;
    let dead = false;
    navigator.mediaDevices
      ?.getUserMedia({ video: { facingMode: "user" }, audio: false })
      .then((s) => {
        if (dead) return s.getTracks().forEach((t) => t.stop());
        stream = s;
        if (v) {
          v.srcObject = s;
          v.play().catch(() => {});
        }
      })
      .catch((e) => onWebcamError?.(e instanceof Error ? e : new Error(String(e))));
    return () => {
      dead = true;
      stream?.getTracks().forEach((t) => t.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [webcam]);

  /* ---- tilt + glare follow the pointer (CSS variables only, no re-render) ---- */
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!enableTilt || reduce || !fine) return;

    let raf = 0;
    let tx = 0, ty = 0, gx = 50, gy = 30, on = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty("--rx", `${tx}deg`);
      el.style.setProperty("--ry", `${ty}deg`);
      el.style.setProperty("--gx", `${gx}%`);
      el.style.setProperty("--gy", `${gy}%`);
      el.style.setProperty("--on", String(on));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = clamp((e.clientX - r.left) / r.width, 0, 1);
      const y = clamp((e.clientY - r.top) / r.height, 0, 1);
      ty = (x - 0.5) * 2 * tiltStrength;
      tx = -(y - 0.5) * 2 * tiltStrength;
      gx = x * 100;
      gy = y * 100;
      on = 1;
      queue();
    };
    const leave = () => {
      tx = 0; ty = 0; gx = 50; gy = 30; on = 0;
      queue();
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enableTilt, tiltStrength]);

  const dark = theme === "dark";
  const bev = Math.max(0, bevel);
  const metal = clamp(metalness, 0, 1);
  const rough = clamp(roughness, 0, 1);
  const glareA = clamp(glare, 0, 2) * 0.55;
  const shineA = clamp(shine, 0, 2) * metal * 0.5;
  const mediaFilter = `grayscale(${clamp(grayscale, 0, 1)}) contrast(${1 + metal * 0.06}) saturate(${1 + metal * 0.05})`;
  const warpPx = clamp(warp, 0, 2) * 14;

  const vars = {
    "--rc-r": `${radius}px`,
    "--rx": "0deg",
    "--ry": "0deg",
    "--gx": "50%",
    "--gy": "30%",
    "--on": "0",
    "--rc-tint": tint,
  } as CSSProperties;

  return (
    <div
      ref={rootRef}
      className={`rc-root ${className}`.trim()}
      style={{ width: px(width), height: px(height), ...vars, ...style }}
    >
      <style>{CSS}</style>
      <div
        className={`rc-body ${intro ? "rc-intro" : ""}`}
        style={{
          borderRadius: "var(--rc-r)",
          background: dark ? "#1d1c22" : "#e7e7ea",
          boxShadow: dark
            ? "0 22px 44px -20px rgba(0,0,0,.8), 0 6px 16px -8px rgba(0,0,0,.5)"
            : "0 22px 44px -22px rgba(24,24,27,.3), 0 6px 16px -10px rgba(24,24,27,.16)",
        }}
      >
        {/* media */}
        <video
          ref={videoRef}
          className="rc-media"
          src={webcam ? undefined : videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          style={{ filter: mediaFilter, transform: `scale(${1 + warpPx / 400})` }}
        />

        {/* metal tint */}
        <div className="rc-layer" style={{ background: tint, opacity: 0.05 + metal * 0.05, mixBlendMode: "soft-light" }} />

        {/* soft brushed-metal grain (roughness) */}
        <div
          className="rc-layer"
          style={{
            opacity: rough * 0.35,
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(255,255,255,.05) 0 1px, transparent 1px 3px)",
            backgroundSize: `${Math.max(1, warpScale) * 3}px 100%`,
            mixBlendMode: "overlay",
          }}
        />

        {/* sweeping shine */}
        <div className="rc-layer rc-shine" style={{ opacity: shineA }} />

        {/* pointer glare */}
        <div
          className="rc-layer rc-glare"
          style={{
            opacity: glareA,
            background:
              "radial-gradient(circle at var(--gx) var(--gy), rgba(255,255,255,.55), rgba(255,255,255,.12) 28%, transparent 55%)",
          }}
        />

        {/* bevel / rim */}
        <div
          className="rc-layer"
          style={{
            borderRadius: "var(--rc-r)",
            boxShadow: `inset 0 0 0 ${Math.max(1, bev / 3)}px rgba(255,255,255,.10), inset 0 ${bev / 2}px 0 rgba(255,255,255,.22), inset 0 -${bev / 2}px ${bev * 2}px rgba(0,0,0,.35)`,
          }}
        />

        {/* caption */}
        {(name || role || badge || status || idValue || children) && (
          <div className="rc-caption">
            {(badge || status) && (
              <div className="rc-row">
                {badge && <span className="rc-chip">{badge}</span>}
                {status && (
                  <span className="rc-chip" style={{ color: statusColor }}>
                    <i style={{ background: statusColor }} />
                    {status}
                  </span>
                )}
              </div>
            )}
            {name && <p className="rc-name">{name}</p>}
            {role && <p className="rc-role">{role}</p>}
            {idValue && (
              <p className="rc-id">
                {idLabel ? `${idLabel} ` : ""}
                {idValue}
              </p>
            )}
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

const CSS = `
.rc-root{perspective:900px;position:relative}
.rc-body{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;
  transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .25s cubic-bezier(.2,.7,.2,1);will-change:transform}
.rc-media{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0}
.rc-layer{position:absolute;inset:0;pointer-events:none;z-index:1}
.rc-glare{transition:opacity .3s;z-index:2;mix-blend-mode:screen}
.rc-root:not(:hover) .rc-glare{opacity:0!important}
.rc-shine{z-index:2;mix-blend-mode:screen;
  background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.45) 48%,rgba(255,255,255,.08) 54%,transparent 62%);
  background-size:260% 100%;animation:rcSweep 6s ease-in-out infinite}
@keyframes rcSweep{0%,100%{background-position:120% 0}50%{background-position:-20% 0}}
.rc-caption{position:absolute;left:0;right:0;bottom:0;z-index:3;padding:2.5rem 1.25rem 1.1rem;
  background:linear-gradient(to top,rgba(0,0,0,.82),rgba(0,0,0,.35) 55%,transparent);color:#f4f4f5}
.rc-name{font-weight:700;font-size:1.05rem;line-height:1.2;margin:0}
.rc-role{margin:.2rem 0 0;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:rgba(244,244,245,.65)}
.rc-id{margin:.5rem 0 0;font-size:.7rem;color:rgba(244,244,245,.55)}
.rc-row{display:flex;gap:.4rem;margin-bottom:.5rem}
.rc-chip{display:inline-flex;align-items:center;gap:.35rem;border-radius:999px;padding:.2rem .6rem;font-size:.65rem;font-weight:700;background:rgba(255,255,255,.12);backdrop-filter:blur(6px)}
.rc-chip i{width:6px;height:6px;border-radius:50%}
.rc-intro{animation:rcIn .9s cubic-bezier(.2,.8,.2,1) backwards}
@keyframes rcIn{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.rc-shine,.rc-intro{animation:none}.rc-body{transition:none}}
`;