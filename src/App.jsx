import React, { useState, useRef, useEffect } from "react";
import {
  LayoutGrid, LayoutTemplate, FileText, Plus, Copy, Trash2, LogOut,
  Clock, Sparkles, Check, ArrowLeft, ArrowRight, User, Mail, Lock, Phone,
  MapPin, Upload, GraduationCap, Wrench, Briefcase, FolderGit2, Wand2,
  BadgeCheck, AlertCircle, Loader2, X, Printer, Eye, Zap, ChevronRight,
  Target, Globe, Building2, ExternalLink, Palette, Type, FileUp,
  EyeOff, ShieldCheck, Gauge, Send, Sun, Moon, Download
} from "lucide-react";
import * as THREE from "three";

/* ════════════════════════════════════════════════════════════════════════
   AI CV Maker - SaaS build
   System: cobalt + charcoal app shell · Space Grotesk display / Inter UI /
   JetBrains Mono meta. Signature motif: the completion ring (a career as
   progress). AI actions keep a distinct blue-violet treatment.
═══════════════════════════════════════════════════════════════════════════ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400&family=Fraunces:opsz,wght@9..144,600&display=swap');

.cvm,.cvm *{box-sizing:border-box;margin:0;padding:0}
.cvm{
  --bg:#FAFAF8;--surface:#FFFFFF;--surface-2:#F5F5F2;--surface-3:#EFEFEB;
  --sidebar:#161617;--sidebar-2:#202022;--sidebar-line:#2C2C2F;
  --border:#EAE9E4;--border-2:#DCDBD5;
  --text:#19191C;--text-2:#56565C;--text-3:#8C8C92;
  --accent:#3B5BFF;--accent-d:#2C46DB;--accent-wash:#EBEFFF;--accent-ink:#1C2E9C;
  --ai-1:#6D5CFB;--ai-2:#3B5BFF;
  --ok:#0E8A5F;--ok-wash:#E5F4ED;--err:#D14343;--err-wash:#FBEBEB;
  --ring-track:#ECECE7;
  --sh-sm:0 1px 2px rgba(20,20,28,.05);
  --sh:0 4px 18px -8px rgba(20,20,28,.14);
  --sh-lg:0 26px 56px -26px rgba(20,20,28,.32);
  --r:12px;--r-lg:16px;
  font-family:'Inter',system-ui,sans-serif;color:var(--text);background:var(--bg);
  -webkit-font-smoothing:antialiased;line-height:1.5;height:100vh;overflow:hidden;
}
.cvm .disp{font-family:'Space Grotesk',sans-serif;letter-spacing:-0.02em}
.cvm .mono{font-family:'JetBrains Mono',monospace}

/* ── light theme (toggle) ── */
.cvm.light{
  --bg:#FAFAF8;--surface:#FFFFFF;--surface-2:#F5F5F2;--surface-3:#EFEFEB;
  --border:#EAE9E4;--border-2:#DCDBD5;
  --text:#19191C;--text-2:#56565C;--text-3:#8C8C92;
  --accent:#3B5BFF;--accent-d:#2C46DB;--accent-wash:#EBEFFF;--accent-ink:#2438C4;
  --ai-1:#6D5CFB;--ai-2:#3B5BFF;
  --ok:#0E8A5F;--ok-wash:#E5F4ED;--err:#D14343;--err-wash:#FBEBEB;
  --ring-track:#ECECE7;
  --sh-sm:0 1px 2px rgba(20,20,28,.05);--sh:0 4px 18px -8px rgba(20,20,28,.14);--sh-lg:0 26px 56px -26px rgba(20,20,28,.3);
}
.cvm.light .topbar,.cvm.light .stepper,.cvm.light .pv-bar,.cvm.light .live-head,.cvm.light .build-foot{background:rgba(255,255,255,.85)}
.cvm.light .tb-title{color:var(--text)}
.cvm.light .live-col{background:var(--surface-2)}
.cvm.light .mobile-nav{background:rgba(255,255,255,.9)}
.cvm.light .mnav-brand{color:var(--text)}
.cvm.light .credit b{color:#8EA0FF}
.cvm.light .theme-fab{color:var(--text-2)}
.cvm.light::before{opacity:.28}
.cvm.light::after{opacity:.3}
/* light: cards & headings (override dark glass) */
.cvm.light .card,.cvm.light .cv-card,.cvm.light .ai-card,.cvm.light .job-card,.cvm.light .tpl-card,.cvm.light .new-card,.cvm.light .empty,.cvm.light .dash-hero{background:var(--surface);backdrop-filter:none;-webkit-backdrop-filter:none}
.cvm.light .dash-hero h1,.cvm.light .empty h3,.cvm.light .drop h3{background:linear-gradient(100deg,#19191C,#3B5BFF 55%,#6D5CFB);-webkit-background-clip:text;background-clip:text;color:transparent}
.cvm.light .auth-card{background:var(--surface);backdrop-filter:none;-webkit-backdrop-filter:none;border-color:var(--border);box-shadow:var(--sh-lg)}
/* theme toggle */
.cvm .theme-fab{position:fixed;top:14px;right:14px;z-index:60;width:40px;height:40px;border-radius:11px;display:flex;align-items:center;justify-content:center;color:var(--text-2);background:var(--surface);border:1px solid var(--border);box-shadow:var(--sh-sm);transition:color .15s,border-color .15s,transform .15s}
.cvm .theme-fab:hover{color:var(--accent-ink);border-color:var(--accent);transform:translateY(-1px)}
/* edit/preview toggle (narrow) */
.cvm .build-toggle{display:none}
/* download menu */
.cvm .dl-wrap{position:relative}
.cvm .dl-back{position:fixed;inset:0;z-index:50}
.cvm .dl-menu{position:absolute;right:0;top:calc(100% + 8px);z-index:51;width:290px;background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--sh-lg);padding:8px;animation:riseIn .22s ease both}
.cvm .dl-h{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--text-3);padding:8px 10px 6px}
.cvm .dl-item{width:100%;display:flex;align-items:center;gap:12px;padding:10px;border-radius:10px;text-align:left;transition:background .14s}
.cvm .dl-item:hover{background:var(--surface-2)}
.cvm .dl-item .dl-ic{width:34px;height:34px;border-radius:9px;background:var(--accent-wash);color:var(--accent-ink);display:grid;place-items:center;flex-shrink:0}
.cvm .dl-item b{display:block;font-size:13.5px;color:var(--text);font-weight:600}
.cvm .dl-item small{display:block;font-size:11.5px;color:var(--text-3);margin-top:1px}

/* ══ LANDING / OVERVIEW ══ */
.cvm.landing-root{height:100vh;overflow-y:auto;overflow-x:hidden}
.cvm .lr{opacity:0;transform:translateY(26px);transition:opacity .7s cubic-bezier(.16,.84,.34,1),transform .7s cubic-bezier(.16,.84,.34,1)}
.cvm .lr.in{opacity:1;transform:none}
.cvm .land{max-width:1180px;margin:0 auto;padding:0 24px 60px;position:relative;z-index:1}
.cvm .lnav{display:flex;align-items:center;justify-content:space-between;padding:18px 0;position:relative;z-index:30;background:transparent}
.cvm .lnav-act{align-items:center}
.cvm .lnav-tog{flex-shrink:0}
.cvm .lnav-brand{display:flex;align-items:center;gap:10px;font-family:'Space Grotesk',sans-serif;font-size:17px;color:var(--text)}
.cvm .lnav-act{display:flex;gap:10px}
/* hero */
.cvm .lhero{display:grid;grid-template-columns:1.05fr .95fr;gap:30px;align-items:center;padding:48px 0 30px;min-height:62vh}
.cvm .lpill{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:var(--accent-ink);background:var(--accent-wash);border:1px solid var(--border-2);padding:7px 13px;border-radius:99px}
.cvm .lh1{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:clamp(36px,5vw,58px);line-height:1.04;letter-spacing:-.02em;color:var(--text);margin:18px 0 0}
.cvm .lh1 em{font-style:normal;background:linear-gradient(100deg,var(--ai-1),var(--ai-2));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.cvm .lsub{font-size:16.5px;line-height:1.6;color:var(--text-2);margin:20px 0 0;max-width:540px}
.cvm .lcta{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.cvm .btn.lg{height:50px;padding:0 22px;font-size:15px;border-radius:13px}
/* CTA hover */
.cvm .lcta .btn{transition:transform .2s cubic-bezier(.2,.8,.3,1),box-shadow .2s,border-color .2s,background .2s}
.cvm .lcta .btn svg{transition:transform .2s}
.cvm .lcta .btn-pri:hover{transform:translateY(-3px);box-shadow:0 16px 34px -12px rgba(91,80,255,.75)}
.cvm .lcta .btn-pri:hover svg{transform:translateX(4px)}
.cvm .lcta .btn-ghost:hover{transform:translateY(-3px);border-color:var(--accent);color:var(--accent-ink);box-shadow:var(--sh)}
.cvm .lnav-act .btn{transition:transform .18s,box-shadow .18s,border-color .18s}
.cvm .lnav-act .btn-pri:hover{transform:translateY(-2px);box-shadow:0 12px 26px -10px rgba(91,80,255,.7)}
.cvm .lnav-act .btn-ghost:hover{transform:translateY(-2px);border-color:var(--accent);color:var(--accent-ink)}
/* page entrance animations */
.cvm .land{animation:landIn .7s ease both}
@keyframes landIn{from{opacity:0}to{opacity:1}}
.cvm .lnav{animation:navDrop .65s cubic-bezier(.16,.84,.34,1) both}
@keyframes navDrop{from{opacity:0;transform:translateY(-18px)}to{opacity:1;transform:none}}
.cvm .lhero::before{animation:glowIn 1.3s ease both}
@keyframes glowIn{from{opacity:0;transform:scale(.55)}to{opacity:1;transform:none}}
.cvm .ltrust{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-top:20px;font-size:13px;color:var(--text-3)}
.cvm .ltrust svg{color:var(--ok)}
.cvm .lhero-r{display:flex;justify-content:center;align-items:center;min-height:340px}
/* stats */
.cvm .lstats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:24px 0 10px;padding:24px;background:var(--surface);border:1px solid var(--border);border-radius:18px}
.cvm .lstat{text-align:center}
.cvm .lstat-n{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:26px;background:linear-gradient(100deg,var(--ai-1),var(--ai-2));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.cvm .lstat-l{font-size:13px;color:var(--text-2);margin-top:3px}
/* sections */
.cvm .lsec{padding:64px 0 10px;text-align:center}
.cvm .lkick{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--accent-ink)}
.cvm .lh2{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:clamp(26px,3.5vw,38px);letter-spacing:-.02em;color:var(--text);margin:10px 0 38px}
.cvm .lsteps{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;text-align:left}
.cvm .lstep{position:relative;background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:26px 22px;overflow:hidden}
.cvm .lstep-n{position:absolute;top:14px;right:18px;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:46px;color:var(--accent-wash);line-height:1}
.cvm .lstep-ic,.cvm .lfeat-ic{width:46px;height:46px;border-radius:13px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,var(--ai-1),var(--ai-2));box-shadow:0 8px 20px -8px rgba(91,80,255,.6);margin-bottom:16px}
.cvm .lstep h3,.cvm .lfeat h3{font-size:17px;font-weight:650;color:var(--text);margin:0 0 8px}
.cvm .lstep p,.cvm .lfeat p{font-size:14px;line-height:1.55;color:var(--text-2);margin:0}
.cvm .lfeats{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;text-align:left}
.cvm .lfeat{background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:24px 22px;transition:transform .18s,border-color .18s,box-shadow .18s}
.cvm .lfeat:hover{transform:translateY(-4px);border-color:var(--accent);box-shadow:var(--sh)}
/* templates */
.cvm .ltpls{display:grid;grid-template-columns:repeat(6,1fr);gap:14px}
.cvm .ltpl{text-align:center}
.cvm .ltpl-paper{aspect-ratio:3/4;background:#fff;border:1px solid var(--border);border-radius:11px;padding:15px 14px;text-align:left;box-shadow:var(--sh);transition:transform .22s,box-shadow .22s;overflow:hidden}
.cvm .ltpl:hover .ltpl-paper{transform:translateY(-6px) rotate(-1.4deg);box-shadow:0 22px 44px -22px rgba(20,20,40,.45)}
.cvm .ltpl-paper .tp-name{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:13px;color:var(--tc);line-height:1.1}
.cvm .ltpl-paper .tp-role{font-size:8.5px;color:#8A8A94;margin-top:2px;letter-spacing:.02em}
.cvm .ltpl-paper .tp-rule{height:2px;width:32px;background:var(--tc);border-radius:2px;margin:8px 0}
.cvm .ltpl-paper .tp-sec{font-size:7px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--tc);margin:7px 0 4px}
.cvm .ltpl-paper .tp-l{height:3.5px;border-radius:2px;background:#E7E7EE;margin-bottom:3px;width:100%}
.cvm .ltpl-paper .tp-l.s{width:72%}
.cvm .ltpl-paper .tp-chips{display:flex;gap:3px;flex-wrap:wrap;margin-top:2px}
.cvm .ltpl-paper .tp-chips span{font-size:6.5px;color:#fff;background:var(--tc);opacity:.9;padding:1.5px 5px;border-radius:6px;line-height:1.5}
.cvm .ltpl-name{font-size:12.5px;color:var(--text-2);margin-top:10px;text-align:center}
/* brand logo mark */
.cvm .logo-mark{display:block;flex-shrink:0;filter:drop-shadow(0 4px 14px rgba(124,92,255,.4))}
.cvm .gocv-mark{filter:brightness(1.16) saturate(1.14) drop-shadow(0 0 16px rgba(139,92,255,.42)) drop-shadow(0 0 4px rgba(34,211,238,.3));animation:gocvIn .7s cubic-bezier(.2,.8,.3,1) both}
.cvm.light .gocv-mark{filter:drop-shadow(0 2px 7px rgba(124,92,255,.3))}
@keyframes gocvIn{from{opacity:0;transform:translateY(5px) scale(.95)}to{opacity:1;transform:none}}
.cvm .logo-mark .lm-badge{transform-box:fill-box;transform-origin:center;animation:lmBadge .55s cubic-bezier(.2,.8,.3,1) both}
.cvm .logo-mark .lm-frame{stroke-dasharray:150;animation:lmFrame .6s ease .05s both}
.cvm .logo-mark .lm-c{stroke-dasharray:42;animation:lmC .7s ease .5s both}
.cvm .logo-mark .lm-vl,.cvm .logo-mark .lm-vr{stroke-dasharray:16;animation:lmV .55s cubic-bezier(.2,.8,.3,1) 1.1s both}
.cvm .logo-mark .lm-dotc{offset-path:path('M24.5 18.3 A8 8 0 1 0 24.5 29.7');animation:lmDotC .7s ease .5s both}
.cvm .logo-mark .lm-dotvl{offset-path:path('M27 17.5 L31.5 30.5');animation:lmDotV .55s cubic-bezier(.2,.8,.3,1) 1.1s both}
.cvm .logo-mark .lm-dotvr{offset-path:path('M36 17.5 L31.5 30.5');animation:lmDotV .55s cubic-bezier(.2,.8,.3,1) 1.1s both}
.cvm .logo-mark .lm-shine{animation:lmShine .7s ease 1.7s both}
.cvm .logo-mark .lm-spark{transform-box:fill-box;transform-origin:center;animation:lmSparkIn .5s ease 1.55s both,lmTwinkle 2.6s ease-in-out 2.1s infinite}
@keyframes lmBadge{from{transform:scale(.45) rotate(-12deg);opacity:0}to{transform:scale(1) rotate(0);opacity:1}}
@keyframes lmFrame{from{stroke-dashoffset:150}to{stroke-dashoffset:0}}
@keyframes lmC{from{stroke-dashoffset:42}to{stroke-dashoffset:0}}
@keyframes lmV{from{stroke-dashoffset:16}to{stroke-dashoffset:0}}
@keyframes lmDotC{0%{offset-distance:0%;opacity:0}10%{opacity:1}90%{offset-distance:100%;opacity:1}100%{offset-distance:100%;opacity:0}}
@keyframes lmDotV{0%{offset-distance:0%;opacity:0}12%{opacity:1}88%{offset-distance:100%;opacity:1}100%{offset-distance:100%;opacity:0}}
@keyframes lmShine{0%{transform:translateX(-26px) skewX(-18deg);opacity:0}40%{opacity:.7}100%{transform:translateX(28px) skewX(-18deg);opacity:0}}
@keyframes lmSparkIn{0%{transform:scale(0);opacity:0}60%{transform:scale(1.5);opacity:1}100%{transform:scale(1);opacity:.95}}
@keyframes lmTwinkle{0%,100%{transform:scale(.85);opacity:.7}50%{transform:scale(1.12);opacity:1}}
/* hero glow */
.cvm .lhero::before{content:'';position:absolute;right:4%;top:8%;width:440px;height:440px;border-radius:50%;background:radial-gradient(circle,rgba(124,92,255,.2),transparent 64%);pointer-events:none;z-index:0}
.cvm .lhero>*{position:relative;z-index:1}
/* final cta */
.cvm .lfinal{padding:70px 0 30px}
.cvm .lfinal-card{background:linear-gradient(135deg,var(--ai-1),var(--ai-2));border-radius:24px;padding:54px 30px;text-align:center;color:#fff;box-shadow:0 30px 70px -30px rgba(91,80,255,.7)}
.cvm .lfinal-card .lh2{color:#fff;margin-bottom:10px}
.cvm .lfinal-card p{color:rgba(255,255,255,.9);font-size:16px;margin:0 0 26px}
.cvm .lfinal-card .btn{background:#fff;color:#3B2C8A}
/* footer */
.cvm .lfoot{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;padding:34px 0 10px;margin-top:30px;border-top:1px solid var(--border)}
.cvm .lfoot-brand{display:flex;align-items:center;gap:9px;font-family:'Space Grotesk',sans-serif;font-weight:600;color:var(--text)}
.cvm .lfoot-credit{display:flex;flex-direction:column;align-items:flex-end;gap:2px}
.cvm .auth-back{position:fixed;top:14px;left:14px;z-index:60;display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--text-2);background:var(--surface);border:1px solid var(--border);padding:8px 13px;border-radius:10px}
.cvm .auth-back:hover{color:var(--accent-ink);border-color:var(--accent)}
@media(max-width:900px){
  .cvm .lhero{grid-template-columns:1fr;padding:24px 0}
  .cvm .lhero-r{order:-1;min-height:240px}
  .cvm .lstats{grid-template-columns:repeat(2,1fr)}
  .cvm .lsteps,.cvm .lfeats{grid-template-columns:1fr}
  .cvm .ltpls{grid-template-columns:repeat(3,1fr)}
  .cvm .lfoot{flex-direction:column;text-align:center}.cvm .lfoot-credit{align-items:center}
}

.cvm button{font-family:inherit;cursor:pointer;border:none;background:none;color:inherit}
.cvm input,.cvm textarea,.cvm select{font-family:inherit}
.cvm :focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:6px}

/* buttons */
.cvm .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:42px;padding:0 18px;border-radius:10px;font-size:14px;font-weight:600;letter-spacing:-0.01em;transition:transform .1s,box-shadow .2s,background .15s,border-color .15s;white-space:nowrap}
.cvm .btn:active{transform:translateY(1px) scale(.985)}
.cvm .btn:disabled{opacity:.5;cursor:not-allowed}
.cvm .btn-pri{background:var(--accent);color:#fff;box-shadow:0 2px 8px -3px rgba(59,91,255,.5)}
.cvm .btn-pri:hover{background:var(--accent-d)}
.cvm .btn-dark{background:var(--text);color:#fff}
.cvm .btn-dark:hover{background:#000}
.cvm .btn-ghost{background:var(--surface);color:var(--text);border:1px solid var(--border-2)}
.cvm .btn-ghost:hover{border-color:var(--text-3)}
.cvm .btn-sm{height:36px;padding:0 13px;font-size:13px;border-radius:9px}
.cvm .btn-block{width:100%}
.cvm .btn-ai{position:relative;overflow:hidden;color:#fff;background:linear-gradient(135deg,var(--ai-1),var(--ai-2));box-shadow:0 6px 20px -8px rgba(91,80,255,.6),inset 0 1px 0 rgba(255,255,255,.18)}
.cvm .btn-ai:hover{box-shadow:0 10px 28px -8px rgba(91,80,255,.75)}
.cvm .btn-ai::after{content:'';position:absolute;inset:0;transform:translateX(-120%);background:linear-gradient(90deg,transparent,rgba(255,255,255,.36),transparent)}
.cvm .btn-ai:not(:disabled):hover::after{animation:shim 1.1s ease}
@keyframes shim{to{transform:translateX(120%)}}
.cvm .spin{animation:sp 1s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}
.cvm .fade{animation:fade .5s cubic-bezier(.16,.84,.34,1) both}
@keyframes fade{from{opacity:0;transform:translateY(14px) scale(.99)}to{opacity:1;transform:none}}

/* inputs */
.cvm .field{display:flex;flex-direction:column;gap:7px}
.cvm .field label{font-family:'JetBrains Mono',monospace;font-size:10.5px;font-weight:500;letter-spacing:.06em;text-transform:uppercase;color:var(--text-2)}
.cvm .field label .opt{color:var(--text-3);text-transform:none;letter-spacing:0}
.cvm .input,.cvm .textarea{width:100%;background:var(--surface);border:1px solid var(--border-2);border-radius:10px;padding:11px 13px;font-size:14px;color:var(--text);transition:border-color .15s,box-shadow .15s}
.cvm .input::placeholder,.cvm .textarea::placeholder{color:var(--text-3)}
.cvm .input:focus,.cvm .textarea:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-wash)}
.cvm .textarea{resize:vertical;min-height:90px;line-height:1.55}
.cvm .ic{position:relative}
.cvm .ic svg{position:absolute;left:13px;top:50%;transform:translateY(-50%);color:var(--text-3)}
.cvm .ic .input{padding-left:40px}

/* ── APP SHELL ── */
.cvm .shell{display:grid;grid-template-columns:248px 1fr;height:100vh}
.cvm .sidebar{background:var(--sidebar);color:#E8E8EC;display:flex;flex-direction:column;padding:18px 14px}
.cvm .brand{display:flex;align-items:center;gap:11px;padding:8px 8px 20px}
.cvm .brand-badge{width:36px;height:36px;border-radius:10px;display:grid;place-items:center;font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:500;color:#fff;background:linear-gradient(135deg,var(--ai-1),var(--ai-2));box-shadow:0 4px 14px -4px rgba(91,80,255,.7)}
.cvm .brand-name{font-size:15px;font-weight:600;letter-spacing:-0.01em;color:#fff}
.cvm .brand-name span{display:block;font-size:10px;font-weight:400;color:#7C7C84;letter-spacing:.04em;font-family:'JetBrains Mono',monospace;margin-top:1px}
.cvm .nav-sec{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#5E5E66;padding:14px 10px 8px}
.cvm .nav-item{width:100%;display:flex;align-items:center;gap:11px;padding:10px 11px;border-radius:9px;font-size:13.5px;font-weight:500;color:#B6B6BE;transition:background .14s,color .14s}
.cvm .nav-item:hover{background:var(--sidebar-2);color:#fff}
.cvm .nav-item.on{background:var(--sidebar-2);color:#fff}
.cvm .nav-item.on svg{color:#9DA8FF}
.cvm .nav-item .cnt{margin-left:auto;font-family:'JetBrains Mono',monospace;font-size:11px;color:#6E6E76;background:#000;padding:2px 7px;border-radius:6px}
.cvm .side-spacer{flex:1}
.cvm .upsell{background:linear-gradient(135deg,#23232A,#1A1A20);border:1px solid var(--sidebar-line);border-radius:13px;padding:15px;margin-bottom:12px}
.cvm .upsell .u-t{font-size:13px;font-weight:600;color:#fff;display:flex;align-items:center;gap:7px}
.cvm .upsell .u-d{font-size:11.5px;color:#9A9AA2;margin:6px 0 12px;line-height:1.45}
.cvm .upsell .btn{height:34px;font-size:12.5px}
.cvm .user-chip{display:flex;align-items:center;gap:10px;padding:9px;border-radius:11px;border:1px solid var(--sidebar-line)}
.cvm .user-chip:hover{background:var(--sidebar-2)}
.cvm .ava{width:32px;height:32px;border-radius:9px;display:grid;place-items:center;font-weight:600;font-size:12.5px;color:#fff;background:linear-gradient(135deg,#3B5BFF,#6D5CFB);flex-shrink:0}
.cvm .user-chip .un{font-size:12.5px;font-weight:600;color:#fff;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cvm .user-chip .ue{font-size:10.5px;color:#7C7C84;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cvm .user-chip .lo{margin-left:auto;color:#7C7C84}
.cvm .user-chip .lo:hover{color:#fff}
/* light-mode sidebar (admin panel) */
.cvm.light .sidebar{background:linear-gradient(180deg,#FBFBFD,#F2F3F8);border-right:1px solid var(--border);color:#3A3A42}
.cvm.light .nav-sec{color:#9A9AA2}
.cvm.light .nav-item{color:#52525A}
.cvm.light .nav-item:hover{background:rgba(124,92,255,.09);color:#19191C}
.cvm.light .nav-item.on{background:rgba(124,92,255,.13);color:#19191C}
.cvm.light .nav-item.on svg{color:#6D5CFB}
.cvm.light .nav-item .cnt{background:#ECEDF2;color:#6E6E76}
.cvm.light .user-chip{border-color:var(--border);background:#fff}
.cvm.light .user-chip:hover{background:#F5F6FA}
.cvm.light .user-chip .un{color:#19191C}
.cvm.light .user-chip .ue{color:#7A7A82}
.cvm.light .user-chip .lo{color:#9A9AA2}
.cvm.light .user-chip .lo:hover{color:#19191C}

.cvm .main{display:flex;flex-direction:column;overflow:hidden;height:100vh}
.cvm .topbar{height:62px;flex-shrink:0;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:0 36px;background:var(--surface);border-bottom:1px solid var(--border)}
.cvm .crumb{display:flex;align-items:center;gap:9px;font-size:13px;color:var(--text-3)}
.cvm .crumb b{color:var(--text);font-weight:600}
.cvm .crumb .back{display:inline-flex;align-items:center;gap:6px;color:var(--text-2);font-weight:500}
.cvm .crumb .back:hover{color:var(--text)}
.cvm .tb-title{font-size:18px;font-weight:600;letter-spacing:-0.01em}
/* sidebar icon-only theme toggle */
.cvm .side-theme{width:36px;height:36px;border-radius:10px;border:1px solid var(--border);background:var(--surface-2);color:var(--text-2);display:grid;place-items:center;cursor:pointer;margin:2px 0 6px;transition:background .15s,color .15s,border-color .15s,transform .15s}
.cvm .side-theme:hover{background:var(--accent-soft,rgba(124,92,255,.12));color:var(--accent-ink);border-color:var(--accent);transform:translateY(-1px)}
/* topbar actions + unique sliding theme toggle */
.cvm .tb-actions{display:flex;align-items:center;gap:12px}
.cvm .theme-toggle{position:relative;width:60px;height:32px;border-radius:99px;border:1px solid var(--border);background:var(--surface-2);display:flex;align-items:center;justify-content:space-between;padding:0 10px;cursor:pointer;flex-shrink:0;transition:border-color .2s,background .2s}
.cvm .theme-toggle:hover{border-color:var(--accent)}
.cvm .theme-toggle .tt-thumb{position:absolute;top:3px;left:3px;width:26px;height:24px;border-radius:99px;background:linear-gradient(135deg,var(--ai-1),var(--ai-2));box-shadow:0 3px 8px -2px rgba(124,92,255,.6);transition:transform .26s cubic-bezier(.2,.8,.3,1)}
.cvm .theme-toggle.dark .tt-thumb{transform:translateX(28px)}
.cvm .theme-toggle .tt-s,.cvm .theme-toggle .tt-m{position:relative;z-index:1;color:var(--text-3);transition:color .2s}
.cvm .theme-toggle.light .tt-s{color:#fff}
.cvm .theme-toggle.dark .tt-m{color:#fff}
.cvm .tb-title small{display:block;font-size:12px;color:var(--text-3);font-weight:400;margin-top:1px}
.cvm .content{flex:1;overflow:auto}
.cvm .pad{padding:32px 36px}
.cvm .save-ind{display:flex;align-items:center;gap:7px;font-size:12.5px;color:var(--text-3);font-weight:500}
.cvm .save-ind.ok{color:var(--ok)}

/* ── DASHBOARD ── */
.cvm .dash-hero{background:var(--surface);border:1px solid var(--border);border-radius:var(--r-lg);padding:26px 28px;margin-bottom:26px;position:relative;overflow:hidden}
.cvm .dash-hero::after{content:'';position:absolute;right:-60px;top:-80px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(59,91,255,.1),transparent 65%)}
.cvm .dash-hero h1{font-size:25px;font-weight:600;letter-spacing:-0.02em;position:relative}
.cvm .dash-hero p{color:var(--text-2);font-size:14px;margin-top:6px;position:relative}
.cvm .sec-label{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--text-3);margin-bottom:14px;display:flex;align-items:center;justify-content:space-between}
.cvm .cv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(248px,1fr));gap:18px}
.cvm .cv-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--r-lg);overflow:hidden;transition:transform .14s,box-shadow .22s,border-color .15s;cursor:pointer;position:relative}
.cvm .cv-card:hover{transform:translateY(-3px);box-shadow:var(--sh);border-color:var(--border-2)}
.cvm .cv-thumb{height:186px;background:var(--surface-2);border-bottom:1px solid var(--border);overflow:hidden;position:relative;display:flex;justify-content:center}
.cvm .cv-thumb .cv-sheet{zoom:.232;margin-top:0;box-shadow:none;border:none}
.cvm .cv-thumb .tpl-pill{position:absolute;top:10px;left:10px;font-family:'JetBrains Mono',monospace;font-size:9.5px;letter-spacing:.05em;text-transform:uppercase;background:rgba(255,255,255,.92);border:1px solid var(--border);color:var(--text-2);padding:4px 8px;border-radius:6px;backdrop-filter:blur(4px)}
.cvm .cv-meta{padding:14px 16px;display:flex;align-items:center;gap:12px}
.cvm .cv-meta .ttl{font-size:14.5px;font-weight:600;letter-spacing:-0.01em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cvm .cv-meta .sub{font-size:11.5px;color:var(--text-3);margin-top:2px;display:flex;align-items:center;gap:5px}
.cvm .cv-actions{position:absolute;top:10px;right:10px;display:flex;gap:6px;opacity:0;transform:translateY(-4px);transition:opacity .15s,transform .15s}
.cvm .cv-card:hover .cv-actions{opacity:1;transform:none}
.cvm .act-btn{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;background:rgba(255,255,255,.94);border:1px solid var(--border);color:var(--text-2);box-shadow:var(--sh-sm)}
.cvm .act-btn:hover{color:var(--text)}
.cvm .act-btn.danger:hover{color:var(--err);border-color:var(--err)}
.cvm .new-card{background:var(--surface);border:1.5px dashed var(--border-2);border-radius:var(--r-lg);min-height:236px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:var(--text-2);transition:border-color .15s,background .15s,color .15s}
.cvm .new-card:hover{border-color:var(--accent);background:var(--accent-wash);color:var(--accent-ink)}
.cvm .new-card .nc-ic{width:48px;height:48px;border-radius:13px;display:grid;place-items:center;background:var(--accent-wash);color:var(--accent)}
.cvm .new-card:hover .nc-ic{background:var(--accent);color:#fff}
.cvm .new-card .nc-t{font-size:14px;font-weight:600}
.cvm .empty{text-align:center;padding:70px 20px;border:1.5px dashed var(--border-2);border-radius:var(--r-lg);background:var(--surface)}
.cvm .empty .e-ic{width:60px;height:60px;border-radius:16px;background:var(--accent-wash);color:var(--accent);display:grid;place-items:center;margin:0 auto 16px}
.cvm .empty h3{font-size:18px;font-weight:600;letter-spacing:-0.01em}
.cvm .empty p{color:var(--text-2);font-size:14px;margin:7px auto 20px;max-width:340px}

/* completion ring */
.cvm .ring-wrap{position:relative;flex-shrink:0}
.cvm .ring-wrap .pct{position:absolute;inset:0;display:grid;place-items:center;font-family:'JetBrains Mono',monospace;font-weight:500}

/* ── TEMPLATES GALLERY ── */
.cvm .tpl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:20px}
.cvm .tpl-card{background:var(--surface);border:1.5px solid var(--border);border-radius:var(--r-lg);overflow:hidden;transition:transform .14s,box-shadow .22s,border-color .15s}
.cvm .tpl-anim{opacity:0;animation:tplIn .6s cubic-bezier(.16,.84,.34,1) both}
@keyframes tplIn{from{opacity:0;transform:translateY(24px) scale(.97)}to{opacity:1;transform:none}}
.cvm .tpl-card:hover{transform:translateY(-3px);box-shadow:var(--sh)}
.cvm .tpl-card.sel{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-wash)}
.cvm .tpl-prev{height:240px;background:var(--surface-2);border-bottom:1px solid var(--border);overflow:hidden;display:flex;justify-content:center;position:relative}
.cvm .tpl-prev .cv-sheet{zoom:.3;margin-top:0;box-shadow:none;border:none}
.cvm .tpl-foot{padding:16px;display:flex;align-items:center;justify-content:space-between;gap:10px}
.cvm .tpl-foot .nm{font-size:15px;font-weight:600;letter-spacing:-0.01em}
.cvm .tpl-foot .tg{font-size:12px;color:var(--text-3);margin-top:2px}
.cvm .tpl-tick{width:22px;height:22px;border-radius:50%;background:var(--accent);display:grid;place-items:center;color:#fff;flex-shrink:0}

/* ── BUILDER ── */
.cvm .stepper{display:flex;align-items:center;gap:0;padding:16px 26px;background:var(--surface);border-bottom:1px solid var(--border);overflow-x:auto;flex-shrink:0}
.cvm .st{display:flex;align-items:center;gap:9px;flex-shrink:0}
.cvm .st-btn{display:flex;align-items:center;gap:9px;padding:7px 11px;border-radius:9px;color:var(--text-3);transition:background .14s,color .14s}
.cvm .st-btn:hover:not(:disabled){background:var(--surface-2)}
.cvm .st-btn:disabled{cursor:not-allowed;opacity:.55}
.cvm .st-btn.on{background:var(--text);color:#fff}
.cvm .st-num{width:24px;height:24px;border-radius:7px;display:grid;place-items:center;font-family:'JetBrains Mono',monospace;font-size:11px;background:var(--surface-3);color:var(--text-2);flex-shrink:0}
.cvm .st-btn.on .st-num{background:rgba(255,255,255,.18);color:#fff}
.cvm .st-btn.done .st-num{background:var(--ok-wash);color:var(--ok)}
.cvm .st-lbl{font-size:13px;font-weight:500;white-space:nowrap}
.cvm .st-sep{width:22px;height:1.5px;background:var(--border-2);flex-shrink:0;margin:0 2px}

.cvm .build{display:grid;grid-template-columns:1fr 440px;gap:0;flex:1;overflow:hidden}
.cvm .build.solo{grid-template-columns:1fr}
.cvm .form-col{overflow:auto;padding:34px 40px}
.cvm .form-inner{max-width:600px;margin:0 auto;position:relative;z-index:5}
.cvm .live-col{border-left:1px solid var(--border);background:var(--surface-2);overflow:hidden;display:flex;flex-direction:column}
.cvm .live-head{padding:14px 20px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border);background:var(--surface)}
.cvm .live-head .lh-t{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--text-3);display:flex;align-items:center;gap:7px}
.cvm .live-frame{flex:1;overflow:auto;padding:24px 0 60px;display:flex;justify-content:center}
.cvm .live-frame .cv-sheet{zoom:.5;box-shadow:var(--sh-lg);align-self:flex-start}

.cvm .step-head{margin-bottom:26px}
.cvm .step-head .kick{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--accent)}
.cvm .step-head h2{font-size:27px;font-weight:600;letter-spacing:-0.02em;margin-top:8px}
.cvm .step-head p{color:var(--text-2);font-size:14px;margin-top:7px}
.cvm .grid2{display:grid;grid-template-columns:1fr 1fr;gap:15px}
.cvm .grid2 .sp2{grid-column:1/-1}
.cvm .card{background:var(--surface);border:1px solid var(--border);border-radius:var(--r-lg);padding:20px;margin-bottom:15px}
.cvm .card-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}
.cvm .card-h .ct{font-size:13.5px;font-weight:600;display:flex;align-items:center;gap:9px}
.cvm .card-h .ct .ix{width:25px;height:25px;border-radius:7px;background:var(--accent-wash);color:var(--accent-ink);display:grid;place-items:center;font-family:'JetBrains Mono',monospace;font-size:11px}
.cvm .icon-btn{width:31px;height:31px;border-radius:8px;display:grid;place-items:center;color:var(--text-3);transition:background .14s,color .14s}
.cvm .icon-btn:hover{background:var(--err-wash);color:var(--err)}
.cvm .add-row{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:12px;border:1px dashed var(--border-2);border-radius:11px;color:var(--accent);font-weight:600;font-size:13px;transition:background .14s,border-color .14s}
.cvm .add-row:hover{background:var(--accent-wash);border-color:var(--accent)}

.cvm .photo{display:flex;align-items:center;gap:16px}
.cvm .photo-prev{width:72px;height:72px;border-radius:13px;object-fit:cover;border:1px solid var(--border-2)}
.cvm .photo-empty{width:72px;height:72px;border-radius:13px;background:var(--surface-2);border:1px dashed var(--border-2);display:grid;place-items:center;color:var(--text-3)}
.cvm .photo-up{display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 15px;border-radius:9px;border:1px solid var(--border-2);font-size:13px;font-weight:500}
.cvm .photo-up:hover{border-color:var(--text-3)}
.cvm .photo-hint{font-size:11.5px;color:var(--text-3);margin-top:5px}

.cvm .chip-in{display:flex;gap:9px}
.cvm .ms{position:relative}
.cvm .ms.open{z-index:300}
.cvm .card:has(.ms.open){position:relative;z-index:300}
.cvm .ms-chips{margin-top:0;margin-bottom:12px;min-height:0}
.cvm .ms-in{display:flex;gap:9px;position:relative}
.cvm .ms-pop{position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:320;background:var(--surface);border:1px solid var(--border);border-radius:12px;box-shadow:var(--sh-lg);padding:6px;max-height:248px;overflow-y:auto;animation:msPop .14s ease both}
@keyframes msPop{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.cvm .ms-opt{width:100%;display:flex;align-items:center;gap:9px;padding:9px 11px;border-radius:8px;font-size:13.5px;color:var(--text);text-align:left;cursor:pointer;background:transparent;border:none;transition:background .1s}
.cvm .ms-opt svg{color:var(--text-3);flex-shrink:0}
.cvm .ms-opt.hi,.cvm .ms-opt:hover{background:var(--accent-wash)}
.cvm .ms-opt.hi svg,.cvm .ms-opt:hover svg{color:var(--accent)}
.cvm .ms-opt.ms-new{color:var(--accent-ink)}
.cvm .ms-opt.ms-new svg{color:var(--accent)}
.cvm .ms-quick{display:flex;flex-wrap:wrap;gap:8px;margin-top:11px}
.cvm .zip-row{display:flex;gap:9px}
.cvm .zip-cc{max-width:165px;flex-shrink:0}
.cvm .jm-cvs{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;margin-top:6px}
.cvm .jm-cv{display:flex;align-items:center;gap:11px;padding:12px 13px;border-radius:12px;border:1.5px solid var(--border);background:var(--surface-2);cursor:pointer;text-align:left;transition:border-color .15s,background .15s,transform .12s}
.cvm .jm-cv:hover{border-color:var(--accent);transform:translateY(-1px)}
.cvm .jm-cv.on{border-color:var(--accent);background:var(--accent-wash)}
.cvm .jm-cv-ic{width:36px;height:36px;border-radius:9px;display:grid;place-items:center;background:var(--accent-wash);color:var(--accent);flex-shrink:0}
.cvm .jm-cv.on .jm-cv-ic{background:var(--accent);color:#fff}
.cvm .jm-cv-meta{display:flex;flex-direction:column;gap:2px;overflow:hidden;flex:1}
.cvm .jm-cv-t{font-size:13.5px;font-weight:600;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cvm .jm-cv-s{font-size:11.5px;color:var(--text-3);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cvm .jm-cv-chk{color:var(--accent);flex-shrink:0}
.cvm .zip-go{flex-shrink:0;white-space:nowrap}
.cvm .field label .opt{color:var(--text-3);font-weight:400;font-size:11px}
@media(max-width:560px){.cvm .zip-row{flex-wrap:wrap}.cvm .zip-cc{max-width:100%;flex:1}}
.cvm .chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:13px}
.cvm .chip{display:inline-flex;align-items:center;gap:7px;background:var(--surface-2);border:1px solid var(--border);padding:6px 11px;border-radius:99px;font-size:13px;font-weight:500}
.cvm .chip button{display:grid;place-items:center;color:var(--text-3)}
.cvm .chip button:hover{color:var(--err)}
.cvm .chip.empty{color:var(--text-3);font-style:italic;border-style:dashed}
.cvm .chip.sug{background:var(--accent-wash);border-color:#D5DCFF;border-style:dashed;color:var(--accent-ink);cursor:pointer}
.cvm .chip.sug:hover{background:#DEE4FF}

.cvm .ai-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--r-lg);padding:22px;margin-bottom:16px;position:relative;overflow:hidden}
.cvm .ai-card::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,var(--ai-1),var(--ai-2))}
.cvm .ai-h{display:flex;align-items:flex-start;gap:13px;margin-bottom:15px}
.cvm .ai-ic{width:40px;height:40px;border-radius:11px;flex-shrink:0;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,var(--ai-1),var(--ai-2));box-shadow:0 6px 16px -7px rgba(91,80,255,.7)}
.cvm .ai-t{font-size:15px;font-weight:600;letter-spacing:-0.01em}
.cvm .ai-d{font-size:12.5px;color:var(--text-2);margin-top:3px;line-height:1.5}
.cvm .ai-res{background:#F7F8FF;border:1px solid #E4E8FF;border-radius:11px;padding:15px;margin-top:14px;font-size:13.5px;line-height:1.6}
.cvm .ai-lbl{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--accent);margin-bottom:8px;display:flex;align-items:center;gap:6px}
.cvm .ai-err{background:var(--err-wash);color:var(--err);font-size:13px;padding:10px 13px;border-radius:10px;margin-top:13px;display:flex;gap:8px;align-items:center}

.cvm .build-foot{display:flex;align-items:center;justify-content:space-between;padding:14px 40px;border-top:1px solid var(--border);background:var(--surface);flex-shrink:0;position:relative;z-index:1}
.cvm .foot-meta{font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--text-3)}

/* preview screen (export) */
.cvm .pv-bar{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px 26px;background:var(--surface);border-bottom:1px solid var(--border);flex-wrap:wrap;flex-shrink:0}
.cvm .pv-actions{display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.cvm .shared-root{height:100vh;overflow-y:auto;background:var(--bg)}
.cvm .shared-bar{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px 5vw;background:var(--surface);border-bottom:1px solid var(--border);backdrop-filter:blur(10px)}
.cvm .shared-body{max-width:860px;margin:0 auto;padding:28px 20px 70px}
.cvm .shared-tag{display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:500;color:var(--accent-ink);background:var(--accent-wash);border:1px solid var(--border);padding:6px 13px;border-radius:99px;margin-bottom:18px}
.cvm .shared-cta{display:inline-flex;align-items:center;gap:8px;margin-top:26px;font-size:14px;font-weight:600;color:var(--accent-ink);background:var(--accent-wash);border:1px solid var(--border);padding:11px 18px;border-radius:11px;transition:transform .15s,border-color .15s}
.cvm .shared-cta:hover{transform:translateY(-2px);border-color:var(--accent)}
.cvm .cv-badge{display:inline-flex;align-items:center;gap:5px;font-size:10px;font-weight:600;letter-spacing:.03em;text-transform:uppercase;padding:3px 8px;border-radius:6px}
.cvm .cv-badge.draft{background:rgba(201,145,46,.14);color:#C9912E}
.cvm .cv-badge.shared{background:var(--accent-wash);color:var(--accent-ink)}
.cvm .pv-switch{display:flex;gap:5px;background:var(--surface-2);padding:4px;border-radius:10px}
.cvm .pv-switch button{padding:7px 13px;border-radius:7px;font-size:13px;font-weight:500;color:var(--text-2)}
.cvm .pv-switch button.on{background:var(--surface);color:var(--text);box-shadow:var(--sh-sm);font-weight:600}
.cvm .pv-stage{flex:1;overflow:auto;padding:36px 26px;display:flex;justify-content:center}

/* toast */
.cvm .toast{position:fixed;bottom:26px;left:50%;transform:translateX(-50%);background:var(--text);color:#fff;font-size:13.5px;font-weight:500;padding:12px 18px;border-radius:11px;box-shadow:var(--sh-lg);display:flex;align-items:center;gap:9px;z-index:50;animation:toast .3s ease}
@keyframes toast{from{opacity:0;transform:translate(-50%,12px)}to{opacity:1;transform:translate(-50%,0)}}

/* ════ CV SHEET TEMPLATES (theme-driven) ════ */
.cvm .cv-sheet{width:760px;min-height:1000px;background:#fff;color:#19191C;box-shadow:var(--sh-lg);border:1px solid var(--border);align-self:flex-start;--ca:#3B5BFF;--ca2:#6D5CFB;--cink:#19191C;--chf:'Space Grotesk',sans-serif}
.cvm .cv-sheet.hf-serif{--chf:'Fraunces',Georgia,serif}
.cvm .cv-sheet.hf-mono{--chf:'JetBrains Mono',monospace}
.cvm .cv-sheet.hf-sans{--chf:'Space Grotesk',sans-serif}
.cvm .cv-sheet h1,.cvm .cv-sheet h2,.cvm .cv-sheet h3,.cvm .cv-sheet p{margin:0}
.cvm .cv-empty{color:#bbb;font-style:italic;font-size:12.5px}
.cvm .cv-sheet .t-name{font-family:var(--chf)}
.cvm .cv-sheet.up .t-name{text-transform:uppercase;letter-spacing:.01em}

.cvm .t-simple{padding:54px 56px}
.cvm .t-simple .t-name{font-size:34px;font-weight:600;letter-spacing:-0.02em}
.cvm .t-simple .t-contact{font-size:12.5px;color:#56565C;margin-top:8px;display:flex;flex-wrap:wrap;gap:14px}
.cvm .t-simple .t-contact span{display:flex;align-items:center;gap:5px}
.cvm .t-simple .t-sec{margin-top:26px}
.cvm .t-simple .t-sec-h{font-family:var(--chf);font-size:12.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;border-bottom:1.5px solid var(--ca);padding-bottom:6px;margin-bottom:13px;color:var(--ca)}
.cvm .t-simple .t-item{margin-bottom:13px}
.cvm .t-simple .t-row{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
.cvm .t-when{flex-shrink:0}
.cvm .t-row>div{min-width:0}
.cvm .t-simple .t-role{font-weight:600;font-size:14px}
.cvm .t-simple .t-org{font-size:13px;color:#3a3a44}
.cvm .t-simple .t-when{font-family:'JetBrains Mono',monospace;font-size:10.5px;color:#8C8C92;white-space:nowrap}
.cvm .t-simple .t-desc{font-size:12.5px;color:#444;margin-top:5px;line-height:1.55}

.cvm .t-pro{display:grid;grid-template-columns:248px 1fr;min-height:1000px}
.cvm .t-pro .t-side{background:#F7F8FA;color:#3C3C44;padding:44px 28px;border-right:1px solid #EAEBEE}
.cvm .t-pro .t-photo{width:108px;height:108px;border-radius:12px;object-fit:cover;margin:0 auto 22px;display:block;border:1px solid #E2E4E8}
.cvm .t-pro .t-photo-ph{width:108px;height:108px;border-radius:12px;margin:0 auto 22px;background:#ECEEF1;display:grid;place-items:center;color:#A7ADB6}
.cvm .t-pro .t-side-h{font-family:var(--chf);font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--ca);font-weight:700;margin:22px 0 10px;padding-bottom:5px;border-bottom:1.5px solid var(--ca)}
.cvm .t-pro .t-side-h:first-of-type{margin-top:0}
.cvm .t-pro .t-side p,.cvm .t-pro .t-side li{font-size:12px;line-height:1.6;color:#54545C}
.cvm .t-pro .t-side .ct{display:flex;gap:8px;align-items:flex-start;margin-bottom:9px;word-break:break-word}
.cvm .t-pro .t-side .ct svg{flex-shrink:0;margin-top:2px;color:var(--ca)}
.cvm .t-pro .t-side ul{list-style:none}
.cvm .t-pro .t-side li{padding:4px 0;border-bottom:1px solid #EAEBEE}
.cvm .t-pro .t-main{padding:42px 38px}
.cvm .t-pro .t-name{font-size:31px;font-weight:600;letter-spacing:-0.02em}
.cvm .t-pro .t-title{color:var(--ca);font-weight:600;font-size:13.5px;margin-top:3px}
.cvm .t-pro .t-sec{margin-top:24px}
.cvm .t-pro .t-sec-h{font-family:var(--chf);font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#19191C;display:flex;align-items:center;gap:10px;margin-bottom:13px}
.cvm .t-pro .t-sec-h::after{content:'';flex:1;height:1.5px;background:#EAE9E4}
.cvm .t-pro .t-item{margin-bottom:14px}
.cvm .t-pro .t-row{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.cvm .t-pro .t-role{font-weight:600;font-size:13.5px}
.cvm .t-pro .t-org{font-size:12.5px;color:var(--ca)}
.cvm .t-pro .t-when{font-family:'JetBrains Mono',monospace;font-size:10px;color:#8C8C92}
.cvm .t-pro .t-desc{font-size:12px;color:#444;margin-top:5px;line-height:1.55}

.cvm .t-modern .t-banner{background:linear-gradient(120deg,var(--ca),var(--ca2));color:#fff;padding:40px 50px;display:flex;align-items:center;gap:24px}
.cvm .t-modern .t-photo{width:92px;height:92px;border-radius:50%;object-fit:cover;border:3px solid rgba(255,255,255,.4);flex-shrink:0}
.cvm .t-modern .t-photo-ph{width:92px;height:92px;border-radius:50%;background:rgba(255,255,255,.18);display:grid;place-items:center;flex-shrink:0}
.cvm .t-modern .t-name{font-size:32px;font-weight:600;letter-spacing:-0.02em}
.cvm .t-modern .t-title{font-size:14px;opacity:.92;margin-top:3px}
.cvm .t-modern .t-contact{display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:11px;font-size:12px;opacity:.92}
.cvm .t-modern .t-contact span{display:flex;align-items:center;gap:5px}
.cvm .t-modern .t-body{padding:34px 50px}
.cvm .t-modern .t-sec{margin-bottom:24px}
.cvm .t-modern .t-sec-h{font-family:var(--chf);display:inline-flex;align-items:center;gap:9px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--ca);margin-bottom:13px}
.cvm .t-modern .t-sec-h .dot{width:7px;height:7px;border-radius:50%;background:var(--ca2)}
.cvm .t-modern .t-item{padding-left:17px;border-left:2px solid #E8E8EC;margin-bottom:14px}
.cvm .t-modern .t-row{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.cvm .t-modern .t-role{font-weight:600;font-size:14px}
.cvm .t-modern .t-org{font-size:12.5px;color:var(--ca)}
.cvm .t-modern .t-when{font-family:'JetBrains Mono',monospace;font-size:10px;color:#8C8C92}
.cvm .t-modern .t-desc{font-size:12.5px;color:#444;margin-top:5px;line-height:1.55}
/* refined professional polish (BetterCV-style) */
.cvm .cv-sheet .t-when{font-family:'Inter',-apple-system,sans-serif;font-weight:500;font-size:11px;color:#8A8A90;letter-spacing:0}
.cvm .cv-sheet .t-desc{color:#3F3F46}
.cvm .t-simple .t-name,.cvm .t-pro .t-name,.cvm .t-modern .t-name{letter-spacing:-0.015em}
.cvm .t-modern .t-banner{padding:36px 50px}
.cvm .t-modern .t-tags{display:flex;flex-wrap:wrap;gap:7px}
.cvm .t-modern .t-tag{background:#F1F1F4;color:var(--ca);font-size:11.5px;font-weight:500;padding:5px 10px;border-radius:7px}

/* template customizer + job match */
.cvm .seg{display:inline-flex;background:var(--surface-2);padding:4px;border-radius:10px;gap:4px;flex-wrap:wrap}
.cvm .seg button{padding:8px 13px;border-radius:7px;font-size:13px;font-weight:500;color:var(--text-2)}
.cvm .seg button.on{background:var(--surface);color:var(--text);box-shadow:var(--sh-sm);font-weight:600}
.cvm .swatches{display:flex;flex-wrap:wrap;gap:9px}
.cvm .swatch{width:34px;height:34px;border-radius:9px;border:2px solid transparent;cursor:pointer;position:relative;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.cvm .swatch.on{border-color:var(--text);box-shadow:0 0 0 3px var(--accent-wash)}
.cvm .toggle-row{display:flex;align-items:center;justify-content:space-between;padding:11px 0;border-bottom:1px solid var(--border)}
.cvm .toggle-row:last-child{border-bottom:none}
.cvm .toggle-row .tl{font-size:13.5px;font-weight:500}
.cvm .switch{width:42px;height:24px;border-radius:99px;background:var(--border-2);position:relative;transition:background .15s;flex-shrink:0}
.cvm .switch.on{background:var(--accent)}
.cvm .switch::after{content:'';position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .15s;box-shadow:var(--sh-sm)}
.cvm .switch.on::after{transform:translateX(18px)}

.cvm .drop{border:1.5px dashed var(--border-2);border-radius:var(--r-lg);background:var(--surface);padding:38px 24px;text-align:center;transition:border-color .15s,background .15s;cursor:pointer}
.cvm .drop:hover,.cvm .drop.over{border-color:var(--accent);background:var(--accent-wash)}
.cvm .drop .di{width:52px;height:52px;border-radius:14px;background:var(--accent-wash);color:var(--accent);display:grid;place-items:center;margin:0 auto 14px}
.cvm .drop h3{font-size:15px;font-weight:600}
.cvm .drop p{font-size:13px;color:var(--text-3);margin-top:5px}
.cvm .file-pill{display:inline-flex;align-items:center;gap:9px;background:var(--surface-2);border:1px solid var(--border);border-radius:10px;padding:9px 13px;font-size:13px;font-weight:500;margin-top:14px}
.cvm .file-pill button{color:var(--text-3)}.cvm .file-pill button:hover{color:var(--err)}
.cvm .job-summary{background:linear-gradient(135deg,#F7F8FF,#EEF0FF);border:1px solid #E0E5FF;border-radius:var(--r-lg);padding:18px 20px;margin-bottom:20px;font-size:14px;color:var(--text);display:flex;gap:12px;align-items:flex-start}
.cvm .job-summary .js-ic{width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,var(--ai-1),var(--ai-2));color:#fff;display:grid;place-items:center;flex-shrink:0}
.cvm .job-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--r-lg);padding:20px;margin-bottom:14px;transition:box-shadow .2s,border-color .15s}
.cvm .job-card:hover{box-shadow:var(--sh);border-color:var(--border-2)}
.cvm .job-top{display:flex;align-items:flex-start;justify-content:space-between;gap:14px}
.cvm .job-title{font-size:16px;font-weight:600;letter-spacing:-0.01em;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.cvm .lvl-pill{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.05em;text-transform:uppercase;background:var(--accent-wash);color:var(--accent-ink);padding:3px 8px;border-radius:6px}
.cvm .fit-pill{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--ok);background:var(--ok-wash);padding:5px 10px;border-radius:8px;flex-shrink:0}
.cvm .job-why{font-size:13px;color:var(--text-2);margin-top:8px;line-height:1.5}
.cvm .job-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:16px}
.cvm .job-grid .jg-l{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:var(--text-3);margin-bottom:7px;display:flex;align-items:center;gap:6px}
.cvm .mini-chip{display:inline-block;background:var(--surface-2);border:1px solid var(--border);font-size:11.5px;padding:4px 9px;border-radius:7px;margin:0 6px 6px 0}
.cvm .mini-chip.apply{background:var(--accent-wash);border-color:#D5DCFF;color:var(--accent-ink);font-weight:500}
@media (max-width:760px){.cvm .job-grid{grid-template-columns:1fr}}

/* ── AUTH ── */
.cvm.auth-root{overflow:auto}
.cvm .auth{min-height:100vh;display:grid;grid-template-columns:1.05fr 1fr}
.cvm .auth-brand{background:var(--sidebar);color:#fff;padding:52px;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between}
.cvm .auth-brand::before{content:'';position:absolute;width:520px;height:520px;right:-180px;top:-140px;border-radius:50%;background:radial-gradient(circle,rgba(91,80,255,.4),transparent 62%)}
.cvm .auth-brand::after{content:'';position:absolute;width:360px;height:360px;left:-140px;bottom:-160px;border-radius:50%;background:radial-gradient(circle,rgba(59,91,255,.22),transparent 65%)}
.cvm .auth-hero{position:relative;z-index:1}
.cvm .auth-hero h1{font-family:'Space Grotesk',sans-serif;font-size:42px;line-height:1.06;font-weight:600;letter-spacing:-0.03em}
.cvm .auth-hero h1 em{font-style:normal;color:#9DA8FF}
.cvm .auth-hero p{color:#A9A9B2;font-size:15px;margin-top:18px;max-width:380px;line-height:1.6}
.cvm .auth-points{position:relative;z-index:1;display:flex;flex-direction:column;gap:13px;margin-top:30px}
.cvm .auth-point{display:flex;align-items:center;gap:11px;font-size:13.5px;color:#D2D2D8}
.cvm .auth-point .pk{width:24px;height:24px;border-radius:7px;background:rgba(157,168,255,.16);color:#9DA8FF;display:grid;place-items:center;flex-shrink:0}
.cvm .auth-meta{position:relative;z-index:1;font-family:'JetBrains Mono',monospace;font-size:11px;color:#6E6E76}
.cvm .auth-pane{background:var(--bg);display:grid;place-items:center;padding:40px 28px}
.cvm .auth-card{width:100%;max-width:392px}
.cvm .auth-card .eyebrow{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.cvm .auth-card h2{font-family:'Space Grotesk',sans-serif;font-size:27px;font-weight:600;letter-spacing:-0.02em}
.cvm .auth-card .sub{color:var(--text-2);font-size:14px;margin-top:6px;margin-bottom:26px}
.cvm .auth-fields{display:flex;flex-direction:column;gap:14px}
.cvm .auth-foot{margin-top:20px;text-align:center;font-size:13.5px;color:var(--text-2)}
.cvm .auth-foot button{color:var(--accent);font-weight:600}
.cvm .auth-foot button:hover{text-decoration:underline}
.cvm .form-err{display:flex;align-items:center;gap:8px;background:var(--err-wash);color:var(--err);font-size:13px;padding:10px 13px;border-radius:10px}

/* 3D logo */
.cvm .logo3d{width:100%;cursor:grab;touch-action:none;overflow:hidden}
.cvm .logo3d:active{cursor:grabbing}
.cvm .logo3d canvas{display:block;margin:0 auto}
.cvm .logo3d-fallback{display:flex;justify-content:center;align-items:center}
.cvm .auth-stage{display:flex;flex-direction:column;gap:4px;position:relative;z-index:1}
.cvm .brand-badge{background-size:175% 175%}
@keyframes badgeflow{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
.cvm .dash-hero.hero-row{display:flex;align-items:center;justify-content:space-between;gap:28px}
.cvm .dh-text{position:relative;z-index:1}
.cvm .dh-logo{width:212px;flex-shrink:0;position:relative;z-index:1}
@media (max-width:760px){.cvm .dh-logo{display:none}}

@media (max-width:1180px){
  .cvm .build{grid-template-columns:1fr;display:flex;flex-direction:column}
  .cvm .form-col{flex:1 1 auto;min-height:0}
  .cvm .live-col{display:flex;border-left:none;border-top:1px solid var(--border);height:44vh;flex-shrink:0}
  .cvm .live-head{padding:9px 16px}
  .cvm .live-frame{padding:14px 0 22px}
}
.cvm .mobile-nav{display:none}
.cvm .brand-badge.sm{width:26px;height:26px;font-size:12px;border-radius:7px}
@media (max-width:900px){
  .cvm .shell{grid-template-columns:1fr}
  .cvm .sidebar{display:none}
  .cvm .mobile-nav{display:flex;flex-direction:column;gap:10px;position:sticky;top:0;z-index:30;background:rgba(10,10,18,.92);backdrop-filter:blur(12px);border-bottom:1px solid var(--border);padding:12px 16px}
  .cvm .mnav-brand{display:flex;align-items:center;gap:9px;font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:15px;color:var(--text)}
  .cvm .mnav-items{display:flex;gap:8px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}
  .cvm .mnav-items::-webkit-scrollbar{display:none}
  .cvm .mnav-b{flex:0 0 auto;display:inline-flex;align-items:center;gap:7px;padding:9px 13px;border-radius:10px;font-size:13px;font-weight:500;color:var(--text-2);background:var(--surface-2);border:1px solid var(--border);white-space:nowrap}
  .cvm .mnav-b.on{color:#fff;background:linear-gradient(135deg,var(--ai-1),var(--ai-2));border-color:transparent}
  .cvm .auth{grid-template-columns:1fr}.cvm .auth-brand{display:none}
  .cvm .pad{padding:22px 18px}.cvm .form-col{padding:24px 18px}
  .cvm .grid2{grid-template-columns:1fr}
  .cvm .t-pro{grid-template-columns:1fr}
}
@media print{
  body *{visibility:hidden!important}
  .live-col,.live-col *{visibility:hidden!important}
  .cv-export,.cv-export *{visibility:visible!important}
  .cv-export{position:absolute!important;left:0;top:0;width:100%!important}
  .cv-export .cv-sheet{box-shadow:none!important;border:none!important;width:100%!important}
}
/* ════════ BLOCKCHAIN THEME + ANIMATIONS ════════ */
.cvm{
  --bg:#070710;--surface:#10101C;--surface-2:#0B0B15;--surface-3:#191926;
  --sidebar:#08080F;--sidebar-2:#15151F;--sidebar-line:#23233A;
  --border:#1E1E30;--border-2:#2C2C46;
  --text:#ECECF6;--text-2:#A6A6C2;--text-3:#6E6E8C;
  --accent:#7C5CFF;--accent-d:#6A45F0;--accent-wash:rgba(124,92,255,.14);--accent-ink:#C9BBFF;
  --ai-1:#A855F7;--ai-2:#22D3EE;
  --ok:#34F5C5;--ok-wash:rgba(52,245,197,.13);--err:#FF6B81;--err-wash:rgba(255,107,129,.13);
  --ring-track:#23233A;
  --sh-sm:0 1px 2px rgba(0,0,0,.5);--sh:0 10px 34px -14px rgba(0,0,0,.7);--sh-lg:0 30px 70px -26px rgba(0,0,0,.8);
  position:relative;
}
.cvm::before{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;
  background:radial-gradient(38% 48% at 14% 8%,rgba(124,92,255,.22),transparent 60%),radial-gradient(34% 44% at 86% 12%,rgba(34,211,238,.16),transparent 60%),radial-gradient(44% 52% at 78% 92%,rgba(168,85,247,.18),transparent 62%),radial-gradient(40% 40% at 28% 82%,rgba(52,245,197,.10),transparent 60%);
  animation:auroraIn 1.4s ease both}
.cvm::after{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;
  background-image:linear-gradient(rgba(124,92,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(124,92,255,.06) 1px,transparent 1px);background-size:48px 48px;
  -webkit-mask-image:radial-gradient(circle at 50% 35%,#000,transparent 78%);mask-image:radial-gradient(circle at 50% 35%,#000,transparent 78%);
  animation:gridIn 1.6s ease .15s both}
.cvm .shell,.cvm .auth{position:relative;z-index:1}
@keyframes auroraIn{from{opacity:0}to{opacity:1}}
@keyframes gridIn{from{opacity:0}to{opacity:1}}
@keyframes badgeIn{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes glowSweep{from{transform:rotate(-150deg);opacity:0}to{transform:rotate(0deg);opacity:1}}

/* glassy chrome */
.cvm .topbar,.cvm .stepper,.cvm .pv-bar,.cvm .live-head,.cvm .build-foot{background:rgba(15,15,26,.72);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.cvm .sidebar{background:linear-gradient(180deg,#0B0B16,#08080F);border-right:1px solid var(--sidebar-line)}
.cvm .card,.cvm .cv-card,.cvm .ai-card,.cvm .job-card,.cvm .tpl-card,.cvm .new-card,.cvm .empty,.cvm .dash-hero{background:linear-gradient(180deg,rgba(23,23,38,.66),rgba(13,13,22,.66));backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.cvm .auth-pane{background:transparent}
.cvm .auth-card{background:linear-gradient(180deg,rgba(23,23,38,.8),rgba(13,13,22,.8));backdrop-filter:blur(16px);border:1px solid var(--border);border-radius:18px;padding:30px}
@media(max-width:900px){.cvm .auth-card{padding:24px}}

/* neon text + brand glow */
.cvm .dash-hero h1,.cvm .auth-hero h1,.cvm .empty h3,.cvm .drop h3{background:linear-gradient(100deg,#FFFFFF,#C9BBFF 36%,#7FE9FF 70%,#7CFFD8);-webkit-background-clip:text;background-clip:text;color:transparent;background-size:100%}
.cvm .auth-hero h1 em{-webkit-text-fill-color:#22D3EE;color:#22D3EE}
.cvm .brand-badge{animation:badgeIn .8s cubic-bezier(.2,.8,.3,1) both, badgeShift 5s ease-in-out 1s infinite;background-size:220% 220%;box-shadow:0 0 22px -6px rgba(124,92,255,.55);position:relative;overflow:hidden}
.cvm .brand-badge::after{content:'';position:absolute;inset:0;background:linear-gradient(120deg,transparent 32%,rgba(255,255,255,.5),transparent 68%);background-size:260% 100%;animation:badgeShine 4.8s ease-in-out 1.2s infinite;pointer-events:none}
@keyframes badgeShift{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@keyframes badgeShine{0%{background-position:210% 0}55%,100%{background-position:-130% 0}}
.cvm .brand-name,.cvm .tb-title{color:#fff}
.cvm .user-chip .ava,.cvm .ava{background:linear-gradient(135deg,#A855F7,#22D3EE)}

/* buttons + active states */
.cvm .btn-pri{box-shadow:0 6px 26px -8px rgba(124,92,255,.75)}
.cvm .btn-pri:hover{box-shadow:0 10px 34px -8px rgba(124,92,255,.95)}
.cvm .btn-dark{background:var(--accent);color:#fff}
.cvm .st-btn.on{background:linear-gradient(135deg,#A855F7,#6D5CFB);color:#fff;box-shadow:0 4px 18px -6px rgba(124,92,255,.8)}
.cvm .nav-item.on{background:linear-gradient(90deg,rgba(124,92,255,.2),rgba(34,211,238,.05));box-shadow:inset 2px 0 0 var(--accent),0 0 22px -10px rgba(124,92,255,.7)}
.cvm .nav-item .cnt{background:rgba(124,92,255,.2);color:var(--accent-ink)}

/* rotating neon border */
.cvm .glowring{position:relative}
.cvm .glowring::after{content:'';position:absolute;inset:-1.5px;border-radius:inherit;padding:1.5px;background:conic-gradient(from 0deg,#A855F7,#22D3EE,#34F5C5,#A855F7);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:glowSweep 1.1s ease-out both;pointer-events:none}

/* hover glows */
.cvm .cv-card:hover,.cvm .tpl-card:hover{border-color:rgba(124,92,255,.45);box-shadow:0 16px 46px -18px rgba(124,92,255,.55)}
.cvm .job-card:hover{border-color:rgba(124,92,255,.4);box-shadow:0 14px 40px -18px rgba(124,92,255,.5)}
.cvm .new-card:hover{border-color:var(--accent);background:rgba(124,92,255,.1);color:var(--accent-ink)}
.cvm .dh-logo{}
.cvm .dash-hero::after{background:radial-gradient(circle,rgba(124,92,255,.2),transparent 65%)}
.cvm .auth-brand::before{background:radial-gradient(circle,rgba(124,92,255,.5),transparent 62%)}
.cvm .auth-brand::after{background:radial-gradient(circle,rgba(34,211,238,.34),transparent 65%)}
.cvm .auth-point .pk{background:rgba(124,92,255,.18);color:#9DCBFF}

/* fix previously-light surfaces for dark theme */
.cvm .ai-res{background:rgba(124,92,255,.08);border-color:rgba(124,92,255,.22);color:var(--text)}
.cvm .ai-res .ai-lbl{color:var(--accent-ink)}
.cvm .ai-res .textarea{background:var(--surface-2)!important;color:var(--text)}
.cvm .job-summary{background:linear-gradient(135deg,rgba(168,85,247,.14),rgba(34,211,238,.1));border-color:rgba(124,92,255,.28);color:var(--text)}
.cvm .chip.sug{border-color:rgba(124,92,255,.32);color:var(--accent-ink)}
.cvm .mini-chip.apply{border-color:rgba(124,92,255,.32);color:var(--accent-ink)}
.cvm .seg button.on,.cvm .pv-switch button.on{background:var(--surface-3);color:var(--text)}
.cvm .toast{background:var(--surface-3);border:1px solid var(--border-2);color:var(--text)}

/* rights credit */
.cvm .credit{font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:.05em;color:var(--text-3);text-align:center;padding:13px 4px 5px;margin-top:10px;line-height:1.5;display:flex;flex-direction:column;align-items:center;gap:4px;border-top:1px solid var(--sidebar-line)}
.cvm .credit-by{text-transform:uppercase;letter-spacing:.16em;opacity:.7}
.cvm .credit-copy{font-size:8px;letter-spacing:.1em;opacity:.45;margin-top:1px}
.cvm .credit b{color:var(--accent-ink);font-weight:500}
@keyframes creditFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes nameGrad{0%{background-position:0% 50%}100%{background-position:200% 50%}}
.cvm .credit-fixed{position:fixed;left:16px;bottom:14px;z-index:40;font-family:'JetBrains Mono',monospace;color:var(--text-3);background:rgba(13,13,22,.6);backdrop-filter:blur(10px);border:1px solid var(--border);padding:7px 15px;border-radius:99px;display:flex;align-items:center;gap:9px;box-shadow:0 8px 26px -12px rgba(0,0,0,.85);pointer-events:none;animation:creditFloat 4.5s ease-in-out infinite}
.cvm .credit-by{font-size:9px;text-transform:uppercase;letter-spacing:.16em;opacity:.6}
.cvm .credit-name{position:relative;font-family:'Space Grotesk',sans-serif;font-style:italic;font-weight:700;font-size:13px;letter-spacing:.005em;padding-bottom:3px;background:linear-gradient(90deg,#8B5CFF,#22E3E3,#A855F7,#8B5CFF);background-size:300% auto;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:nameGrad 4s linear infinite}
.cvm .credit-name::after{content:'';position:absolute;left:0;bottom:0;height:1.5px;width:100%;border-radius:2px;background:linear-gradient(90deg,#8B5CFF,#22E3E3);transform-origin:left;animation:underline 3.4s ease-in-out infinite}
@keyframes underline{0%,100%{transform:scaleX(.18);opacity:.45}50%{transform:scaleX(1);opacity:1}}
.cvm .credit-fixed .dotpulse{width:6px;height:6px;border-radius:50%;background:#34F5C5;box-shadow:0 0 9px #34F5C5;flex-shrink:0}
@media(min-width:901px){.cvm .credit-fixed{display:none}}
@media(max-width:760px){.cvm .credit-fixed{padding:6px 12px}.cvm .credit-name{font-size:12px}}

/* auth security */
.cvm .pw-wrap{position:relative}
.cvm .pw-wrap .pw-toggle{position:absolute;right:8px;top:50%;transform:translateY(-50%);color:var(--text-3);width:30px;height:30px;display:grid;place-items:center;border-radius:7px}
.cvm .pw-wrap .pw-toggle:hover{color:var(--text)}
.cvm .pw-wrap .input{padding-right:42px}
.cvm .strength{display:flex;gap:5px;margin-top:9px}
.cvm .strength .bar{flex:1;height:5px;border-radius:99px;background:var(--surface-3);transition:background .25s}
.cvm .strength .bar.on1{background:#FF6B81}.cvm .strength .bar.on2{background:#F2A35C}.cvm .strength .bar.on3{background:#E8C84B}.cvm .strength .bar.on4{background:#34F5C5}
.cvm .strength-lbl{font-size:11px;margin-top:6px;font-family:'JetBrains Mono',monospace;letter-spacing:.04em}
.cvm .pw-rules{display:grid;grid-template-columns:1fr 1fr;gap:5px 12px;margin-top:11px}
.cvm .pw-rule{display:flex;align-items:center;gap:7px;font-size:11.5px;color:var(--text-3)}
.cvm .pw-rule.ok{color:var(--ok)}
.cvm .pw-rule .rb{width:14px;height:14px;border-radius:50%;display:grid;place-items:center;background:var(--surface-3);color:var(--text-3);flex-shrink:0}
.cvm .pw-rule.ok .rb{background:rgba(52,245,197,.18);color:var(--ok)}
.cvm .caps-warn{display:flex;align-items:center;gap:7px;font-size:11.5px;color:#E8C84B;margin-top:7px}
.cvm .captcha{display:flex;align-items:center;gap:10px;background:var(--surface-2);border:1px solid var(--border);border-radius:10px;padding:9px 11px}
.cvm .captcha .q{font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:600;color:var(--text);letter-spacing:.06em;user-select:none}
.cvm .captcha .input{height:36px;max-width:84px}
.cvm .captcha .reload{color:var(--text-3);width:30px;height:30px;display:grid;place-items:center;border-radius:7px;margin-left:auto}
.cvm .captcha .reload:hover{color:var(--accent)}
.cvm .terms{display:flex;align-items:flex-start;gap:9px;font-size:12.5px;color:var(--text-2);cursor:pointer;line-height:1.5}
.cvm .cb{width:18px;height:18px;border-radius:5px;border:1.5px solid var(--border-2);flex-shrink:0;display:grid;place-items:center;margin-top:1px;transition:background .15s,border-color .15s}
.cvm .cb.on{background:var(--accent);border-color:var(--accent);color:#fff}
.cvm .terms a,.cvm .terms b{color:var(--accent-ink);font-weight:500}
.cvm .lock-note{display:flex;align-items:center;gap:8px;background:var(--err-wash);color:var(--err);font-size:12.5px;padding:9px 12px;border-radius:10px}
.cvm .sec-badge{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-family:'JetBrains Mono',monospace;color:var(--ok);background:rgba(52,245,197,.1);border:1px solid rgba(52,245,197,.25);padding:5px 10px;border-radius:99px;margin-top:14px}

/* AI build + advanced cards */
.cvm .tone-grid,.cvm .tpl-pills{display:flex;flex-wrap:wrap;gap:8px}
.cvm .tone-grid button,.cvm .tpl-pills button{display:inline-flex;align-items:center;gap:7px;padding:9px 13px;border-radius:9px;border:1px solid var(--border-2);font-size:13px;font-weight:500;color:var(--text-2);background:var(--surface-2)}
.cvm .tone-grid button.on,.cvm .tpl-pills button.on{border-color:var(--accent);color:var(--text);background:rgba(124,92,255,.12)}
.cvm .tpl-pills button .sw{width:12px;height:12px;border-radius:3px}
.cvm .score-head{display:flex;align-items:center;gap:16px;margin-bottom:16px}
.cvm .score-big{font-family:'Space Grotesk',sans-serif;font-size:34px;font-weight:700;line-height:1}
.cvm .bd-row{margin-bottom:10px}
.cvm .bd-top{display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px}
.cvm .bd-top .v{font-family:'JetBrains Mono',monospace;color:var(--text-2)}
.cvm .bd-bar{height:6px;border-radius:99px;background:var(--surface-3);overflow:hidden}
.cvm .bd-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,#A855F7,#22D3EE);transition:width .6s ease}
.cvm .fix-list{list-style:none;margin-top:8px}
.cvm .fix-list li{display:flex;gap:9px;align-items:flex-start;font-size:13px;color:var(--text-2);padding:6px 0;line-height:1.5}
.cvm .fix-list li svg{flex-shrink:0;margin-top:2px;color:var(--accent)}

/* dashboard staggered reveal */
@keyframes riseIn{from{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}
.cvm .reveal{animation:riseIn .58s cubic-bezier(.16,.84,.34,1) both}

/* animated rights box */
@keyframes creditSheen{0%{background-position:-130% 0}55%,100%{background-position:230% 0}}
@keyframes creditDot{0%,100%{box-shadow:0 0 5px #34F5C5;opacity:.65}50%{box-shadow:0 0 13px #34F5C5;opacity:1}}
.cvm .credit-fixed{overflow:hidden}
.cvm .credit-fixed::before{content:'';position:absolute;inset:0;border-radius:inherit;background:linear-gradient(110deg,transparent 32%,rgba(124,92,255,.35),rgba(34,211,238,.3),transparent 68%);background-size:220% 100%;animation:creditSheen 4.8s ease-in-out infinite;pointer-events:none}
.cvm .credit-fixed > *{position:relative;z-index:1}
.cvm .credit-fixed .dotpulse{animation:creditDot 2.2s ease-in-out infinite}

/* inline AI suggest */
.cvm .ai-suggest{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 11px;border-radius:8px;font-size:12px;font-weight:600;color:#fff;background:linear-gradient(135deg,var(--ai-1),var(--ai-2));box-shadow:0 4px 14px -6px rgba(91,80,255,.6);margin-top:9px}
.cvm .ai-suggest:disabled{opacity:.6}
.cvm .ai-hint{font-size:11px;color:var(--text-3);margin-top:6px;display:flex;align-items:center;gap:6px}
.cvm .ai-suggest-err{font-size:11.5px;color:var(--err);margin-top:7px}

/* live job search links */
.cvm .job-links{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;padding-top:14px;border-top:1px solid var(--border)}
.cvm .job-links-l{width:100%;font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:var(--text-3);margin-bottom:2px;display:flex;align-items:center;gap:6px}
.cvm .job-link{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 12px;border-radius:9px;font-size:12.5px;font-weight:600;border:1px solid var(--border-2);color:var(--text);background:var(--surface-2);transition:border-color .15s,background .15s,color .15s}
.cvm .job-link:hover{border-color:var(--accent);background:rgba(124,92,255,.12);color:var(--accent-ink)}

/* guide chips */
.cvm .guide-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
.cvm .guide-chip{display:inline-flex;align-items:center;gap:7px;padding:8px 12px;border-radius:99px;font-size:12.5px;border:1px dashed var(--border-2);color:var(--text-2);background:var(--surface-2)}
.cvm .guide-chip:hover{border-color:var(--accent);color:var(--accent-ink);background:rgba(124,92,255,.1)}

/* AI smart-field suggestions */
.cvm .smart-sug{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:7px;font-size:11px;color:var(--text-3)}
.cvm .smart-sug > svg{color:var(--accent);flex-shrink:0}
.cvm .smart-chip{font-size:12px;font-weight:500;padding:5px 10px;border-radius:7px;background:rgba(124,92,255,.12);border:1px solid rgba(124,92,255,.28);color:var(--accent-ink)}
.cvm .smart-chip:hover{background:rgba(124,92,255,.22)}
.cvm .link-forgot{align-self:flex-start;background:none;border:none;color:var(--accent-ink);font-size:12.5px;font-weight:500;cursor:pointer;padding:2px 0;display:inline-flex;align-items:center;gap:5px}
.cvm .link-forgot:hover{text-decoration:underline}
.cvm .link-forgot.center{align-self:center;margin-top:12px;color:var(--text-2)}
.cvm .reset-ok{display:flex;gap:9px;align-items:flex-start;font-size:13.5px;line-height:1.55;color:var(--text);background:rgba(52,245,197,.08);border:1px solid rgba(52,245,197,.25);border-radius:12px;padding:14px 16px}
.cvm .reset-ok svg{color:#34F5C5;flex-shrink:0;margin-top:1px}

@media (prefers-reduced-motion:reduce){.cvm *,.cvm *::before,.cvm *::after,.cvm::before,.cvm::after{animation:none!important;transition:none!important}}

/* ════════ MOBILE RESPONSIVE REFINEMENTS ════════ */
/* tablets / large phones */
@media (max-width:760px){
  .cvm .land{padding:0 18px 50px}
  .cvm .ltpls{grid-template-columns:repeat(3,1fr)}
  .cvm .lfinal-card{padding:46px 22px}
  .cvm .topbar{padding:0 18px}
  .cvm .stepper{padding:13px 16px}
  .cvm .build-foot{padding:13px 18px}
  .cvm .pv-bar{padding:12px 16px}
  .cvm .pv-stage{padding:24px 14px}
  .cvm .shared-body{padding:24px 14px 60px}
}
/* phones */
@media (max-width:640px){
  /* landing */
  .cvm .land{padding:0 15px 44px}
  .cvm .lnav{padding:13px 0}
  .cvm .lnav-brand{font-size:15px;gap:8px}
  .cvm .lnav-act{gap:7px}
  .cvm .lnav-act .btn{height:38px;padding:0 12px;font-size:13px}
  .cvm .lhero{padding:12px 0;gap:20px}
  .cvm .lhero-r{min-height:200px}
  .cvm .lsub{font-size:15px}
  .cvm .lcta{gap:10px}
  .cvm .lcta .btn.lg{height:46px;font-size:14px;flex:1 1 100%}
  .cvm .ltrust{justify-content:center;text-align:center}
  .cvm .lstats{grid-template-columns:repeat(2,1fr);gap:12px;padding:18px}
  .cvm .lstat-n{font-size:22px}
  .cvm .lsec{padding:46px 0 10px}
  .cvm .ltpls{grid-template-columns:repeat(2,1fr);gap:12px}
  .cvm .lfinal{padding:50px 0 22px}
  .cvm .lfinal-card{padding:38px 20px}
  /* app chrome */
  .cvm .topbar{height:auto;min-height:56px;padding:11px 15px;flex-wrap:wrap;gap:10px}
  .cvm .tb-title{font-size:16px}
  .cvm .tb-title small{font-size:11px}
  .cvm .pad{padding:18px 14px}
  .cvm .form-col{padding:20px 14px}
  .cvm .build-foot{padding:12px 15px}
  .cvm .stepper{padding:12px 14px}
  /* dashboard */
  .cvm .dash-hero{padding:20px 18px}
  .cvm .dash-hero h1{font-size:21px}
  .cvm .cv-grid{grid-template-columns:1fr}
  .cvm .new-card{min-height:180px}
  /* templates gallery */
  .cvm .tpl-grid{grid-template-columns:1fr}
  /* builder */
  .cvm .step-head h2{font-size:22px}
  .cvm .card{padding:16px}
  .cvm .ai-card{padding:18px}
  .cvm .seg,.cvm .pv-switch,.cvm .swatches{flex-wrap:wrap}
  /* preview / export bar + shared bar */
  .cvm .pv-bar{padding:11px 14px;gap:10px}
  .cvm .pv-actions{gap:8px}
  .cvm .pv-stage{padding:18px 10px}
  .cvm .shared-bar{padding:11px 16px;gap:10px}
  .cvm .shared-body{padding:20px 10px 50px}
  /* auth */
  .cvm .auth-pane{padding:28px 16px}
  .cvm .auth-hero h1{font-size:32px}
  /* CV sheet — scale the fixed 760px A4 page to fit the viewport (screen only, never print) */
  @media screen{
    .cvm .pv-stage .cv-sheet,.cvm .shared-body .cv-sheet{zoom:.46}
    .cvm .live-frame .cv-sheet{zoom:.42}
  }
}
/* small phones */
@media (max-width:430px){
  .cvm .lh1{font-size:32px}
  .cvm .ltpls{grid-template-columns:repeat(2,1fr)}
  .cvm .lstats{padding:16px}
  .cvm .lnav-act .btn{padding:0 11px}
  .cvm .pw-rules{grid-template-columns:1fr}
  .cvm .auth-hero h1{font-size:28px}
  @media screen{
    .cvm .pv-stage .cv-sheet,.cvm .shared-body .cv-sheet{zoom:.4}
    .cvm .live-frame .cv-sheet{zoom:.36}
  }
}
`;

/* ───── AI helper ───── */
function safeJson(text) {
  let s = text.replace(/```json|```/g, "").trim();
  try { return JSON.parse(s); } catch (_) {}
  const starts = ["{", "["].map((c) => s.indexOf(c)).filter((i) => i >= 0);
  const a = starts.length ? Math.min(...starts) : -1;
  const b = Math.max(s.lastIndexOf("}"), s.lastIndexOf("]"));
  if (a >= 0 && b > a) { try { return JSON.parse(s.slice(a, b + 1)); } catch (_) {} }
  throw new Error("bad-json");
}
// The one place the AI model id lives. Change it here if your key needs a different model.
const AI_MODEL = "claude-sonnet-4-6";

// Turns a thrown error into a readable, user-facing string (real server message when we have one).
function aiErr(e, fallback) {
  const m = e && e.message ? String(e.message) : "";
  if (!m || m === "failed") return fallback;
  if (m === "bad-json") return "The AI response couldn't be read. Please try again.";
  return m;
}

// Shared core: POST to the serverless proxy, surface the real upstream error instead of a generic "failed".
async function postClaude(messages, { json = false, maxTokens = 1024 } = {}) {
  console.log("[AI] request", { model: AI_MODEL, maxTokens });
  let res;
  try {
    res = await fetch("/api/anthropic", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: AI_MODEL, max_tokens: maxTokens, messages }),
    });
  } catch (e) {
    console.error("[AI] network error", e);
    throw new Error("Can't reach the AI server. Start it with `vercel dev --listen 3001` (see README).");
  }

  const bodyText = await res.text();
  let data = null;
  try { data = JSON.parse(bodyText); } catch (_) {}

  if (!res.ok) {
    const m = data && (data.error?.message || data.error || data.message);
    const msg = (typeof m === "string" && m) || bodyText || `Request failed (HTTP ${res.status})`;
    console.error("[AI] error response", res.status, msg);
    throw new Error(msg);
  }

  const text = ((data && data.content) || []).filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
  if (!text) {
    console.error("[AI] empty response", data);
    throw new Error("The AI returned an empty response. Please try again.");
  }
  console.log("[AI] ok", text.slice(0, 80));
  return json ? safeJson(text) : text;
}
async function callClaude(prompt, opts = {}) {
  return postClaude([{ role: "user", content: prompt }], opts);
}
async function callClaudeContent(content, opts = {}) {
  return postClaude([{ role: "user", content }], opts);
}
const fileToB64 = (file) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1]); r.onerror = rej; r.readAsDataURL(file); });
/* ───── pure-JS PDF export (no library, no print - works everywhere) ───── */
function cvToPdfBlob(d) {
  const p = d.personal || {};
  const PW = 595.28, PH = 841.89, M = 54;
  const maxW = PW - M * 2;
  const ACC = [0.23, 0.36, 1.0];
  let y = PH - M;
  const pages = []; let ops = [];

  const ascii = (s) => String(s == null ? "" : s)
    .normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u2018\u2019\u201A]/g, "'").replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-").replace(/[\u2022]/g, "-").replace(/\u2026/g, "...")
    .replace(/[^\x20-\x7E]/g, "");
  const esc = (s) => ascii(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  const wid = (t, sz, b) => ascii(t).length * sz * (b ? 0.55 : 0.5);
  const newPage = () => { if (ops.length) pages.push(ops.join("\n")); ops = []; y = PH - M; };
  const ensure = (h) => { if (y - h < M) newPage(); };
  const wrap = (t, sz, b) => {
    const words = ascii(t).split(/\s+/).filter(Boolean); const out = []; let line = "";
    for (const w of words) { const test = line ? line + " " + w : w; if (wid(test, sz, b) > maxW && line) { out.push(line); line = w; } else line = test; }
    if (line) out.push(line); return out.length ? out : [""];
  };
  const draw = (t, sz, o = {}) => {
    const b = o.bold, c = o.color || [0, 0, 0], x = o.x || M;
    for (const ln of wrap(t, sz, b)) {
      ensure(sz * 1.34);
      ops.push(`BT /${b ? "F2" : "F1"} ${sz} Tf ${c[0]} ${c[1]} ${c[2]} rg 1 0 0 1 ${x} ${y.toFixed(2)} Tm (${esc(ln)}) Tj ET`);
      y -= sz * 1.34;
    }
    if (o.gapAfter) y -= o.gapAfter;
  };
  const gap = (h) => { y -= h; };
  const rule = () => { ensure(8); ops.push(`0.8 0.8 0.84 RG 0.8 w ${M} ${(y + 5).toFixed(2)} m ${PW - M} ${(y + 5).toFixed(2)} l S`); y -= 8; };
  const section = (title) => { gap(9); ensure(22); ops.push(`BT /F2 11 Tf ${ACC[0]} ${ACC[1]} ${ACC[2]} rg 1 0 0 1 ${M} ${y.toFixed(2)} Tm (${esc(title.toUpperCase())}) Tj ET`); y -= 13; rule(); gap(3); };

  draw(p.name || "Your Name", 24, { bold: true }); gap(3);
  const contact = [p.email, p.phone, p.address].filter(Boolean).join("    |    ");
  if (contact) draw(contact, 9.5, { color: [0.35, 0.35, 0.4] });
  gap(7); rule();

  if (d.objective) { section("Summary"); draw(d.objective, 10, { color: [0.15, 0.15, 0.18] }); }
  const exp = (d.experience || []).filter((e) => e.title || e.company);
  if (exp.length) { section("Experience"); exp.forEach((e, i) => { ensure(34); draw(`${e.title || ""}${e.company ? "  -  " + e.company : ""}`, 11.5, { bold: true }); if (e.duration) draw(e.duration, 9, { color: [0.45, 0.45, 0.5] }); if (e.description) draw(e.description, 10, { color: [0.18, 0.18, 0.2] }); if (i < exp.length - 1) gap(5); }); }
  const edu = (d.education || []).filter((e) => e.degree || e.institute);
  if (edu.length) { section("Education"); edu.forEach((e) => { draw(`${e.degree || ""}${e.institute ? "  -  " + e.institute : ""}`, 10.5, { bold: true }); const sub = [e.year, e.cgpa && `CGPA: ${e.cgpa}`].filter(Boolean).join("    |    "); if (sub) draw(sub, 9, { color: [0.45, 0.45, 0.5], gapAfter: 4 }); }); }
  const tech = (d.skills && d.skills.technical) || [], soft = (d.skills && d.skills.soft) || [];
  if (tech.length || soft.length) { section("Skills"); if (tech.length) draw(`Technical:  ${tech.join(", ")}`, 10, { color: [0.18, 0.18, 0.2] }); if (soft.length) draw(`Soft:  ${soft.join(", ")}`, 10, { color: [0.18, 0.18, 0.2] }); }
  const proj = (d.projects || []).filter((x) => x.name);
  if (proj.length) { section("Projects"); proj.forEach((x) => { draw(x.name, 10.5, { bold: true }); if (x.description) draw(x.description, 10, { color: [0.18, 0.18, 0.2], gapAfter: 4 }); }); }
  const cert = (d.certificates || []).filter((c) => c.name);
  if (cert.length) { section("Certifications"); cert.forEach((c) => draw("-  " + c.name, 10, { color: [0.18, 0.18, 0.2] })); }
  newPage();

  const pageObjs = [], contentObjs = []; let next = 5;
  for (let i = 0; i < pages.length; i++) { pageObjs.push(next++); contentObjs.push(next++); }
  const O = {};
  O[1] = `<< /Type /Catalog /Pages 2 0 R >>`;
  O[2] = `<< /Type /Pages /Kids [${pageObjs.map((n) => n + " 0 R").join(" ")}] /Count ${pages.length} >>`;
  O[3] = `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>`;
  O[4] = `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>`;
  for (let i = 0; i < pages.length; i++) {
    O[pageObjs[i]] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObjs[i]} 0 R >>`;
    const s = pages[i];
    O[contentObjs[i]] = `<< /Length ${s.length} >>\nstream\n${s}\nendstream`;
  }
  const total = next - 1;
  let pdf = "%PDF-1.4\n"; const off = [];
  for (let n = 1; n <= total; n++) { off[n] = pdf.length; pdf += `${n} 0 obj\n${O[n]}\nendobj\n`; }
  const xref = pdf.length;
  pdf += `xref\n0 ${total + 1}\n0000000000 65535 f \n`;
  for (let n = 1; n <= total; n++) pdf += String(off[n]).padStart(10, "0") + " 00000 n \n";
  pdf += `trailer\n<< /Size ${total + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

function cvToText(d) {
  const p = d.personal;
  return [
    `Name: ${p.name}`, p.email && `Email: ${p.email}`, p.phone && `Phone: ${p.phone}`, p.address && `Location: ${p.address}`,
    d.objective && `Objective: ${d.objective}`,
    `Education: ${d.education.filter((e) => e.degree).map((e) => `${e.degree}, ${e.institute} (${e.year})`).join("; ")}`,
    `Technical skills: ${d.skills.technical.join(", ")}`,
    `Soft skills: ${d.skills.soft.join(", ")}`,
    `Experience: ${d.experience.filter((e) => e.title || e.company).map((e) => `${e.title} at ${e.company} (${e.duration}) - ${e.description}`).join("; ")}`,
    `Projects: ${d.projects.filter((x) => x.name).map((x) => `${x.name}: ${x.description}`).join("; ")}`,
    `Certificates: ${d.certificates.filter((c) => c.name).map((c) => c.name).join(", ")}`,
  ].filter(Boolean).join("\n");
}

/* ───── data ───── */
const blankData = () => ({
  personal: { name: "", fatherName: "", email: "", phone: "", address: "", photo: null },
  education: [{ degree: "", institute: "", year: "", cgpa: "" }],
  skills: { technical: [], soft: [] },
  experience: [{ company: "", title: "", duration: "", description: "" }],
  projects: [{ name: "", description: "" }],
  certificates: [{ name: "" }],
  objective: "",
  template: "professional",
  customTheme: { engine: "split", accent: "#3B5BFF", accent2: "#6D5CFB", ink: "#19191C", heading: "sans", upper: false, photo: true },
});

const STEPS = [
  { id: "personal", n: "1", label: "Personal", icon: User },
  { id: "education", n: "2", label: "Education", icon: GraduationCap },
  { id: "skills", n: "3", label: "Skills", icon: Wrench },
  { id: "experience", n: "4", label: "Experience", icon: Briefcase },
  { id: "projects", n: "5", label: "Projects", icon: FolderGit2 },
  { id: "ai", n: "6", label: "AI Assist", icon: Sparkles },
  { id: "template", n: "7", label: "Template", icon: LayoutTemplate },
  { id: "preview", n: "8", label: "Preview", icon: FileText },
];
/* preset id → metadata; theme drives the renderer */
const PRESETS = {
  classic:      { engine: "single", accent: "#19191C", accent2: "#19191C", ink: "#19191C", heading: "serif", upper: true },
  professional: { engine: "split",  accent: "#3B5BFF", accent2: "#6D5CFB", ink: "#19191C", heading: "sans",  photo: true },
  modern:       { engine: "banner", accent: "#2C46DB", accent2: "#6D5CFB", ink: "#19191C", heading: "sans",  photo: true },
  minimal:      { engine: "single", accent: "#3D3D44", accent2: "#3D3D44", ink: "#222",    heading: "mono",  upper: true },
  elegant:      { engine: "split",  accent: "#7A2E3B", accent2: "#C26B79", ink: "#2A1A1E", heading: "serif", photo: true },
  technical:    { engine: "single", accent: "#0E8A6B", accent2: "#13B488", ink: "#0E2A22", heading: "mono" },
  bold:         { engine: "banner", accent: "#141414", accent2: "#3A3A3A", ink: "#141414", heading: "sans",  upper: true, photo: true },
  creative:     { engine: "split",  accent: "#E0683B", accent2: "#F2A35C", ink: "#221610", heading: "serif", photo: true },
  executive:    { engine: "single", accent: "#0A2540", accent2: "#C9A84C", ink: "#0A2540", heading: "serif", upper: true },
  corporate:    { engine: "split",  accent: "#0F766E", accent2: "#14B8A6", ink: "#0A2A26", heading: "sans",  photo: true },
  academic:     { engine: "single", accent: "#14532D", accent2: "#16A34A", ink: "#0C2618", heading: "serif" },
  designer:     { engine: "banner", accent: "#BE185D", accent2: "#EC4899", ink: "#3A0D22", heading: "sans",  photo: true },
  slate:        { engine: "split",  accent: "#334155", accent2: "#64748B", ink: "#1E293B", heading: "sans",  photo: true },
  vibrant:      { engine: "banner", accent: "#4F46E5", accent2: "#06B6D4", ink: "#1E1B4B", heading: "sans",  photo: true },
  mono:         { engine: "single", accent: "#111111", accent2: "#6D5CFB", ink: "#111111", heading: "mono",  upper: true },
};
const TEMPLATES = [
  { id: "classic",      name: "Classic",      tag: "Timeless serif, single column" },
  { id: "professional", name: "Professional", tag: "Two-column, cobalt sidebar" },
  { id: "modern",       name: "Modern",       tag: "Gradient banner header" },
  { id: "minimal",      name: "Minimal",      tag: "Monospace, maximum whitespace" },
  { id: "elegant",      name: "Elegant",      tag: "Burgundy serif, refined" },
  { id: "technical",    name: "Technical",    tag: "Developer-style, mono + teal" },
  { id: "bold",         name: "Bold",         tag: "Black banner, uppercase" },
  { id: "creative",     name: "Creative",     tag: "Warm coral, expressive" },
  { id: "executive",    name: "Executive",    tag: "Navy & gold, C-suite serif" },
  { id: "corporate",    name: "Corporate",    tag: "Teal two-column, ATS-clean" },
  { id: "academic",     name: "Academic",     tag: "Conservative green serif CV" },
  { id: "designer",     name: "Designer",     tag: "Magenta banner, creative" },
  { id: "slate",        name: "Slate",        tag: "Neutral slate, modern" },
  { id: "vibrant",      name: "Vibrant",      tag: "Indigo→cyan startup banner" },
  { id: "mono",         name: "Mono",         tag: "Monospace, ink-black minimal" },
];
const CUSTOM_DEFAULT = { engine: "split", accent: "#3B5BFF", accent2: "#6D5CFB", ink: "#19191C", heading: "sans", upper: false, photo: true };
function themeFor(template, custom) {
  if (template === "custom") return { ...CUSTOM_DEFAULT, ...(custom || {}) };
  return PRESETS[template] || PRESETS.professional;
}
const ACCENT_SWATCHES = ["#3B5BFF", "#6D5CFB", "#0E8A6B", "#7A2E3B", "#E0683B", "#0F766E", "#9333EA", "#19191C", "#B7791F", "#0EA5A5"];
const COMMON_TECH = ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Python", "Java", "C++", "C#", "PHP", "Go", "Ruby", "Swift", "Kotlin", "Flutter", "Dart", "React Native", "HTML", "CSS", "Sass", "Tailwind CSS", "Bootstrap", "SQL", "MySQL", "PostgreSQL", "MongoDB", "Firebase", "Redis", "AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Git", "GitHub", "CI/CD", "Figma", "Adobe XD", "Photoshop", "Illustrator", "REST APIs", "GraphQL", "Redux", "Express.js", "Django", "Flask", "Spring Boot", "Laravel", ".NET", "TensorFlow", "PyTorch", "Pandas", "Excel", "Power BI", "Tableau", "Linux", "Jira"];
const ZIP_COUNTRIES = [["us", "United States"], ["gb", "United Kingdom"], ["ca", "Canada"], ["au", "Australia"], ["de", "Germany"], ["fr", "France"], ["es", "Spain"], ["it", "Italy"], ["nl", "Netherlands"], ["in", "India"], ["br", "Brazil"], ["mx", "Mexico"], ["ch", "Switzerland"], ["at", "Austria"], ["be", "Belgium"], ["pt", "Portugal"], ["se", "Sweden"], ["dk", "Denmark"], ["no", "Norway"], ["fi", "Finland"], ["pl", "Poland"], ["tr", "Turkey"], ["ru", "Russia"], ["jp", "Japan"]];
const COMMON_SOFT = ["Leadership", "Communication", "Teamwork", "Problem Solving", "Time Management", "Adaptability", "Critical Thinking", "Collaboration", "Creativity", "Attention to Detail", "Mentoring", "Stakeholder Management", "Decision Making", "Conflict Resolution", "Emotional Intelligence", "Work Ethic", "Public Speaking", "Negotiation", "Active Listening", "Project Management", "Analytical Thinking", "Flexibility", "Self-Motivation", "Organization"];

function completion(d) {
  const c = [
    !!(d.personal.name && d.personal.email && d.personal.phone),
    d.education.some((e) => e.degree),
    d.skills.technical.length + d.skills.soft.length > 0,
    d.experience.some((e) => e.title || e.company),
    d.projects.some((p) => p.name),
    !!d.objective,
  ];
  return Math.round((c.filter(Boolean).length / c.length) * 100);
}
const titleOf = (cv) => cv.title?.trim() || cv.data.personal.name?.trim() || "Untitled CV";
function ago(ts) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

/* ───── reusable bits ───── */
function Field({ label, optional, icon: Icon, ...rest }) {
  return (
    <div className="field">
      <label>{label} {optional && <span className="opt">(optional)</span>}</label>
      {Icon ? <div className="ic"><Icon size={16} /><input className="input" {...rest} /></div> : <input className="input" {...rest} />}
    </div>
  );
}
/* Text field with debounced, AI-powered suggestions/spelling completions */
function SmartField({ label, optional, icon: Icon, hint, span2, value, onChange, ...rest }) {
  const [sug, setSug] = useState([]);
  const [busy, setBusy] = useState(false);
  const tRef = useRef(null), lastRef = useRef(""), focusRef = useRef(false);

  useEffect(() => {
    if (tRef.current) clearTimeout(tRef.current);
    const v = (value || "").trim();
    if (!focusRef.current || v.length < 2 || v.length > 45) { setSug([]); return; }
    if (v.toLowerCase() === lastRef.current) return;
    tRef.current = setTimeout(async () => {
      lastRef.current = v.toLowerCase();
      setBusy(true);
      try {
        const out = await callClaude(`Autocomplete a CV form field. Field: "${label}"${hint ? ` (${hint})` : ""}. The user typed: "${v}". Return up to 3 likely, correctly-spelled complete values. Respond ONLY with a JSON array of short strings (e.g. ["Ali Hassan","Ali Raza"]). Return [] if nothing sensible.`, { json: true, maxTokens: 100 });
        setSug(Array.isArray(out) ? out.filter((s) => s && s.toLowerCase() !== v.toLowerCase()).slice(0, 3) : []);
      } catch { setSug([]); }
      setBusy(false);
    }, 600);
    return () => tRef.current && clearTimeout(tRef.current);
  }, [value, label, hint]);

  const accept = (s) => { onChange({ target: { value: s } }); setSug([]); lastRef.current = s.toLowerCase(); };
  const onFocus = () => { focusRef.current = true; };
  const onBlur = () => { focusRef.current = false; setTimeout(() => setSug([]), 160); };

  return (
    <div className={"field" + (span2 ? " sp2" : "")}>
      <label>{label} {optional && <span className="opt">(optional)</span>}{busy && <Loader2 size={11} className="spin" style={{ marginLeft: 6, verticalAlign: "-1px", color: "var(--accent)" }} />}</label>
      {Icon
        ? <div className="ic"><Icon size={16} /><input className="input" value={value} onChange={onChange} onFocus={onFocus} onBlur={onBlur} {...rest} /></div>
        : <input className="input" value={value} onChange={onChange} onFocus={onFocus} onBlur={onBlur} {...rest} />}
      {sug.length > 0 && <div className="smart-sug"><Sparkles size={11} />{sug.map((s, i) => <button key={i} className="smart-chip" onMouseDown={(e) => { e.preventDefault(); accept(s); }}>{s}</button>)}</div>}
    </div>
  );
}
function Ring({ pct, size = 46, stroke = 4 }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c - (pct / 100) * c;
  const col = pct === 100 ? "var(--ok)" : "var(--accent)";
  return (
    <div className="ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--ring-track)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={col} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={off} transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: "stroke-dashoffset .5s" }} />
      </svg>
      <span className="pct" style={{ fontSize: size < 40 ? 9 : 10.5, color: col }}>{pct}</span>
    </div>
  );
}

/* ════════ ANIMATED 3D LOGO (three.js) ════════ */
function Logo3D({ height = 300, scale = 1, particleCount = 70, idle = false, theme = "dark" }) {
  const mountRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let renderer, frameId, ro, scene;
    const onMove = (e) => {
      const r = mount.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      mount._tx = nx * 0.4; mount._ty = -ny * 0.26; mount._hover = true;
      if (mount._resume) mount._resume();
    };
    const onLeave = () => { mount._tx = 0; mount._ty = 0; mount._hover = false; if (mount._resume) mount._resume(); };

    try {
      const COBALT = new THREE.Color("#8B5CFF");
      const VIOLET = new THREE.Color("#22E3E3");
      const W = mount.clientWidth || 360;

      scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, W / height, 0.1, 100);
      camera.position.set(0, 0, 6);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(W, height);
      if ("outputEncoding" in renderer) renderer.outputEncoding = THREE.sRGBEncoding;
      mount.appendChild(renderer.domElement);

      const group = new THREE.Group();
      group.scale.setScalar(scale);
      scene.add(group);

      // rounded-rect CV sheet (extruded + beveled)
      const cardW = 2.1, cardH = 2.9, rad = 0.22;
      const shape = new THREE.Shape();
      shape.moveTo(-cardW / 2 + rad, -cardH / 2);
      shape.lineTo(cardW / 2 - rad, -cardH / 2);
      shape.quadraticCurveTo(cardW / 2, -cardH / 2, cardW / 2, -cardH / 2 + rad);
      shape.lineTo(cardW / 2, cardH / 2 - rad);
      shape.quadraticCurveTo(cardW / 2, cardH / 2, cardW / 2 - rad, cardH / 2);
      shape.lineTo(-cardW / 2 + rad, cardH / 2);
      shape.quadraticCurveTo(-cardW / 2, cardH / 2, -cardW / 2, cardH / 2 - rad);
      shape.lineTo(-cardW / 2, -cardH / 2 + rad);
      shape.quadraticCurveTo(-cardW / 2, -cardH / 2, -cardW / 2 + rad, -cardH / 2);
      const cardGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 4, curveSegments: 24 });
      cardGeo.center();
      const isLight = theme === "light";
      // glowing accent frame BEHIND the card - keeps the card visible on any background
      const frameMat = new THREE.MeshStandardMaterial({ color: new THREE.Color("#22E3E3"), emissive: new THREE.Color("#22E3E3"), emissiveIntensity: isLight ? 1.0 : 0.95, roughness: 0.35, metalness: 0.3 });
      const cardFrame = new THREE.Mesh(cardGeo, frameMat);
      cardFrame.scale.set(1.075, 1.05, 0.55);
      cardFrame.position.z = -0.07;
      group.add(cardFrame);
      const cardMat = new THREE.MeshStandardMaterial({ color: new THREE.Color("#241556"), emissive: new THREE.Color("#8B5CFF"), emissiveIntensity: isLight ? 0.92 : 1.0, roughness: 0.5, metalness: 0.05 });
      const card = new THREE.Mesh(cardGeo, cardMat);
      group.add(card);

      // content lines on the front face
      const frontZ = 0.16 / 2 + 0.05 + 0.02;
      const leftX = -cardW / 2 + 0.38;
      const grayMat = new THREE.MeshStandardMaterial({ color: "#EFEAFF", roughness: 0.65 });
      const accentMat = new THREE.MeshStandardMaterial({ color: new THREE.Color("#BFFBFF"), emissive: new THREE.Color("#22E3E3"), emissiveIntensity: 0.85, roughness: 0.4 });
      const addLine = (w, y, mat) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.12, 0.03), mat);
        m.position.set(leftX + w / 2, y, frontZ);
        group.add(m);
      };
      addLine(0.78, 1.06, accentMat);
      [[1.3, 0.72], [1.12, 0.44], [1.26, 0.06], [0.92, -0.22], [1.22, -0.62], [0.74, -0.9]].forEach(([w, y]) => addLine(w, y, grayMat));

      // orbiting progress ring (completion motif)
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.0, 0.045, 16, 120),
        new THREE.MeshStandardMaterial({ color: VIOLET, emissive: VIOLET, emissiveIntensity: 0.65, roughness: 0.3, metalness: 0.2 })
      );
      ring.rotation.x = 1.15; ring.rotation.y = 0.22;
      group.add(ring);

      // AI spark
      const sparkMat = new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: VIOLET, emissiveIntensity: 1.2, roughness: 0.2, metalness: 0.4 });
      const spark = new THREE.Mesh(new THREE.IcosahedronGeometry(0.17, 0), sparkMat);
      spark.position.set(1.02, 1.32, 0.34);
      group.add(spark);

      // orbiting AI neural nodes
      const nodes = new THREE.Group();
      const nodeMatV = new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: VIOLET, emissiveIntensity: 1.1, roughness: 0.22, metalness: 0.35 });
      const nodeMatC = new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: COBALT, emissiveIntensity: 1.1, roughness: 0.22, metalness: 0.35 });
      const nodeDefs = [];
      const NODE_N = 5;
      for (let i = 0; i < NODE_N; i++) {
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.082, 18, 18), i % 2 ? nodeMatC : nodeMatV);
        nodeDefs.push({ mesh: s, a: (i / NODE_N) * Math.PI * 2, r: 1.5 + (i % 2) * 0.18, tilt: i * 0.7 });
        nodes.add(s);
      }
      group.add(nodes);

      // soft glow halo behind the card (theme-aware so it reads on light & dark)
      const halo = new THREE.Mesh(
        new THREE.CircleGeometry(2.1, 48),
        isLight
          ? new THREE.MeshBasicMaterial({ color: new THREE.Color("#6D5CFB"), transparent: true, opacity: 0.14, depthWrite: false })
          : new THREE.MeshBasicMaterial({ color: COBALT, transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      halo.position.z = -0.8;
      group.add(halo);

      // floating particles
      const pos = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        const r = 2.2 + Math.random() * 1.4;
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);
        pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
        pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
        pos[i * 3 + 2] = r * Math.cos(ph) * 0.5;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: COBALT, size: 0.055, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false }));
      scene.add(particles);

      // lights
      scene.add(new THREE.AmbientLight(0xffffff, 0.7));
      const dir = new THREE.DirectionalLight(0xffffff, 0.95); dir.position.set(3, 4, 5); scene.add(dir);
      const pl1 = new THREE.PointLight(0x8b5cff, 1.4, 20); pl1.position.set(-3.5, 1, 3); scene.add(pl1);
      const pl2 = new THREE.PointLight(0x22e3e3, 1.2, 20); pl2.position.set(3, -2.5, 2); scene.add(pl2);

      mount._tx = 0; mount._ty = 0; mount._hover = false;
      mount.addEventListener("mousemove", onMove);
      mount.addEventListener("mouseleave", onLeave);

      const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const easeOut = (x) => 1 - Math.pow(1 - x, 3);
      const introDur = 1.9, finalY = 0.2, finalX = 0.05, ringRest = 0.5;
      let cx = 0, cy = 0, start = null, running = true;
      sparkMat.emissiveIntensity = 1.1;
      const apply = (e) => {
        group.scale.setScalar(scale * (0.82 + 0.18 * e));
        group.position.y = (1 - e) * -0.25;
        group.rotation.y = finalY + (1 - e) * -0.9 + cx;
        group.rotation.x = finalX + cy;
        ring.rotation.z = -2.2 + e * (2.2 + ringRest);
        spark.scale.setScalar(Math.max(0.001, e));
        spark.rotation.set(0.2, e * Math.PI, 0);
        particles.material.opacity = 0.7 * e;
        particles.rotation.y = e * 0.2;
      };
      const frame = (now) => {
        if (start === null) start = now;
        const t = (now - start) / 1000;
        const p = Math.min(t / introDur, 1);
        const e = easeOut(p);
        cx += ((mount._tx || 0) - cx) * 0.07;
        cy += ((mount._ty || 0) - cy) * 0.07;
        apply(e);
        nodeDefs.forEach((n, i) => {
          const ang = n.a + (idle ? t * 0.7 : e * 1.6);
          n.mesh.position.set(Math.cos(ang) * n.r, Math.sin(ang) * n.r * 0.62 + 0.1, Math.sin(ang + n.tilt) * 0.55);
          n.mesh.scale.setScalar(Math.max(0.2, e) * (0.7 + 0.35 * Math.sin(t * 2.4 + i)));
        });
        nodes.rotation.z = idle ? Math.sin(t * 0.4) * 0.1 : 0;
        if (p >= 1 && idle) {
          const it = t - introDur;
          group.rotation.y = finalY + cx + Math.sin(it * 0.6) * 0.22;
          group.rotation.x = finalX + cy + Math.sin(it * 0.72) * 0.07;
          group.position.y = Math.sin(it * 1.0) * 0.08;
          ring.rotation.z = ringRest + it * 0.5;
          spark.rotation.set(0.2, it * 0.9, 0);
          spark.scale.setScalar(1 + Math.sin(it * 2.2) * 0.12);
          particles.rotation.y = 0.2 + it * 0.08;
          frameMat.emissiveIntensity = (isLight ? 0.85 : 0.65) + Math.sin(it * 1.6) * 0.3;
        }
        renderer.render(scene, camera);
        if (!idle && p >= 1 && !mount._hover && Math.abs(cx) < 0.002 && Math.abs(cy) < 0.002) { running = false; frameId = null; return; }
        frameId = requestAnimationFrame(frame);
      };
      mount._resume = () => { if (!running) { running = true; start = performance.now() - introDur * 1000; frameId = requestAnimationFrame(frame); } };
      if (reduce) { apply(1); renderer.render(scene, camera); }
      else { frameId = requestAnimationFrame(frame); }

      ro = new ResizeObserver(() => {
        const w = mount.clientWidth || W;
        renderer.setSize(w, height);
        camera.aspect = w / height;
        camera.updateProjectionMatrix();
        renderer.render(scene, camera);
      });
      ro.observe(mount);
    } catch (err) {
      setFailed(true);
    }

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      if (ro) ro.disconnect();
      mount.removeEventListener("mousemove", onMove);
      mount.removeEventListener("mouseleave", onLeave);
      if (scene) scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
      });
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, [height, scale, particleCount, idle, theme]);

  if (failed)
    return <div className="logo3d-fallback" style={{ height }}><LogoMark size={76} /></div>;
  return <div className="logo3d" ref={mountRef} style={{ height }} />;
}

/* ════════ ROOT ════════ */
export default function App() {
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [landed, setLanded] = useState(false);
  const [view, setView] = useState("dashboard"); // dashboard | templates | builder
  const [cvs, setCvs] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [stepIdx, setStepIdx] = useState(0);
  const [visited, setVisited] = useState([]);
  const [toast, setToast] = useState("");
  const [saveState, setSaveState] = useState("saved");
  const [theme, setTheme] = useState("dark");
  const saveTimer = useRef(null);
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  const ThemeFab = () => (
    <button className="theme-fab" onClick={toggleTheme} aria-label="Toggle theme" title={theme === "dark" ? "Switch to light" : "Switch to dark"}>
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );

  const showToast = (t) => { setToast(t); setTimeout(() => setToast(""), 2200); };
  const active = cvs.find((c) => c.id === activeId);

  const updateActive = (updater) => {
    setSaveState("saving");
    setCvs((list) => list.map((c) => c.id === activeId ? { ...c, data: updater(c.data), updatedAt: Date.now() } : c));
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => setSaveState("saved"), 650);
  };
  const renameActive = (t) => setCvs((list) => list.map((c) => c.id === activeId ? { ...c, title: t } : c));

  const newCv = (template = "professional") => {
    const id = "cv_" + Math.random().toString(36).slice(2, 9);
    const d = blankData(); d.template = template;
    setCvs((l) => [{ id, title: "", data: d, updatedAt: Date.now() }, ...l]);
    setActiveId(id); setStepIdx(0); setVisited(["personal"]); setView("builder");
  };
  const openCv = (id) => { setActiveId(id); setStepIdx(0); setVisited(STEPS.map((s) => s.id)); setView("builder"); };
  const createFromData = (data, title) => {
    const id = "cv_" + Math.random().toString(36).slice(2, 9);
    setCvs((l) => [{ id, title: title || "", data, updatedAt: Date.now() }, ...l]);
    setActiveId(id); setStepIdx(STEPS.findIndex((s) => s.id === "preview")); setVisited(STEPS.map((s) => s.id)); setView("builder");
    showToast("CV generated by AI");
  };
  const dupCv = (id) => {
    const src = cvs.find((c) => c.id === id); if (!src) return;
    const nid = "cv_" + Math.random().toString(36).slice(2, 9);
    setCvs((l) => [{ id: nid, title: (titleOf(src)) + " (copy)", data: JSON.parse(JSON.stringify(src.data)), updatedAt: Date.now() }, ...l]);
    showToast("CV duplicated");
  };
  const delCv = (id) => { setCvs((l) => l.filter((c) => c.id !== id)); showToast("CV deleted"); };
  const setStatus = (id, status) => setCvs((l) => l.map((c) => c.id === id ? { ...c, status, updatedAt: Date.now() } : c));
  const shareCv = (cv) => {
    try {
      const data = { ...cv.data, personal: { ...cv.data.personal, photo: undefined } };
      const b64 = btoa(unescape(encodeURIComponent(JSON.stringify({ t: cv.title, d: data }))));
      const link = window.location.origin + window.location.pathname + "#cv=" + b64;
      setStatus(cv.id, "shared");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).then(() => showToast("Share link copied to clipboard")).catch(() => showToast("Share link ready - copy from the box"));
      } else showToast("Share link ready");
      return link;
    } catch (e) { showToast("Couldn't create share link"); return ""; }
  };

  const goStep = (i) => { setStepIdx(i); setVisited((v) => v.includes(STEPS[i].id) ? v : [...v, STEPS[i].id]); };

  const [shared] = useState(() => {
    try {
      const h = typeof window !== "undefined" ? window.location.hash : "";
      const m = h.match(/cv=([^&]+)/);
      if (m) return JSON.parse(decodeURIComponent(escape(atob(m[1]))));
    } catch (e) {}
    return null;
  });
  if (shared) return <SharedView title={shared.t} data={shared.d} theme={theme} onToggle={toggleTheme} />;

  /* AUTH */
  if (!user) {
    if (!landed)
      return <div className={`cvm landing-root ${theme === "light" ? "light" : ""}`}><style>{CSS}</style>
        <Landing theme={theme} onToggle={toggleTheme} onStart={(m) => { setAuthMode(m); setLanded(true); }} />
      </div>;
    return <div className={`cvm auth-root ${theme === "light" ? "light" : ""}`}><style>{CSS}</style>
      <ThemeFab />
      <button className="auth-back" onClick={() => setLanded(false)}><ArrowLeft size={15} /> Home</button>
      <Auth theme={theme} mode={authMode} setMode={setAuthMode} users={users} setUsers={setUsers}
        onAuthed={(u) => { setUser(u); setView("dashboard"); }} />
    </div>;
  }

  const initials = (user.name || "U").split(" ").map((s) => s[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className={`cvm ${theme === "light" ? "light" : ""}`}><style>{CSS}</style>
      <div className="shell">
        {/* sidebar */}
        <aside className="sidebar">
          <div className="brand"><Wordmark height={26} /></div>
          <div className="nav-sec">Workspace</div>
          <button className={`nav-item ${view === "dashboard" || view === "builder" ? "on" : ""}`} onClick={() => setView("dashboard")}>
            <LayoutGrid size={17} /> Dashboard <span className="cnt">{cvs.length}</span>
          </button>
          <button className={`nav-item ${view === "aibuild" ? "on" : ""}`} onClick={() => setView("aibuild")}>
            <Wand2 size={17} /> Build with AI
          </button>
          <button className={`nav-item ${view === "templates" ? "on" : ""}`} onClick={() => setView("templates")}>
            <LayoutTemplate size={17} /> Templates
          </button>
          <button className={`nav-item ${view === "jobmatch" ? "on" : ""}`} onClick={() => setView("jobmatch")}>
            <Target size={17} /> Job Match
          </button>
          <div className="side-spacer" />
          <button className="user-chip" onClick={() => { setUser(null); setCvs([]); setActiveId(null); }}>
            <div className="ava">{initials}</div>
            <div style={{ overflow: "hidden" }}>
              <div className="un">{user.name}</div>
              <div className="ue">{user.email}</div>
            </div>
            <LogOut size={15} className="lo" />
          </button>
        </aside>

        {/* main */}
        <div className="main">
          <nav className="mobile-nav">
            <div className="mnav-brand"><Wordmark height={22} /></div>
            <div className="mnav-items">
              <button className={`mnav-b ${view === "dashboard" || view === "builder" ? "on" : ""}`} onClick={() => setView("dashboard")}><LayoutGrid size={15} /> Dashboard</button>
              <button className={`mnav-b ${view === "aibuild" ? "on" : ""}`} onClick={() => setView("aibuild")}><Wand2 size={15} /> Build with AI</button>
              <button className={`mnav-b ${view === "templates" ? "on" : ""}`} onClick={() => setView("templates")}><LayoutTemplate size={15} /> Templates</button>
              <button className={`mnav-b ${view === "jobmatch" ? "on" : ""}`} onClick={() => setView("jobmatch")}><Target size={15} /> Job Match</button>
              <button className="mnav-b" onClick={toggleTheme}>{theme === "dark" ? <Sun size={15} /> : <Moon size={15} />} {theme === "dark" ? "Light" : "Dark"}</button>
              <button className="mnav-b" onClick={() => { setUser(null); setCvs([]); setActiveId(null); }}><LogOut size={15} /> Logout</button>
            </div>
          </nav>
          {view === "dashboard" && (
            <>
              <div className="topbar">
                <div className="tb-title">Dashboard<small>Your CV workspace</small></div>
                <div className="tb-actions">
                  <button className={`theme-toggle ${theme}`} onClick={toggleTheme} aria-label="Toggle theme" title={theme === "dark" ? "Switch to light" : "Switch to dark"}>
                    <span className="tt-thumb" />
                    <Sun size={13} className="tt-s" />
                    <Moon size={13} className="tt-m" />
                  </button>
                  <button className="btn btn-pri" onClick={() => newCv()}><Plus size={16} /> New CV</button>
                </div>
              </div>
              <div className="content"><div className="pad fade">
                <Dashboard cvs={cvs} user={user} onNew={() => newCv()} onOpen={openCv} onDup={dupCv} onDel={delCv} theme={theme} />
              </div></div>
            </>
          )}

          {view === "aibuild" && (
            <>
              <div className="topbar"><div className="tb-title">Build with AI<small>Guide the AI and it writes your whole CV</small></div><div className="tb-actions"><button className={`theme-toggle ${theme}`} onClick={toggleTheme} aria-label="Toggle theme" title={theme === "dark" ? "Switch to light" : "Switch to dark"}><span className="tt-thumb" /><Sun size={13} className="tt-s" /><Moon size={13} className="tt-m" /></button></div></div>
              <div className="content"><div className="pad fade">
                <AIBuilder onCreate={createFromData} />
              </div></div>
            </>
          )}

          {view === "templates" && (
            <>
              <div className="topbar"><div className="tb-title">Templates<small>Start a new CV from a design</small></div><div className="tb-actions"><button className={`theme-toggle ${theme}`} onClick={toggleTheme} aria-label="Toggle theme" title={theme === "dark" ? "Switch to light" : "Switch to dark"}><span className="tt-thumb" /><Sun size={13} className="tt-s" /><Moon size={13} className="tt-m" /></button></div></div>
              <div className="content"><div className="pad fade">
                <Templates onUse={(t) => newCv(t)} />
              </div></div>
            </>
          )}

          {view === "jobmatch" && (
            <>
              <div className="topbar"><div className="tb-title">Job Match<small>Find roles worldwide that fit your CV</small></div><div className="tb-actions"><button className={`theme-toggle ${theme}`} onClick={toggleTheme} aria-label="Toggle theme" title={theme === "dark" ? "Switch to light" : "Switch to dark"}><span className="tt-thumb" /><Sun size={13} className="tt-s" /><Moon size={13} className="tt-m" /></button></div></div>
              <div className="content"><div className="pad fade">
                <JobMatch cvs={cvs} />
              </div></div>
            </>
          )}

          {view === "builder" && active && (
            <Builder
              cv={active} step={stepIdx} setStep={goStep} visited={visited}
              update={updateActive} rename={renameActive} saveState={saveState}
              onBack={() => setView("dashboard")} showToast={showToast}
              onShare={shareCv} onSetStatus={setStatus}
            />
          )}
        </div>
      </div>
      {toast && <div className="toast"><Check size={15} color="#7CF0BE" /> {toast}</div>}
    </div>
  );
}

/* ════════ DASHBOARD ════════ */
function Dashboard({ cvs, user, onNew, onOpen, onDup, onDel, theme }) {
  return (
    <>
      <div className="dash-hero hero-row">
        <div className="dh-text">
          <h1 className="disp">Welcome back, {user.name.split(" ")[0]}.</h1>
          <p>{cvs.length ? "Pick up where you left off, or start something new." : "Let's build your first CV - it takes a few minutes."}</p>
        </div>
        <div className="dh-logo"><Logo3D height={156} scale={0.82} particleCount={26} idle theme={theme} /></div>
      </div>
      <div className="sec-label"><span>My CVs</span>{cvs.length > 0 && <span>{cvs.length} document{cvs.length > 1 ? "s" : ""}</span>}</div>
      {cvs.length === 0 ? (
        <div className="empty">
          <div className="e-ic"><FileText size={26} /></div>
          <h3 className="disp">No CVs yet</h3>
          <p>Create your first CV with guided steps and AI assistance. You can switch templates any time.</p>
          <button className="btn btn-pri" onClick={onNew} style={{ margin: "0 auto" }}><Plus size={16} /> Create your first CV</button>
        </div>
      ) : (
        <div className="cv-grid">
          {cvs.map((cv, ci) => {
            const pct = completion(cv.data);
            const tpl = TEMPLATES.find((t) => t.id === cv.data.template);
            return (
              <div className="cv-card reveal" style={{ animationDelay: `${ci * 60}ms` }} key={cv.id} onClick={() => onOpen(cv.id)}>
                <div className="cv-thumb">
                  <span className="tpl-pill">{tpl?.name}</span>
                  <div className="cv-actions">
                    <button className="act-btn" title="Duplicate" onClick={(e) => { e.stopPropagation(); onDup(cv.id); }}><Copy size={14} /></button>
                    <button className="act-btn danger" title="Delete" onClick={(e) => { e.stopPropagation(); onDel(cv.id); }}><Trash2 size={14} /></button>
                  </div>
                  <CVDocument data={cv.data} />
                </div>
                <div className="cv-meta">
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="ttl">{titleOf(cv)}</div>
                    <div className="sub"><Clock size={11} /> Edited {ago(cv.updatedAt)}{cv.status === "shared" ? <span className="cv-badge shared">Shared</span> : cv.status === "draft" ? <span className="cv-badge draft">Draft</span> : null}</div>
                  </div>
                  <Ring pct={pct} size={42} />
                </div>
              </div>
            );
          })}
          <button className="new-card" onClick={onNew}>
            <div className="nc-ic"><Plus size={24} /></div>
            <div className="nc-t">New CV</div>
          </button>
        </div>
      )}
    </>
  );
}

/* ════════ TEMPLATES GALLERY ════════ */
const sampleData = (name = "Your Name") => ({
  personal: { name, fatherName: "", email: "hello@email.com", phone: "+92 300 0000000", address: "Lahore, PK", photo: null },
  education: [{ degree: "BS Software Engineering", institute: "Minhaj University", year: "2022", cgpa: "3.7/4.0" }],
  skills: { technical: ["React", "Node.js", "Figma", "PostgreSQL"], soft: ["Leadership", "Communication"] },
  experience: [{ company: "Cyber Advance", title: "Product Designer", duration: "2022 - Present", description: "Led design across 12 client products and a shared component library." }],
  projects: [{ name: "Peri CRM", description: "Full-stack CRM with AI-assisted workflows." }],
  certificates: [{ name: "Google UX Design" }],
  objective: "Product designer focused on clear, conversion-minded interfaces for SaaS teams.",
  template: "professional",
});
function Templates({ onUse }) {
  const NAMES = ["Your Name", "Your Name", "Your Name"];
  return (
    <>
      <div className="dash-hero">
        <h1 className="disp">Choose a starting point</h1>
        <p>Fifteen ATS-friendly designs - or build your own. Switch any time inside the builder; your content stays.</p>
      </div>
      <div className="tpl-grid">
        {TEMPLATES.map((t, i) => {
          const d = sampleData(NAMES[i % NAMES.length]); d.template = t.id;
          return (
            <div className="tpl-card tpl-anim" style={{ animationDelay: `${i * 60}ms` }} key={t.id}>
              <div className="tpl-prev"><CVDocument data={d} /></div>
              <div className="tpl-foot">
                <div><div className="nm disp">{t.name}</div><div className="tg">{t.tag}</div></div>
                <button className="btn btn-ghost btn-sm" onClick={() => onUse(t.id)}>Use <ArrowRight size={14} /></button>
              </div>
            </div>
          );
        })}
        <div className="tpl-card tpl-anim" style={{ animationDelay: `${TEMPLATES.length * 60}ms` }}>
          <div className="tpl-prev" style={{ flexDirection: "column", gap: 12, color: "var(--accent)" }}>
            <Palette size={40} />
            <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-2)" }}>Design your own</span>
          </div>
          <div className="tpl-foot">
            <div><div className="nm disp">Custom</div><div className="tg">Your layout, colors & fonts</div></div>
            <button className="btn btn-pri btn-sm" onClick={() => onUse("custom")}>Build <ArrowRight size={14} /></button>
          </div>
        </div>
      </div>
    </>
  );
}

/* ════════ BUILDER ════════ */
function Builder({ cv, step, setStep, visited, update, rename, saveState, onBack, showToast, onShare, onSetStatus }) {
  const d = cv.data;
  const cur = STEPS[step];
  const solo = cur.id === "preview";
  const set = (path, value) => update((data) => {
    const [a, b] = path.split(".");
    if (b) return { ...data, [a]: { ...data[a], [b]: value } };
    return { ...data, [a]: value };
  });
  const updList = (key, idx, field, val) => update((data) => { const arr = [...data[key]]; arr[idx] = { ...arr[idx], [field]: val }; return { ...data, [key]: arr }; });
  const addItem = (key, blank) => update((data) => ({ ...data, [key]: [...data[key], blank] }));
  const rmItem = (key, idx) => update((data) => ({ ...data, [key]: data[key].filter((_, i) => i !== idx) }));

  const stepProps = { d, set, update, updList, addItem, rmItem };

  return (
    <>
      <div className="topbar">
        <div className="crumb">
          <button className="back" onClick={onBack}><ArrowLeft size={15} /> Dashboard</button>
          <ChevronRight size={14} />
          <input className="input" style={{ height: 34, maxWidth: 240, fontWeight: 600, padding: "0 10px" }}
            value={cv.title} placeholder={titleOf(cv)} onChange={(e) => rename(e.target.value)} />
        </div>
        <div className="save-ind ok">
          {saveState === "saving" ? <><Loader2 size={14} className="spin" style={{ color: "var(--text-3)" }} /> <span style={{ color: "var(--text-3)" }}>Saving</span></> : <><Check size={14} /> All changes saved</>}
        </div>
      </div>

      {/* stepper */}
      <div className="stepper">
        {STEPS.map((s, i) => {
          const reach = visited.includes(s.id) || i <= step;
          const done = i < step && visited.includes(s.id);
          const Icon = s.icon;
          return (
            <div className="st" key={s.id}>
              <button className={`st-btn ${i === step ? "on" : ""} ${done ? "done" : ""}`} disabled={!reach} onClick={() => reach && setStep(i)}>
                <span className="st-num">{done ? <Check size={13} /> : s.n}</span>
                <span className="st-lbl">{s.label}</span>
              </button>
              {i < STEPS.length - 1 && <span className="st-sep" />}
            </div>
          );
        })}
      </div>

      {cur.id === "preview" ? (
        <PreviewExport d={d} set={set} onShare={() => onShare && onShare(cv)} onDraft={() => { onSetStatus && onSetStatus(cv.id, "draft"); showToast("Saved as draft"); }} />
      ) : (
        <div className={`build ${solo ? "solo" : ""}`}>
          <div className="form-col">
            <div className="form-inner fade" key={cur.id}>
              {cur.id === "personal" && <PersonalStep {...stepProps} />}
              {cur.id === "education" && <EducationStep {...stepProps} />}
              {cur.id === "skills" && <SkillsStep {...stepProps} />}
              {cur.id === "experience" && <ExperienceStep {...stepProps} />}
              {cur.id === "projects" && <ProjectsStep {...stepProps} />}
              {cur.id === "ai" && <AIStep {...stepProps} />}
              {cur.id === "template" && <TemplateStep {...stepProps} />}
            </div>
            <div className="build-foot" style={{ margin: "0 -40px -34px", marginTop: 30 }}>
              <button className="btn btn-ghost" disabled={step === 0} onClick={() => setStep(step - 1)}><ArrowLeft size={16} /> Back</button>
              <span className="foot-meta">Step {step + 1} / {STEPS.length}</span>
              <button className="btn btn-pri" onClick={() => setStep(step + 1)}>Continue <ArrowRight size={16} /></button>
            </div>
          </div>
          <div className="live-col">
            <div className="live-head">
              <span className="lh-t"><Eye size={13} /> Live preview</span>
              <span className="lh-t" style={{ color: "var(--accent)" }}>{TEMPLATES.find((t) => t.id === d.template)?.name}</span>
            </div>
            <div className="live-frame"><CVDocument data={d} /></div>
          </div>
        </div>
      )}
    </>
  );
}

function StepHead({ kick, title, desc }) {
  return <div className="step-head"><div className="kick">{kick}</div><h2 className="disp">{title}</h2><p>{desc}</p></div>;
}

/* steps */
function PersonalStep({ d, set }) {
  const fileRef = useRef(null);
  const onPhoto = (e) => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => set("personal.photo", r.result); r.readAsDataURL(f); };
  const p = d.personal;
  const [zip, setZip] = useState("");
  const [cc, setCc] = useState("us");
  const [zloading, setZloading] = useState(false);
  const [zerr, setZerr] = useState("");
  const lookupZip = async () => {
    const code = zip.trim();
    if (!code) { setZerr("Enter a postal / ZIP code first."); return; }
    setZerr(""); setZloading(true);
    const countryName = (ZIP_COUNTRIES.find(([c]) => c === cc) || [])[1] || cc;
    try {
      const r = await fetch(`https://api.zippopotam.us/${cc}/${encodeURIComponent(code)}`);
      if (r.ok) {
        const j = await r.json();
        const pl = j.places && j.places[0];
        if (pl) {
          const parts = [pl["place name"], pl["state"] || pl["state abbreviation"], j.country].filter(Boolean);
          set("personal.address", parts.join(", ")); setZloading(false); return;
        }
      }
      throw new Error("nf");
    } catch {
      try {
        const out = await callClaude(`What city and state/region correspond to postal/ZIP code "${code}" in ${countryName}? Reply with ONLY the location formatted as "City, State, Country" and nothing else. If you cannot determine it, reply exactly "UNKNOWN".`, { maxTokens: 60 });
        const clean = (out || "").trim().replace(/^["']|["']$/g, "").split("\n")[0];
        if (clean && !/unknown/i.test(clean)) set("personal.address", clean);
        else setZerr("Couldn't find that code. Type your address manually.");
      } catch { setZerr("Couldn't find that code. Type your address manually."); }
    }
    setZloading(false);
  };
  return (<>
    <StepHead kick="Step 1 - Personal" title="Tell us about you" desc="The details a recruiter sees first." />
    <div className="card">
      <div className="photo">
        {p.photo ? <img className="photo-prev" src={p.photo} alt="" /> : <div className="photo-empty"><User size={24} /></div>}
        <div>
          <input ref={fileRef} type="file" accept="image/*" onChange={onPhoto} style={{ display: "none" }} />
          <button className="photo-up" onClick={() => fileRef.current?.click()}><Upload size={15} /> Upload photo</button>
          <div className="photo-hint">Square image · JPG or PNG</div>
        </div>
      </div>
    </div>
    <div className="grid2">
      <SmartField label="Full name" hint="your full name" placeholder="Your full name" value={p.name} onChange={(e) => set("personal.name", e.target.value)} />
      <SmartField label="Father name" optional hint="your full name" placeholder="Father's name" value={p.fatherName} onChange={(e) => set("personal.fatherName", e.target.value)} />
      <Field label="Email" icon={Mail} type="email" placeholder="you@email.com" value={p.email} onChange={(e) => set("personal.email", e.target.value)} />
      <Field label="Phone" icon={Phone} placeholder="+92 3xx xxxxxxx" value={p.phone} onChange={(e) => set("personal.phone", e.target.value)} />
      <div className="field sp2">
        <label>Postal / ZIP code <span className="opt">- auto-fills your address</span></label>
        <div className="zip-row">
          <select className="input zip-cc" value={cc} onChange={(e) => setCc(e.target.value)}>
            {ZIP_COUNTRIES.map(([code, nm]) => <option key={code} value={code}>{nm}</option>)}
          </select>
          <input className="input" placeholder="e.g. 10001" value={zip} onChange={(e) => setZip(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), lookupZip())} />
          <button className="btn btn-ghost zip-go" onClick={lookupZip} disabled={zloading}>{zloading ? <Loader2 size={15} className="spin" /> : <MapPin size={15} />} Find</button>
        </div>
        {zerr && <div className="ai-suggest-err" style={{ marginTop: 8 }}>{zerr}</div>}
      </div>
      <SmartField label="Address" span2 icon={MapPin} hint="city, country" placeholder="City, Country" value={p.address} onChange={(e) => set("personal.address", e.target.value)} />
    </div>
  </>);
}
function EducationStep({ d, updList, addItem, rmItem }) {
  return (<>
    <StepHead kick="Step 2 - Education" title="Your education" desc="Most recent qualification first." />
    {d.education.map((ed, i) => (
      <div className="card" key={i}>
        <div className="card-h"><div className="ct"><span className="ix">{i + 1}</span> Qualification</div>{d.education.length > 1 && <button className="icon-btn" onClick={() => rmItem("education", i)}><Trash2 size={16} /></button>}</div>
        <div className="grid2">
          <SmartField label="Degree" hint="an academic degree, e.g. BS Computer Science" placeholder="BS Computer Science" value={ed.degree} onChange={(e) => updList("education", i, "degree", e.target.value)} />
          <SmartField label="Institute" hint="a university or college name" placeholder="University name" value={ed.institute} onChange={(e) => updList("education", i, "institute", e.target.value)} />
          <Field label="Passing year" placeholder="2022" value={ed.year} onChange={(e) => updList("education", i, "year", e.target.value)} />
          <Field label="CGPA / Marks" placeholder="3.6 / 4.0" value={ed.cgpa} onChange={(e) => updList("education", i, "cgpa", e.target.value)} />
        </div>
      </div>
    ))}
    <button className="add-row" onClick={() => addItem("education", { degree: "", institute: "", year: "", cgpa: "" })}><Plus size={16} /> Add qualification</button>
  </>);
}
function ChipList({ items, onAdd, onRemove, placeholder, options }) {
  const [val, setVal] = useState("");
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const wrapRef = useRef(null);
  const add = (v0) => { const v = (v0 ?? val).trim(); if (v && !items.includes(v)) onAdd(v); setVal(""); setHi(0); };
  useEffect(() => {
    const onDoc = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);
  const q = val.trim().toLowerCase();
  const filtered = (options || []).filter((o) => !items.includes(o) && o.toLowerCase().includes(q)).slice(0, 8);
  const showNew = q && !(options || []).some((o) => o.toLowerCase() === q) && !items.some((o) => o.toLowerCase() === q);
  const opts = (showNew ? [{ _new: true, label: val.trim() }] : []).concat(filtered.map((o) => ({ label: o })));
  const onKey = (e) => {
    if (e.key === "Enter") { e.preventDefault(); const o = opts[hi]; add(o ? o.label : undefined); setOpen(false); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setHi((h) => Math.min(h + 1, opts.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setHi((h) => Math.max(h - 1, 0)); }
    else if (e.key === "Escape") setOpen(false);
  };
  return (
    <div className={"ms" + (open ? " open" : "")} ref={wrapRef}>
      <div className="chips ms-chips">
        {items.length === 0 && <span className="chip empty">Nothing added yet</span>}
        {items.map((s, i) => <span className="chip" key={i}>{s}<button onClick={() => onRemove(i)} aria-label="Remove"><X size={13} /></button></span>)}
      </div>
      <div className="ms-in">
        <input className="input" placeholder={placeholder} value={val} onFocus={() => setOpen(true)}
          onChange={(e) => { setVal(e.target.value); setOpen(true); setHi(0); }} onKeyDown={onKey} />
        <button className="btn btn-ghost" onClick={() => { add(); setOpen(false); }} style={{ flexShrink: 0 }}><Plus size={16} /> Add</button>
      </div>
      {open && (opts.length > 0) && (
        <div className="ms-pop">
          {opts.map((o, i) => (
            <button key={o.label + i} className={`ms-opt ${i === hi ? "hi" : ""} ${o._new ? "ms-new" : ""}`}
              onMouseEnter={() => setHi(i)} onMouseDown={(e) => { e.preventDefault(); add(o.label); }}>
              <Plus size={13} /> {o._new ? <>Add "<b>{o.label}</b>"</> : o.label}
            </button>
          ))}
        </div>
      )}
      {!open && options && items.length === 0 && (
        <div className="ms-quick">
          {options.slice(0, 8).map((o) => <button className="chip sug" key={o} onClick={() => add(o)}><Plus size={12} /> {o}</button>)}
        </div>
      )}
    </div>
  );
}
function SuggestBtn({ build, onText, label = "Suggest with AI", maxTokens = 600 }) {
  const [loading, setLoading] = useState(false), [err, setErr] = useState("");
  const run = async () => {
    setErr(""); setLoading(true);
    try { const out = await callClaude(build(), { maxTokens }); onText(out.trim()); }
    catch (e) { setErr(aiErr(e, "Couldn't suggest right now. Try again.")); }
    setLoading(false);
  };
  return (
    <div>
      <button className="ai-suggest" onClick={run} disabled={loading}>{loading ? <><Loader2 size={13} className="spin" /> Writing</> : <><Wand2 size={13} /> {label}</>}</button>
      {err && <div className="ai-suggest-err">{err}</div>}
    </div>
  );
}
function SkillsStep({ d, update }) {
  const addTech = (v) => update((x) => ({ ...x, skills: { ...x.skills, technical: [...x.skills.technical, v] } }));
  const rmTech = (i) => update((x) => ({ ...x, skills: { ...x.skills, technical: x.skills.technical.filter((_, k) => k !== i) } }));
  const addSoft = (v) => update((x) => ({ ...x, skills: { ...x.skills, soft: [...x.skills.soft, v] } }));
  const rmSoft = (i) => update((x) => ({ ...x, skills: { ...x.skills, soft: x.skills.soft.filter((_, k) => k !== i) } }));
  return (<>
    <StepHead kick="Step 3 - Skills" title="What you're good at" desc="Enter to add. The AI step can suggest more." />
    <div className="card"><div className="card-h"><div className="ct"><Wrench size={15} style={{ color: "var(--accent)" }} /> Technical skills</div></div><ChipList items={d.skills.technical} onAdd={addTech} onRemove={rmTech} placeholder="e.g. React, Figma, Node.js" options={COMMON_TECH} /></div>
    <div className="card"><div className="card-h"><div className="ct"><Sparkles size={15} style={{ color: "var(--accent)" }} /> Soft skills</div></div><ChipList items={d.skills.soft} onAdd={addSoft} onRemove={rmSoft} placeholder="e.g. Leadership, Communication" options={COMMON_SOFT} /></div>
  </>);
}
function ExperienceStep({ d, updList, addItem, rmItem }) {
  return (<>
    <StepHead kick="Step 4 - Experience" title="Work experience" desc="Recent roles first. Keep it impact-focused." />
    {d.experience.map((ex, i) => (
      <div className="card" key={i}>
        <div className="card-h"><div className="ct"><span className="ix">{i + 1}</span> Role</div>{d.experience.length > 1 && <button className="icon-btn" onClick={() => rmItem("experience", i)}><Trash2 size={16} /></button>}</div>
        <div className="grid2">
          <SmartField label="Company" hint="a company or organization name" placeholder="Company name" value={ex.company} onChange={(e) => updList("experience", i, "company", e.target.value)} />
          <SmartField label="Job title" hint="a professional job title" placeholder="UI/UX Designer" value={ex.title} onChange={(e) => updList("experience", i, "title", e.target.value)} />
          <div className="field sp2"><label>Duration</label><input className="input" placeholder="Jan 2023 - Present" value={ex.duration} onChange={(e) => updList("experience", i, "duration", e.target.value)} /></div>
          <div className="field sp2"><label>Description</label><textarea className="textarea" placeholder="What you did and the impact you had" value={ex.description} onChange={(e) => updList("experience", i, "description", e.target.value)} />
            <SuggestBtn label={ex.description ? "Improve with AI" : "Suggest with AI"} onText={(t) => updList("experience", i, "description", t)}
              build={() => `Write 2-3 concise, achievement-focused CV bullet points (return as short separate lines, no headings) for a ${ex.title || "professional"}${ex.company ? ` at ${ex.company}` : ""}.${ex.description ? ` Improve and tighten this draft: "${ex.description}".` : " Be specific and include realistic, quantified impact."} Return only the text.`} />
            <div className="ai-hint"><Sparkles size={11} /> Generates from the role above - edit freely after</div>
          </div>
        </div>
      </div>
    ))}
    <button className="add-row" onClick={() => addItem("experience", { company: "", title: "", duration: "", description: "" })}><Plus size={16} /> Add role</button>
  </>);
}
function ProjectsStep({ d, updList, addItem, rmItem }) {
  const lbl = { fontFamily: "'JetBrains Mono',monospace", fontSize: 11, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-3)" };
  return (<>
    <StepHead kick="Step 5 - Projects & Certificates" title="Projects & certificates" desc="Showcase work and credentials." />
    <div style={{ ...lbl, margin: "0 0 12px" }}>Projects</div>
    {d.projects.map((pr, i) => (
      <div className="card" key={i}>
        <div className="card-h"><div className="ct"><span className="ix">{i + 1}</span> Project</div>{d.projects.length > 1 && <button className="icon-btn" onClick={() => rmItem("projects", i)}><Trash2 size={16} /></button>}</div>
        <div className="grid2">
          <SmartField label="Project name" span2 hint="a software or project name" placeholder="Project title" value={pr.name} onChange={(e) => updList("projects", i, "name", e.target.value)} />
          <div className="field sp2"><label>Description</label><textarea className="textarea" placeholder="What it does, your role, the stack" value={pr.description} onChange={(e) => updList("projects", i, "description", e.target.value)} />
            <SuggestBtn label={pr.description ? "Improve with AI" : "Suggest with AI"} onText={(t) => updList("projects", i, "description", t)}
              build={() => `Write a concise 1-2 sentence CV project description for a project named "${pr.name || "my project"}".${pr.description ? ` Improve this draft: "${pr.description}".` : " Mention what it does, the tech used, and the impact."} Return only the text.`} />
          </div>
        </div>
      </div>
    ))}
    <button className="add-row" onClick={() => addItem("projects", { name: "", description: "" })}><Plus size={16} /> Add project</button>
    <div style={{ ...lbl, margin: "26px 0 12px" }}>Certificates</div>
    {d.certificates.map((c, i) => (
      <div className="card" key={i} style={{ paddingTop: 16, paddingBottom: 16 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "flex-end" }}>
          <div style={{ flex: 1 }}><SmartField label="Certificate name" hint="a certificate or credential name" placeholder="e.g. Google UX Design Certificate" value={c.name} onChange={(e) => updList("certificates", i, "name", e.target.value)} /></div>
          {d.certificates.length > 1 && <button className="icon-btn" style={{ marginBottom: 5 }} onClick={() => rmItem("certificates", i)}><Trash2 size={16} /></button>}
        </div>
      </div>
    ))}
    <button className="add-row" onClick={() => addItem("certificates", { name: "" })}><Plus size={16} /> Add certificate</button>
  </>);
}

/* AI step */
function AIStep({ d, set, update }) {
  return (<>
    <StepHead kick="Step 6 - AI Assist" title="Let AI sharpen it" desc="Objective, skills, grammar - plus advanced tools to tailor, score, and pitch." />
    <ObjectiveCard d={d} set={set} />
    <SuggestSkillsCard d={d} update={update} />
    <GrammarCard d={d} />
    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-3)", margin: "26px 0 14px" }}>Advanced AI</div>
    <TailorJobCard d={d} set={set} update={update} />
    <ATSReviewCard d={d} />
    <CoverLetterCard d={d} />
  </>);
}
function TailorJobCard({ d, set, update }) {
  const [jd, setJd] = useState(""), [loading, setLoading] = useState(false), [err, setErr] = useState(""), [res, setRes] = useState(null);
  const run = async () => {
    if (jd.trim().length < 30) return setErr("Paste the job description first.");
    setErr(""); setRes(null); setLoading(true);
    try {
      const out = await callClaude(`Tailor this candidate's CV to the target job. 
CANDIDATE CV:
${cvToText(d)}
TARGET JOB DESCRIPTION:
${jd}
Respond ONLY with JSON: {"objective":"rewritten objective tuned to this role (2-3 sentences)","addSkills":{"technical":["missing relevant skills the candidate likely has"],"soft":["..."]},"matched":["keywords from the JD already covered"],"missing":["important JD keywords not yet in the CV"],"tips":["2-4 short, concrete tailoring tips"]}`, { json: true, maxTokens: 1300 });
      setRes(out);
    } catch (e) { setErr(aiErr(e, "Couldn't tailor right now. Try again.")); }
    setLoading(false);
  };
  const addT = (s) => update((x) => x.skills.technical.includes(s) ? x : ({ ...x, skills: { ...x.skills, technical: [...x.skills.technical, s] } }));
  const addS = (s) => update((x) => x.skills.soft.includes(s) ? x : ({ ...x, skills: { ...x.skills, soft: [...x.skills.soft, s] } }));
  return (
    <div className="ai-card">
      <div className="ai-h"><div className="ai-ic"><Target size={19} /></div><div><div className="ai-t">Tailor to a job</div><div className="ai-d">Paste a job description - AI optimizes your CV and keywords for it.</div></div></div>
      <textarea className="textarea" placeholder="Paste the job description here" value={jd} onChange={(e) => setJd(e.target.value)} />
      <button className="btn btn-ai" style={{ marginTop: 12 }} onClick={run} disabled={loading}>{loading ? <><Loader2 size={16} className="spin" /> Tailoring</> : <><Target size={16} /> Tailor my CV</>}</button>
      {err && <div className="ai-err"><AlertCircle size={15} />{err}</div>}
      {res && <div className="ai-res">
        {res.objective && <><div className="ai-lbl">Optimized objective</div><p style={{ marginBottom: 10 }}>{res.objective}</p><button className="btn btn-ghost btn-sm" onClick={() => set("objective", res.objective)}>Apply objective</button></>}
        {(res.addSkills?.technical?.length > 0 || res.addSkills?.soft?.length > 0) && <><div className="ai-lbl" style={{ marginTop: 14 }}>Add these skills</div><div className="chips" style={{ marginTop: 0 }}>{(res.addSkills.technical || []).map((s, i) => <button className="chip sug" key={"t" + i} onClick={() => addT(s)}><Plus size={12} /> {s}</button>)}{(res.addSkills.soft || []).map((s, i) => <button className="chip sug" key={"s" + i} onClick={() => addS(s)}><Plus size={12} /> {s}</button>)}</div></>}
        {res.missing?.length > 0 && <><div className="ai-lbl" style={{ marginTop: 14 }}>Missing keywords</div><div>{res.missing.map((k, i) => <span className="mini-chip" key={i}>{k}</span>)}</div></>}
        {res.tips?.length > 0 && <ul className="fix-list">{res.tips.map((t, i) => <li key={i}><Sparkles size={13} /> {t}</li>)}</ul>}
      </div>}
    </div>
  );
}
function ATSReviewCard({ d }) {
  const [loading, setLoading] = useState(false), [err, setErr] = useState(""), [res, setRes] = useState(null);
  const run = async () => {
    setErr(""); setRes(null); setLoading(true);
    try {
      const out = await callClaude(`Act as an ATS and recruiter. Review this CV and score it.
CV:
${cvToText(d)}
Respond ONLY with JSON: {"score":0-100,"breakdown":[{"label":"Completeness","score":0-100},{"label":"Impact & metrics","score":0-100},{"label":"Keywords/ATS","score":0-100},{"label":"Clarity","score":0-100}],"strengths":["2-3 short strengths"],"fixes":["3-5 prioritized, concrete improvements"]}`, { json: true, maxTokens: 1100 });
      setRes(out);
    } catch (e) { setErr(aiErr(e, "Couldn't review right now. Try again.")); }
    setLoading(false);
  };
  return (
    <div className="ai-card">
      <div className="ai-h"><div className="ai-ic"><Gauge size={19} /></div><div><div className="ai-t">ATS score & review</div><div className="ai-d">A recruiter-style score with prioritized fixes.</div></div></div>
      <button className="btn btn-ai" onClick={run} disabled={loading}>{loading ? <><Loader2 size={16} className="spin" /> Scoring</> : <><Gauge size={16} /> Run ATS review</>}</button>
      {err && <div className="ai-err"><AlertCircle size={15} />{err}</div>}
      {res && <div className="ai-res">
        <div className="score-head"><Ring pct={Math.max(0, Math.min(100, res.score || 0))} size={64} stroke={6} /><div><div className="score-big">{res.score}<span style={{ fontSize: 15, color: "var(--text-3)" }}>/100</span></div><div style={{ fontSize: 12, color: "var(--text-3)" }}>overall match</div></div></div>
        {(res.breakdown || []).map((b, i) => <div className="bd-row" key={i}><div className="bd-top"><span>{b.label}</span><span className="v">{b.score}</span></div><div className="bd-bar"><div className="bd-fill" style={{ width: `${Math.max(0, Math.min(100, b.score))}%` }} /></div></div>)}
        {res.fixes?.length > 0 && <><div className="ai-lbl" style={{ marginTop: 14 }}>Top fixes</div><ul className="fix-list">{res.fixes.map((f, i) => <li key={i}><ArrowRight size={13} /> {f}</li>)}</ul></>}
      </div>}
    </div>
  );
}
function CoverLetterCard({ d }) {
  const [role, setRole] = useState(""), [company, setCompany] = useState(""), [loading, setLoading] = useState(false), [err, setErr] = useState(""), [text, setText] = useState("");
  const run = async () => {
    setErr(""); setText(""); setLoading(true);
    try {
      setText(await callClaude(`Write a concise, confident cover letter (max 220 words) for this candidate applying${role ? ` for the role of ${role}` : ""}${company ? ` at ${company}` : ""}. Use specifics from the CV. No clichés, no placeholders like [Your Name]. Sign off with the candidate's name.
CV:
${cvToText(d)}
Return ONLY the cover letter text.`, { maxTokens: 1300 }));
    } catch (e) { setErr(aiErr(e, "Couldn't generate right now. Try again.")); }
    setLoading(false);
  };
  return (
    <div className="ai-card">
      <div className="ai-h"><div className="ai-ic"><Send size={18} /></div><div><div className="ai-t">Cover letter</div><div className="ai-d">A tailored letter built from your CV.</div></div></div>
      <div className="grid2"><Field label="Target role" optional placeholder="Frontend Engineer" value={role} onChange={(e) => setRole(e.target.value)} /><Field label="Company" optional placeholder="Company name" value={company} onChange={(e) => setCompany(e.target.value)} /></div>
      <button className="btn btn-ai" style={{ marginTop: 14 }} onClick={run} disabled={loading}>{loading ? <><Loader2 size={16} className="spin" /> Writing</> : <><Send size={16} /> Generate cover letter</>}</button>
      {err && <div className="ai-err"><AlertCircle size={15} />{err}</div>}
      {text && <div className="ai-res"><div className="ai-lbl"><BadgeCheck size={13} /> Cover letter</div><p style={{ whiteSpace: "pre-wrap" }}>{text}</p><button className="btn btn-ghost btn-sm" style={{ marginTop: 12 }} onClick={() => navigator.clipboard?.writeText(text)}>Copy letter</button></div>}
    </div>
  );
}
function ObjectiveCard({ d, set }) {
  const [loading, setLoading] = useState(false), [err, setErr] = useState("");
  const run = async () => {
    setErr(""); setLoading(true);
    try {
      const out = await callClaude(`Write a concise professional CV career objective in first person (2-3 sentences, max 55 words). No clichés like "hardworking" or "passionate". Be specific.
Name: ${d.personal.name || "candidate"}
Education: ${d.education.map((e) => `${e.degree} ${e.institute}`).join("; ") || "n/a"}
Skills: ${d.skills.technical.join(", ") || "n/a"}
Experience: ${d.experience.map((e) => `${e.title} at ${e.company}`).join("; ") || "entry level"}
Return ONLY the objective text.`);
      set("objective", out);
    } catch (e) { setErr(aiErr(e, "Couldn't generate right now. Try again.")); }
    setLoading(false);
  };
  return (
    <div className="ai-card">
      <div className="ai-h"><div className="ai-ic"><Wand2 size={19} /></div><div><div className="ai-t">Generate career objective</div><div className="ai-d">A tailored summary from your details.</div></div></div>
      <button className="btn btn-ai" onClick={run} disabled={loading}>{loading ? <><Loader2 size={16} className="spin" /> Writing</> : <><Sparkles size={16} /> {d.objective ? "Regenerate" : "Generate objective"}</>}</button>
      {err && <div className="ai-err"><AlertCircle size={15} />{err}</div>}
      {d.objective && <div className="ai-res"><div className="ai-lbl"><BadgeCheck size={13} /> Editable</div><textarea className="textarea" style={{ background: "var(--surface-2)" }} value={d.objective} onChange={(e) => set("objective", e.target.value)} /></div>}
    </div>
  );
}
function SuggestSkillsCard({ d, update }) {
  const [loading, setLoading] = useState(false), [err, setErr] = useState(""), [sug, setSug] = useState(null);
  const run = async () => {
    setErr(""); setLoading(true); setSug(null);
    try {
      const out = await callClaude(`Suggest relevant skills for this candidate, not repeating ones already listed.
Degree: ${d.education.map((e) => e.degree).join(", ") || "n/a"}
Experience: ${d.experience.map((e) => e.title).join(", ") || "n/a"}
Already technical: ${d.skills.technical.join(", ") || "none"}
Already soft: ${d.skills.soft.join(", ") || "none"}
Respond ONLY with JSON, no markdown: {"technical":["..."],"soft":["..."]} (max 8 technical, 6 soft).`, { json: true });
      setSug(out);
    } catch (e) { setErr(aiErr(e, "Couldn't fetch suggestions. Try again.")); }
    setLoading(false);
  };
  const addT = (s) => update((x) => ({ ...x, skills: { ...x.skills, technical: [...x.skills.technical, s] } }));
  const addS = (s) => update((x) => ({ ...x, skills: { ...x.skills, soft: [...x.skills.soft, s] } }));
  return (
    <div className="ai-card">
      <div className="ai-h"><div className="ai-ic"><Sparkles size={19} /></div><div><div className="ai-t">Suggest skills</div><div className="ai-d">Tap a suggestion to add it.</div></div></div>
      <button className="btn btn-ai" onClick={run} disabled={loading}>{loading ? <><Loader2 size={16} className="spin" /> Thinking</> : <><Sparkles size={16} /> Suggest skills</>}</button>
      {err && <div className="ai-err"><AlertCircle size={15} />{err}</div>}
      {sug && <div className="ai-res">
        <div className="ai-lbl">Technical</div>
        <div className="chips" style={{ marginTop: 0 }}>{sug.technical?.map((s, i) => d.skills.technical.includes(s) ? <span className="chip" key={i}><Check size={13} style={{ color: "var(--ok)" }} /> {s}</span> : <button className="chip sug" key={i} onClick={() => addT(s)}><Plus size={12} /> {s}</button>)}</div>
        <div className="ai-lbl" style={{ marginTop: 14 }}>Soft</div>
        <div className="chips" style={{ marginTop: 0 }}>{sug.soft?.map((s, i) => d.skills.soft.includes(s) ? <span className="chip" key={i}><Check size={13} style={{ color: "var(--ok)" }} /> {s}</span> : <button className="chip sug" key={i} onClick={() => addS(s)}><Plus size={12} /> {s}</button>)}</div>
      </div>}
    </div>
  );
}
function GrammarCard({ d }) {
  const targets = [
    d.objective ? { label: "Career objective", text: d.objective } : null,
    ...d.experience.map((e, i) => e.description ? { label: `Experience ${i + 1}`, text: e.description } : null),
    ...d.projects.map((p, i) => p.description ? { label: `Project ${i + 1}`, text: p.description } : null),
  ].filter(Boolean);
  const [sel, setSel] = useState(0), [loading, setLoading] = useState(false), [err, setErr] = useState(""), [fixed, setFixed] = useState("");
  const run = async () => {
    setErr(""); setFixed(""); setLoading(true);
    try { setFixed(await callClaude(`Proofread and correct grammar, spelling, punctuation and clarity. Keep it professional and concise; add no new facts. Return ONLY corrected text.\n"""${targets[sel].text}"""`)); }
    catch (e) { setErr(aiErr(e, "Couldn't check that. Try again.")); }
    setLoading(false);
  };
  return (
    <div className="ai-card">
      <div className="ai-h"><div className="ai-ic"><BadgeCheck size={19} /></div><div><div className="ai-t">Check grammar</div><div className="ai-d">Pick a section to proofread.</div></div></div>
      {targets.length === 0 ? (
        <div className="ai-err" style={{ background: "var(--surface-2)", color: "var(--text-2)" }}><AlertCircle size={15} /> Add an objective or descriptions first.</div>
      ) : (<>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <select className="input" style={{ maxWidth: 280 }} value={sel} onChange={(e) => { setSel(Number(e.target.value)); setFixed(""); setErr(""); }}>{targets.map((t, i) => <option key={i} value={i}>{t.label}</option>)}</select>
          <button className="btn btn-ai" onClick={run} disabled={loading}>{loading ? <><Loader2 size={16} className="spin" /> Checking</> : <><BadgeCheck size={16} /> Check</>}</button>
        </div>
        {err && <div className="ai-err"><AlertCircle size={15} />{err}</div>}
        {fixed && <div className="ai-res"><div className="ai-lbl"><BadgeCheck size={13} /> Corrected</div><p style={{ whiteSpace: "pre-wrap" }}>{fixed}</p><button className="btn btn-ghost btn-sm" style={{ marginTop: 12 }} onClick={() => navigator.clipboard?.writeText(fixed)}>Copy text</button></div>}
      </>)}
    </div>
  );
}

/* template step */
function TemplateStep({ d, set }) {
  const isCustom = d.template === "custom";
  const ct = { ...CUSTOM_DEFAULT, ...(d.customTheme || {}) };
  const setCT = (k, v) => set(`customTheme.${k}`, v);
  return (<>
    <StepHead kick="Step 7 - Template" title="Choose a template" desc="Eight designs, or build your own. The preview updates instantly." />
    {TEMPLATES.map((t) => {
      const sel = d.template === t.id;
      return (
        <button key={t.id} className="card" style={{ display: "flex", alignItems: "center", gap: 16, width: "100%", textAlign: "left", borderColor: sel ? "var(--accent)" : "var(--border)", boxShadow: sel ? "0 0 0 3px var(--accent-wash)" : "none" }} onClick={() => set("template", t.id)}>
          <div style={{ width: 64, height: 80, borderRadius: 8, overflow: "hidden", border: "1px solid var(--border)", flexShrink: 0, background: "#fff", display: "flex", justifyContent: "center" }}>
            <div style={{ zoom: 0.084 }}><CVDocument data={{ ...sampleData(), template: t.id }} /></div>
          </div>
          <div style={{ flex: 1 }}><div className="disp" style={{ fontSize: 16, fontWeight: 600 }}>{t.name}</div><div style={{ fontSize: 13, color: "var(--text-3)", marginTop: 2 }}>{t.tag}</div></div>
          {sel && <span className="tpl-tick"><Check size={13} /></span>}
        </button>
      );
    })}

    <button className="card" style={{ display: "flex", alignItems: "center", gap: 16, width: "100%", textAlign: "left", borderColor: isCustom ? "var(--accent)" : "var(--border)", boxShadow: isCustom ? "0 0 0 3px var(--accent-wash)" : "none", borderStyle: isCustom ? "solid" : "dashed" }} onClick={() => set("template", "custom")}>
      <div style={{ width: 64, height: 80, borderRadius: 8, border: "1px dashed var(--border-2)", flexShrink: 0, display: "grid", placeItems: "center", color: "var(--accent)" }}><Palette size={22} /></div>
      <div style={{ flex: 1 }}><div className="disp" style={{ fontSize: 16, fontWeight: 600 }}>Make your own</div><div style={{ fontSize: 13, color: "var(--text-3)", marginTop: 2 }}>Pick layout, colors & fonts</div></div>
      {isCustom && <span className="tpl-tick"><Check size={13} /></span>}
    </button>

    {isCustom && (
      <div className="card" style={{ marginTop: 4 }}>
        <div className="card-h"><div className="ct"><Palette size={15} style={{ color: "var(--accent)" }} /> Customize</div></div>
        <div className="field" style={{ marginBottom: 16 }}>
          <label><Type size={11} style={{ verticalAlign: "-1px" }} /> Layout</label>
          <div className="seg">
            {[["split", "Two-column"], ["single", "Single column"], ["banner", "Banner header"]].map(([v, l]) => (
              <button key={v} className={ct.engine === v ? "on" : ""} onClick={() => setCT("engine", v)}>{l}</button>
            ))}
          </div>
        </div>
        <div className="field" style={{ marginBottom: 16 }}>
          <label><Palette size={11} style={{ verticalAlign: "-1px" }} /> Accent color</label>
          <div className="swatches">
            {ACCENT_SWATCHES.map((c) => (
              <button key={c} className={`swatch ${ct.accent === c ? "on" : ""}`} style={{ background: c }} onClick={() => { setCT("accent", c); setCT("accent2", c); }} aria-label={c} />
            ))}
            <input type="color" value={ct.accent} onChange={(e) => { setCT("accent", e.target.value); setCT("accent2", e.target.value); }} style={{ width: 34, height: 34, borderRadius: 9, border: "1px solid var(--border-2)", padding: 0, background: "none", cursor: "pointer" }} />
          </div>
        </div>
        <div className="field" style={{ marginBottom: 6 }}>
          <label>Heading font</label>
          <div className="seg">
            {[["sans", "Sans"], ["serif", "Serif"], ["mono", "Mono"]].map(([v, l]) => (
              <button key={v} className={ct.heading === v ? "on" : ""} onClick={() => setCT("heading", v)}>{l}</button>
            ))}
          </div>
        </div>
        <div className="toggle-row"><span className="tl">Uppercase name</span><button className={`switch ${ct.upper ? "on" : ""}`} onClick={() => setCT("upper", !ct.upper)} aria-label="Uppercase name" /></div>
        {ct.engine !== "single" && <div className="toggle-row"><span className="tl">Show photo</span><button className={`switch ${ct.photo !== false ? "on" : ""}`} onClick={() => setCT("photo", !(ct.photo !== false))} aria-label="Show photo" /></div>}
      </div>
    )}
  </>);
}

/* preview / export */
function PreviewExport({ d, set, onShare, onDraft }) {
  const downloadPdf = () => {
    const fileName = (d.personal && d.personal.name ? d.personal.name.replace(/[^a-z0-9]+/gi, "_") : "My") + "_CV";
    try {
      const blob = cvToPdfBlob(d);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = fileName + ".pdf";
      document.body.appendChild(a); a.click();
      setTimeout(() => { try { a.remove(); URL.revokeObjectURL(url); } catch (e) {} }, 800);
    } catch (e) {
      try { window.print(); } catch (_) {}
    }
  };

  return (
    <>
      <div className="pv-bar">
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Eye size={17} style={{ color: "var(--accent)" }} /><strong style={{ fontSize: 15 }}>Preview</strong>
          <div className="pv-switch">{TEMPLATES.map((t) => <button key={t.id} className={d.template === t.id ? "on" : ""} onClick={() => set("template", t.id)}>{t.name}</button>)}</div>
        </div>
        <div className="pv-actions">
          {onDraft && <button className="btn btn-ghost" onClick={onDraft}><FileText size={15} /> Save as draft</button>}
          {onShare && <button className="btn btn-ghost" onClick={onShare}><Send size={15} /> Share</button>}
          <button className="btn btn-pri" onClick={downloadPdf}><Download size={16} /> Download PDF</button>
        </div>
      </div>
      <div className="pv-stage cv-export"><CVDocument data={d} /></div>
    </>
  );
}

function SharedView({ title, data, theme, onToggle }) {
  const downloadPdf = () => {
    const fileName = (data.personal && data.personal.name ? data.personal.name.replace(/[^a-z0-9]+/gi, "_") : "CV");
    try {
      const blob = cvToPdfBlob(data);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a"); a.href = url; a.download = fileName + ".pdf";
      document.body.appendChild(a); a.click();
      setTimeout(() => { try { a.remove(); URL.revokeObjectURL(url); } catch (e) {} }, 800);
    } catch (e) {}
  };
  const home = (typeof window !== "undefined") ? (window.location.origin + window.location.pathname) : "#";
  return (
    <div className={`cvm shared-root ${theme === "light" ? "light" : ""}`}><style>{CSS}</style>
      <header className="shared-bar">
        <Wordmark height={28} />
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <button className={`theme-toggle ${theme}`} onClick={onToggle} aria-label="Toggle theme"><span className="tt-thumb" /><Sun size={13} className="tt-s" /><Moon size={13} className="tt-m" /></button>
          <button className="btn btn-pri" onClick={downloadPdf}><Download size={16} /> Download PDF</button>
        </div>
      </header>
      <div className="shared-body">
        <div className="shared-tag"><Eye size={13} /> Shared CV{title ? " · " + title : ""}</div>
        <div className="pv-stage cv-export"><CVDocument data={data} /></div>
        <a className="shared-cta" href={home}>Create your own CV with GoCV <ArrowRight size={15} /></a>
      </div>
    </div>
  );
}

/* ════════ CV RENDERERS (theme-driven) ════════ */
const has = (arr, fn) => arr.some(fn);
function CVDocument({ data }) {
  const th = themeFor(data.template, data.customTheme);
  const cls = `cv-sheet hf-${th.heading || "sans"}${th.upper ? " up" : ""}`;
  const style = { "--ca": th.accent, "--ca2": th.accent2 || th.accent, "--cink": th.ink || "#19191C" };
  let body;
  if (th.engine === "single") body = <CVSingle f={data} />;
  else if (th.engine === "banner") body = <CVBanner f={data} th={th} />;
  else body = <CVSplit f={data} th={th} />;
  return <div className={cls} style={style}>{body}</div>;
}
function CVSingle({ f }) {
  const p = f.personal;
  return (
    <div className="t-simple">
      <div className="t-name disp">{p.name || "Your Name"}</div>
      <div className="t-contact">{p.email && <span><Mail size={12} /> {p.email}</span>}{p.phone && <span><Phone size={12} /> {p.phone}</span>}{p.address && <span><MapPin size={12} /> {p.address}</span>}</div>
      {f.objective && <div className="t-sec"><div className="t-sec-h">Objective</div><p className="t-desc" style={{ marginTop: 0 }}>{f.objective}</p></div>}
      {has(f.experience, (e) => e.company || e.title) && <div className="t-sec"><div className="t-sec-h">Experience</div>{f.experience.filter((e) => e.company || e.title).map((e, i) => <div className="t-item" key={i}><div className="t-row"><div><span className="t-role">{e.title}</span>{e.company && <span className="t-org"> · {e.company}</span>}</div><span className="t-when">{e.duration}</span></div>{e.description && <p className="t-desc">{e.description}</p>}</div>)}</div>}
      {has(f.education, (e) => e.degree || e.institute) && <div className="t-sec"><div className="t-sec-h">Education</div>{f.education.filter((e) => e.degree || e.institute).map((e, i) => <div className="t-item" key={i}><div className="t-row"><div><span className="t-role">{e.degree}</span>{e.institute && <span className="t-org"> · {e.institute}</span>}</div><span className="t-when">{e.year}</span></div>{e.cgpa && <p className="t-desc">CGPA / Marks: {e.cgpa}</p>}</div>)}</div>}
      {(f.skills.technical.length > 0 || f.skills.soft.length > 0) && <div className="t-sec"><div className="t-sec-h">Skills</div>{f.skills.technical.length > 0 && <p className="t-desc" style={{ marginTop: 0 }}><strong>Technical:</strong> {f.skills.technical.join(", ")}</p>}{f.skills.soft.length > 0 && <p className="t-desc"><strong>Soft:</strong> {f.skills.soft.join(", ")}</p>}</div>}
      {has(f.projects, (p2) => p2.name) && <div className="t-sec"><div className="t-sec-h">Projects</div>{f.projects.filter((p2) => p2.name).map((p2, i) => <div className="t-item" key={i}><span className="t-role">{p2.name}</span>{p2.description && <p className="t-desc">{p2.description}</p>}</div>)}</div>}
      {has(f.certificates, (c) => c.name) && <div className="t-sec"><div className="t-sec-h">Certificates</div><p className="t-desc" style={{ marginTop: 0 }}>{f.certificates.filter((c) => c.name).map((c) => c.name).join(" · ")}</p></div>}
    </div>
  );
}
function CVSplit({ f, th }) {
  const p = f.personal;
  const role = f.experience.find((e) => e.title)?.title || f.education.find((e) => e.degree)?.degree || "";
  const showPhoto = th.photo !== false;
  return (
    <div className="t-pro">
      <div className="t-side">
        {showPhoto && (p.photo ? <img className="t-photo" src={p.photo} alt="" /> : <div className="t-photo-ph"><User size={32} /></div>)}
        <div className="t-side-h">Contact</div>
        {p.email && <div className="ct"><Mail size={12} /> {p.email}</div>}{p.phone && <div className="ct"><Phone size={12} /> {p.phone}</div>}{p.address && <div className="ct"><MapPin size={12} /> {p.address}</div>}{p.fatherName && <div className="ct"><User size={12} /> S/O {p.fatherName}</div>}
        {f.skills.technical.length > 0 && <><div className="t-side-h">Technical</div><ul>{f.skills.technical.map((s, i) => <li key={i}>{s}</li>)}</ul></>}
        {f.skills.soft.length > 0 && <><div className="t-side-h">Soft skills</div><ul>{f.skills.soft.map((s, i) => <li key={i}>{s}</li>)}</ul></>}
        {has(f.certificates, (c) => c.name) && <><div className="t-side-h">Certificates</div><ul>{f.certificates.filter((c) => c.name).map((c, i) => <li key={i}>{c.name}</li>)}</ul></>}
      </div>
      <div className="t-main">
        <div className="t-name disp">{p.name || "Your Name"}</div>{role && <div className="t-title">{role}</div>}
        {f.objective && <div className="t-sec"><div className="t-sec-h">Profile</div><p className="t-desc" style={{ marginTop: 0 }}>{f.objective}</p></div>}
        {has(f.experience, (e) => e.company || e.title) && <div className="t-sec"><div className="t-sec-h">Experience</div>{f.experience.filter((e) => e.company || e.title).map((e, i) => <div className="t-item" key={i}><div className="t-row"><span className="t-role">{e.title}</span><span className="t-when">{e.duration}</span></div>{e.company && <div className="t-org">{e.company}</div>}{e.description && <p className="t-desc">{e.description}</p>}</div>)}</div>}
        {has(f.education, (e) => e.degree || e.institute) && <div className="t-sec"><div className="t-sec-h">Education</div>{f.education.filter((e) => e.degree || e.institute).map((e, i) => <div className="t-item" key={i}><div className="t-row"><span className="t-role">{e.degree}</span><span className="t-when">{e.year}</span></div>{e.institute && <div className="t-org">{e.institute}</div>}{e.cgpa && <p className="t-desc">CGPA / Marks: {e.cgpa}</p>}</div>)}</div>}
        {has(f.projects, (p2) => p2.name) && <div className="t-sec"><div className="t-sec-h">Projects</div>{f.projects.filter((p2) => p2.name).map((p2, i) => <div className="t-item" key={i}><span className="t-role">{p2.name}</span>{p2.description && <p className="t-desc">{p2.description}</p>}</div>)}</div>}
      </div>
    </div>
  );
}
function CVBanner({ f, th }) {
  const p = f.personal;
  const role = f.experience.find((e) => e.title)?.title || f.education.find((e) => e.degree)?.degree || "";
  const showPhoto = th.photo !== false;
  return (
    <div className="t-modern">
      <div className="t-banner">
        {showPhoto && (p.photo ? <img className="t-photo" src={p.photo} alt="" /> : <div className="t-photo-ph"><User size={30} color="#fff" /></div>)}
        <div><div className="t-name disp">{p.name || "Your Name"}</div>{role && <div className="t-title">{role}</div>}<div className="t-contact">{p.email && <span><Mail size={11} /> {p.email}</span>}{p.phone && <span><Phone size={11} /> {p.phone}</span>}{p.address && <span><MapPin size={11} /> {p.address}</span>}</div></div>
      </div>
      <div className="t-body">
        {f.objective && <div className="t-sec"><div className="t-sec-h"><span className="dot" /> Profile</div><p className="t-desc" style={{ marginTop: 0 }}>{f.objective}</p></div>}
        {has(f.experience, (e) => e.company || e.title) && <div className="t-sec"><div className="t-sec-h"><span className="dot" /> Experience</div>{f.experience.filter((e) => e.company || e.title).map((e, i) => <div className="t-item" key={i}><div className="t-row"><span className="t-role">{e.title}</span><span className="t-when">{e.duration}</span></div>{e.company && <div className="t-org">{e.company}</div>}{e.description && <p className="t-desc">{e.description}</p>}</div>)}</div>}
        {has(f.education, (e) => e.degree || e.institute) && <div className="t-sec"><div className="t-sec-h"><span className="dot" /> Education</div>{f.education.filter((e) => e.degree || e.institute).map((e, i) => <div className="t-item" key={i}><div className="t-row"><span className="t-role">{e.degree}</span><span className="t-when">{e.year}</span></div>{e.institute && <div className="t-org">{e.institute}{e.cgpa ? ` · ${e.cgpa}` : ""}</div>}</div>)}</div>}
        {(f.skills.technical.length > 0 || f.skills.soft.length > 0) && <div className="t-sec"><div className="t-sec-h"><span className="dot" /> Skills</div><div className="t-tags">{[...f.skills.technical, ...f.skills.soft].map((s, i) => <span className="t-tag" key={i}>{s}</span>)}</div></div>}
        {has(f.projects, (p2) => p2.name) && <div className="t-sec"><div className="t-sec-h"><span className="dot" /> Projects</div>{f.projects.filter((p2) => p2.name).map((p2, i) => <div className="t-item" key={i}><span className="t-role">{p2.name}</span>{p2.description && <p className="t-desc">{p2.description}</p>}</div>)}</div>}
        {has(f.certificates, (c) => c.name) && <div className="t-sec"><div className="t-sec-h"><span className="dot" /> Certificates</div><div className="t-tags">{f.certificates.filter((c) => c.name).map((c, i) => <span className="t-tag" key={i}>{c.name}</span>)}</div></div>}
      </div>
    </div>
  );
}

/* ════════ JOB MATCH ════════ */
const JOB_PROMPT = `You are a global career advisor. From the candidate's CV below, list job roles worldwide that best fit them, favouring roles commonly hiring now (include remote-friendly ones).
Respond ONLY with compact JSON, no markdown, no extra keys:
{"summary":"6-10 words on the profile","roles":[{"title":"searchable job title","level":"Entry|Mid|Senior|Lead","fit":85,"why":"under 12 words","industries":["x","y"],"regions":["Remote","Country"],"platforms":["LinkedIn","Indeed"]}]}
Give exactly 5 roles, best fit first. Keep every string short (2-3 words for list items).`;
function JobMatch({ cvs }) {
  const [mode, setMode] = useState("saved");
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [savedId, setSavedId] = useState(cvs[0]?.id || "");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [result, setResult] = useState(null);
  const fileRef = useRef(null);

  const pickFile = (f) => { if (!f) return; setFile(f); setErr(""); };
  const onDrop = (e) => { e.preventDefault(); pickFile(e.dataTransfer.files?.[0]); };

  const run = async () => {
    setErr(""); setResult(null);
    let content;
    try {
      if (mode === "upload") {
        if (!file) { setErr("Please choose a CV file first."); return; }
        const b64 = await fileToB64(file);
        if (file.type === "application/pdf") content = [{ type: "document", source: { type: "base64", media_type: "application/pdf", data: b64 } }, { type: "text", text: JOB_PROMPT }];
        else if (file.type.startsWith("image/")) content = [{ type: "image", source: { type: "base64", media_type: file.type, data: b64 } }, { type: "text", text: JOB_PROMPT }];
        else { const txt = await file.text(); content = [{ type: "text", text: JOB_PROMPT + "\n\nCANDIDATE CV:\n" + txt }]; }
      } else if (mode === "paste") {
        if (text.trim().length < 30) { setErr("Please paste a bit more of your CV."); return; }
        content = [{ type: "text", text: JOB_PROMPT + "\n\nCANDIDATE CV:\n" + text }];
      } else {
        const cv = cvs.find((c) => c.id === savedId);
        if (!cv) { setErr("Pick a saved CV."); return; }
        content = [{ type: "text", text: JOB_PROMPT + "\n\nCANDIDATE CV:\n" + cvToText(cv.data) }];
      }
    } catch (_) { setErr("Couldn't read that file. Try another."); return; }
    setLoading(true);
    try {
      const out = await callClaudeContent(content, { json: true, maxTokens: 1000 });
      setResult(out);
    } catch (e) { setErr(aiErr(e, "Something went wrong. Please try again.")); }
    setLoading(false);
  };

  return (
    <>
      <div className="dash-hero">
        <h1 className="disp">Find jobs across the world</h1>
        <p>Upload, paste, or pick a CV and AI maps it to the best-fit roles worldwide - then gives you direct links to live, currently-open positions (including remote) for each one.</p>
      </div>
      <div className="card">
        <div className="seg">
          <button className={`seg-b ${mode === "saved" ? "on" : ""}`} onClick={() => setMode("saved")}><FileText size={15} /> Saved CV</button>
          <button className={`seg-b ${mode === "upload" ? "on" : ""}`} onClick={() => setMode("upload")}><FileUp size={15} /> Upload</button>
          <button className={`seg-b ${mode === "paste" ? "on" : ""}`} onClick={() => setMode("paste")}><Type size={15} /> Paste</button>
        </div>
        {mode === "saved" && (
          cvs.length === 0
            ? <p className="muted" style={{ margin: "6px 2px" }}>No saved CVs yet - create one first, or use Upload / Paste.</p>
            : <div className="field"><label>Choose one of your CVs ({cvs.length})</label>
                <div className="jm-cvs">
                  {cvs.map((c) => (
                    <button key={c.id} className={`jm-cv ${savedId === c.id ? "on" : ""}`} onClick={() => setSavedId(c.id)}>
                      <span className="jm-cv-ic"><FileText size={16} /></span>
                      <span className="jm-cv-meta">
                        <span className="jm-cv-t">{c.title || titleOf(c)}</span>
                        <span className="jm-cv-s">{(c.data.personal && c.data.personal.name) || "Untitled"} · {(TEMPLATES.find((t) => t.id === c.data.template) || {}).name || "CV"}</span>
                      </span>
                      {savedId === c.id && <Check size={17} className="jm-cv-chk" />}
                    </button>
                  ))}
                </div>
              </div>
        )}
        {mode === "upload" && (
          <div className="drop" onClick={() => fileRef.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={onDrop}>
            <input ref={fileRef} type="file" accept=".pdf,image/*,.txt" hidden onChange={(e) => pickFile(e.target.files?.[0])} />
            <Upload size={22} />
            {file ? <span className="file-pill"><FileText size={13} /> {file.name}</span> : <><b>Drop your CV here</b><small>PDF, image, or .txt</small></>}
          </div>
        )}
        {mode === "paste" && (
          <div className="field"><label>Paste your CV text</label><textarea className="textarea" style={{ minHeight: 150 }} placeholder="Paste your full CV / resume text here" value={text} onChange={(e) => setText(e.target.value)} /></div>
        )}
        {err && <div className="ai-suggest-err" style={{ marginTop: 10 }}>{err}</div>}
        <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={run} disabled={loading}>
          {loading ? <><Loader2 size={16} className="spin" /> Finding roles</> : <><Target size={16} /> Find matching jobs</>}
        </button>
      </div>

      {result && (
        <div style={{ marginTop: 20 }}>
          {result.summary && <div className="job-summary"><Sparkles size={14} /> {result.summary}</div>}
          {(result.roles || []).map((r, i) => {
            const q = encodeURIComponent(r.title || "");
            const slug = (r.title || "job").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
            const links = [
              { name: "LinkedIn", url: `https://www.linkedin.com/jobs/search/?keywords=${q}&location=Worldwide` },
              { name: "Indeed", url: `https://www.indeed.com/jobs?q=${q}` },
              { name: "Google Jobs", url: `https://www.google.com/search?q=${q}+jobs&ibp=htl;jobs` },
              { name: "RemoteOK", url: `https://remoteok.com/remote-${slug}-jobs` },
              { name: "Wellfound", url: `https://wellfound.com/role/r/${slug}` },
            ];
            return (
              <div className="job-card reveal" style={{ animationDelay: `${i * 60}ms` }} key={i}>
                <div className="job-top">
                  <div className="job-title">{r.title}{r.level && <span className="lvl-pill">{r.level}</span>}</div>
                  {typeof r.fit === "number" && <span className="fit-pill"><Target size={12} /> {r.fit}% match</span>}
                </div>
                {r.why && <div className="job-why">{r.why}</div>}
                <div className="job-grid">
                  {r.industries?.length > 0 && <div><div className="jg-l"><Building2 size={11} /> Industries</div>{r.industries.map((x, k) => <span className="mini-chip" key={k}>{x}</span>)}</div>}
                  {r.companies?.length > 0 && <div><div className="jg-l"><Briefcase size={11} /> Example employers</div>{r.companies.map((x, k) => <span className="mini-chip" key={k}>{x}</span>)}</div>}
                  {r.regions?.length > 0 && <div><div className="jg-l"><Globe size={11} /> Hiring in</div>{r.regions.map((x, k) => <span className="mini-chip" key={k}>{x}</span>)}</div>}
                  {r.platforms?.length > 0 && <div><div className="jg-l"><ExternalLink size={11} /> Suggested on</div>{r.platforms.map((x, k) => <span className="mini-chip apply" key={k}>{x}</span>)}</div>}
                </div>
                <div className="job-links">
                  <div className="job-links-l"><Globe size={11} /> See live openings worldwide</div>
                  {links.map((l) => <a className="job-link" key={l.name} href={l.url} target="_blank" rel="noopener noreferrer">{l.name} <ExternalLink size={12} /></a>)}
                </div>
              </div>
            );
          })}
          <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 12, textAlign: "center" }}>The links above open real, current job searches worldwide for each role. Verify requirements before applying.</p>
        </div>
      )}
    </>
  );
}

/* ════════ AI CV BUILDER (guided generation) ════════ */
function AIBuilder({ onCreate }) {
  const [src, setSrc] = useState("write");
  const [prompt, setPrompt] = useState("");
  const [file, setFile] = useState(null);
  const [role, setRole] = useState("");
  const [template, setTemplate] = useState("professional");
  const [tone, setTone] = useState("Professional");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const fileRef = useRef(null);
  const TONES = ["Professional", "Impactful", "Friendly", "Concise"];
  const SCHEMA = `{"personal":{"name":"","fatherName":"","email":"","phone":"","address":""},"objective":"","education":[{"degree":"","institute":"","year":"","cgpa":""}],"skills":{"technical":[],"soft":[]},"experience":[{"company":"","title":"","duration":"","description":""}],"projects":[{"name":"","description":""}],"certificates":[{"name":""}]}`;

  const pickFile = (f) => { if (f) { setFile(f); setErr(""); } };

  const buildData = (gen) => {
    const base = blankData();
    const arr = (x, map, fb) => (x && x.length ? x.map(map) : fb);
    return {
      ...base, template,
      personal: { ...base.personal, ...(gen.personal || {}), photo: null },
      objective: gen.objective || "",
      education: arr(gen.education, (e) => ({ degree: e.degree || "", institute: e.institute || "", year: e.year || "", cgpa: e.cgpa || "" }), base.education),
      skills: { technical: gen.skills?.technical || [], soft: gen.skills?.soft || [] },
      experience: arr(gen.experience, (e) => ({ company: e.company || "", title: e.title || "", duration: e.duration || "", description: e.description || "" }), base.experience),
      projects: arr(gen.projects, (p) => ({ name: p.name || "", description: p.description || "" }), base.projects),
      certificates: arr(gen.certificates, (c) => ({ name: c.name || "" }), base.certificates),
    };
  };

  const run = async () => {
    setErr("");
    if (src === "write" && prompt.trim().length < 25) return setErr("Tell the AI a bit more about you so it can build an accurate CV.");
    if (src === "upload" && !file) return setErr("Upload a PDF (or image / .txt) with your details first.");
    setLoading(true);
    try {
      const instr = `You are a professional CV writer. Build a complete, recruiter-ready CV. Tone: ${tone}.${role ? ` Target role: ${role}.` : ""}
Respond ONLY with JSON in EXACTLY this shape. Fill realistically; leave a string "" only if truly unknown. Write strong, quantified experience descriptions. Provide 5-8 technical skills and 3-5 soft skills.
${SCHEMA}`;
      let gen;
      if (src === "write") {
        gen = await callClaude(instr + "\n\nUSER DESCRIPTION:\n" + prompt, { json: true, maxTokens: 3000 });
      } else {
        const b64 = await fileToB64(file);
        let content;
        if (file.type === "application/pdf") content = [{ type: "document", source: { type: "base64", media_type: "application/pdf", data: b64 } }, { type: "text", text: instr + "\n\nThe attached document contains the candidate's raw details - turn it into the CV." }];
        else if (file.type.startsWith("image/")) content = [{ type: "image", source: { type: "base64", media_type: file.type, data: b64 } }, { type: "text", text: instr + "\n\nThe attached image contains the candidate's raw details - turn it into the CV." }];
        else { const txt = await file.text(); content = [{ type: "text", text: instr + "\n\nCANDIDATE DETAILS:\n" + txt }]; }
        gen = await callClaudeContent(content, { json: true, maxTokens: 3000 });
      }
      onCreate(buildData(gen), gen.personal?.name ? `${gen.personal.name}'s CV` : "AI-generated CV");
    } catch (e) {
      setErr(aiErr(e, src === "upload" ? "Couldn't read that file. Try a clearer PDF, or switch to Describe and type your details." : "Couldn't generate the CV. Try rephrasing or adding more detail."));
    }
    setLoading(false);
  };

  return (
    <>
      <div className="dash-hero">
        <h1 className="disp">Tell the AI. It builds your CV.</h1>
        <p>Describe your background, or upload a PDF with your raw details - AI drafts a full, recruiter-ready CV onto the template you choose, ready to refine.</p>
      </div>
      <div className="card">
        <div className="seg" style={{ marginBottom: 16 }}>
          <button className={`seg-b ${src === "write" ? "on" : ""}`} onClick={() => setSrc("write")}><Type size={15} /> Describe</button>
          <button className={`seg-b ${src === "upload" ? "on" : ""}`} onClick={() => setSrc("upload")}><FileUp size={15} /> Upload PDF</button>
        </div>
        {src === "write" ? (
          <div className="field" style={{ marginBottom: 16 }}>
            <label>Just guide the AI - tell it about you</label>
            <div className="guide-chips">
              {[
                "I'm a fresh graduate with no work experience yet",
                "Add internships and university projects",
                "I'm a senior with 6+ years and team leadership",
                "Make it focused on a remote role",
              ].map((g) => (
                <button key={g} className="guide-chip" onClick={() => setPrompt((p) => (p ? p + " " + g + "." : g + "."))}><Plus size={12} /> {g}</button>
              ))}
            </div>
            <textarea className="textarea" style={{ minHeight: 150 }} placeholder="e.g. UI/UX designer with 4 years at a product agency. Led a small team, built design systems and shipped 30+ web and mobile apps in Figma and React. BS in Software Engineering, 2022. Seeking a senior product design role." value={prompt} onChange={(e) => setPrompt(e.target.value)} />
            <div className="ai-hint"><Sparkles size={11} /> The more you tell it, the better the CV - name, education, work, skills, and your target role.</div>
          </div>
        ) : (
          <div className="field" style={{ marginBottom: 16 }}>
            <label>Upload a file with your details</label>
            <div className="drop" onClick={() => fileRef.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); pickFile(e.dataTransfer.files?.[0]); }}>
              <input ref={fileRef} type="file" accept=".pdf,image/*,.txt" hidden onChange={(e) => pickFile(e.target.files?.[0])} />
              <FileUp size={22} />
              {file ? <span className="file-pill"><FileText size={13} /> {file.name}</span> : <><b>Drop a PDF here</b><small>PDF, image, or .txt with your simple data</small></>}
            </div>
            <div className="ai-hint"><Sparkles size={11} /> Even rough notes work - AI will read it and write a proper CV.</div>
          </div>
        )}
        <div className="field" style={{ marginBottom: 16 }}>
          <label>Target role <span className="opt">(optional)</span></label>
          <input className="input" placeholder="Senior Product Designer" value={role} onChange={(e) => setRole(e.target.value)} />
        </div>
        <div className="field" style={{ marginBottom: 16 }}>
          <label>Tone</label>
          <div className="tone-grid">{TONES.map((t) => <button key={t} className={tone === t ? "on" : ""} onClick={() => setTone(t)}>{t}</button>)}</div>
        </div>
        <div className="field" style={{ marginBottom: 8 }}>
          <label>Template</label>
          <div className="tpl-pills">{TEMPLATES.map((t) => { const th = themeFor(t.id); return <button key={t.id} className={template === t.id ? "on" : ""} onClick={() => setTemplate(t.id)}><span className="sw" style={{ background: `linear-gradient(135deg,${th.accent},${th.accent2})` }} />{t.name}</button>; })}</div>
        </div>
        <button className="btn btn-ai" style={{ marginTop: 16 }} onClick={run} disabled={loading}>{loading ? <><Loader2 size={16} className="spin" /> Generating your CV</> : <><Wand2 size={16} /> Generate my CV</>}</button>
        {err && <div className="ai-err"><AlertCircle size={15} />{err}</div>}
        <div className="sec-badge"><Sparkles size={12} /> You can edit everything afterwards</div>
      </div>
    </>
  );
}

/* ════════ AUTH (with signup security) ════════ */
const COMMON_PW = ["password", "password1", "12345678", "123456789", "1234567890", "qwerty123", "qwertyuiop", "11111111", "iloveyou1", "admin123", "welcome1", "letmein1", "abc12345", "passw0rd"];
const PW_RULES = [
  { k: "len", label: "At least 4 characters", test: (p) => p.length >= 4 },
];
const STR_LABEL = ["", "Weak", "Fair", "Good", "Strong"];
const STR_COLOR = ["", "#FF6B81", "#F2A35C", "#E8C84B", "#34F5C5"];

/* ════════ BRAND LOGO MARK ════════ */
const GOCV_LOGO = "data:image/png;base64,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";
function Wordmark({ height = 28 }) {
  return <img className="gocv-mark" src={GOCV_LOGO} alt="GoCV" style={{ height, width: "auto", display: "block" }} />;
}

function LogoMark({ size = 36 }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="lgmA" x1="3" y1="3" x2="45" y2="45" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CFF" /><stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
        <filter id="lgmGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="0.8" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <clipPath id="lgmClip"><rect x="3" y="3" width="42" height="42" rx="13" /></clipPath>
      </defs>
      <rect className="lm-badge" x="3" y="3" width="42" height="42" rx="13" fill="url(#lgmA)" />
      <g clipPath="url(#lgmClip)"><rect className="lm-shine" x="12" y="0" width="9" height="48" fill="#fff" opacity="0.5" /></g>
      <rect className="lm-frame" x="3" y="3" width="42" height="42" rx="13" fill="none" stroke="#fff" strokeWidth="1.3" opacity="0.8" />
      <path className="lm-c" d="M24.5 18.3 A8 8 0 1 0 24.5 29.7" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" filter="url(#lgmGlow)" />
      <path className="lm-vl" d="M27 17.5 L31.5 30.5" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" filter="url(#lgmGlow)" />
      <path className="lm-vr" d="M36 17.5 L31.5 30.5" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" filter="url(#lgmGlow)" />
      <circle className="lm-dotc" r="2" fill="#fff" filter="url(#lgmGlow)" />
      <circle className="lm-dotvl" r="2" fill="#fff" filter="url(#lgmGlow)" />
      <circle className="lm-dotvr" r="2" fill="#fff" filter="url(#lgmGlow)" />
      <path className="lm-spark" d="M31.5 31 l0.9 2.4 2.4 0.9 -2.4 0.9 -0.9 2.4 -0.9 -2.4 -2.4 -0.9 2.4 -0.9 z" fill="#fff" filter="url(#lgmGlow)" />
    </svg>
  );
}

/* ════════ LANDING / OVERVIEW ════════ */
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`lr ${vis ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function Landing({ onStart, onToggle, theme = "dark" }) {
  const steps = [
    { ic: FileUp, t: "Add your details", d: "Type your info with AI suggestions on every field - or upload a PDF and let AI read it." },
    { ic: Wand2, t: "AI writes & polishes", d: "Get strong, quantified bullet points, a sharp summary and ATS-friendly wording in seconds." },
    { ic: Download, t: "Download & apply", d: "Pick a template, preview live, export a clean PDF and match it to jobs worldwide." },
  ];
  const feats = [
    { ic: Wand2, t: "Build with AI", d: "Guide the AI in plain words and it drafts a complete, recruiter-ready CV." },
    { ic: Eye, t: "Live preview", d: "See your CV update in real time as you type - what you see is what you get." },
    { ic: LayoutTemplate, t: "10+ templates + custom", d: "Modern, classic, technical and more - switch any time without losing content." },
    { ic: FileUp, t: "Import from PDF", d: "Already have a CV or rough notes? Upload it and AI rebuilds it beautifully." },
    { ic: Target, t: "Match jobs worldwide", d: "AI maps your CV to best-fit roles and links you to live openings globally." },
    { ic: ShieldCheck, t: "ATS-ready & themed", d: "Clean, parseable layouts plus dark & light themes for a comfortable build." },
  ];
  const tpls = ["Professional", "Modern", "Classic", "Technical", "Elegant", "Creative"];
  return (
    <div className="land">
      <header className="lnav">
        <div className="lnav-brand"><Wordmark height={29} /></div>
        <div className="lnav-act">
          <button className={`theme-toggle lnav-tog ${theme}`} onClick={onToggle} aria-label="Toggle theme" title={theme === "dark" ? "Switch to light" : "Switch to dark"}>
            <span className="tt-thumb" />
            <Sun size={13} className="tt-s" />
            <Moon size={13} className="tt-m" />
          </button>
          <button className="btn btn-ghost" onClick={() => onStart("login")}>Sign in</button>
          <button className="btn btn-pri" onClick={() => onStart("signup")}>Get started</button>
        </div>
      </header>

      <section className="lhero">
        <div className="lhero-l">
          <Reveal delay={80}><h1 className="lh1">Build a <em>job-winning</em> CV in minutes.</h1></Reveal>
          <Reveal delay={160}><p className="lsub">Describe yourself or upload a PDF - AI writes, formats and polishes a professional CV onto beautiful templates. Preview live, export to PDF, and match jobs worldwide.</p></Reveal>
          <Reveal delay={240}><div className="lcta">
            <button className="btn btn-pri lg" onClick={() => onStart("signup")}>Get started - it's free <ArrowRight size={17} /></button>
            <button className="btn btn-ghost lg" onClick={() => onStart("login")}>I have an account</button>
          </div></Reveal>
          <Reveal delay={320}><div className="ltrust"><Check size={14} /> No credit card &nbsp;·&nbsp; <Check size={14} /> Free to start &nbsp;·&nbsp; <Check size={14} /> Export-ready</div></Reveal>
        </div>
        <div className="lhero-r"><Logo3D height={340} particleCount={40} idle theme={theme} /></div>
      </section>

      <section className="lstats">
        {[["10+", "Templates"], ["AI", "On every field"], ["PDF", "Import & export"], ["Global", "Job matching"]].map(([n, l], i) => (
          <Reveal key={i} delay={i * 70} className="lstat"><div className="lstat-n">{n}</div><div className="lstat-l">{l}</div></Reveal>
        ))}
      </section>

      <section className="lsec">
        <Reveal><div className="lkick">How it works</div></Reveal>
        <Reveal delay={60}><h2 className="lh2">From blank page to PDF in three steps</h2></Reveal>
        <div className="lsteps">
          {steps.map((s, i) => (
            <Reveal key={i} delay={i * 100} className="lstep">
              <div className="lstep-n">{i + 1}</div>
              <div className="lstep-ic"><s.ic size={20} /></div>
              <h3>{s.t}</h3><p>{s.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="lsec">
        <Reveal><div className="lkick">Everything you need</div></Reveal>
        <Reveal delay={60}><h2 className="lh2">Powerful, and refreshingly simple</h2></Reveal>
        <div className="lfeats">
          {feats.map((f, i) => (
            <Reveal key={i} delay={(i % 3) * 80} className="lfeat">
              <div className="lfeat-ic"><f.ic size={19} /></div>
              <h3>{f.t}</h3><p>{f.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="lsec">
        <Reveal><div className="lkick">Templates</div></Reveal>
        <Reveal delay={60}><h2 className="lh2">Designed to get noticed</h2></Reveal>
        <div className="ltpls">
          {[
            { t: "Professional", n: "Your Name", r: "Product Designer", c: "#3B5BFF" },
            { t: "Modern", n: "Your Name", r: "Software Engineer", c: "#0EA5A5" },
            { t: "Classic", n: "Your Name", r: "Marketing Lead", c: "#19191C" },
            { t: "Technical", n: "Your Name", r: "Data Scientist", c: "#2C46DB" },
            { t: "Elegant", n: "Your Name", r: "UX Researcher", c: "#B0894A" },
            { t: "Creative", n: "Your Name", r: "Art Director", c: "#E0644A" },
          ].map((x, i) => (
            <Reveal key={i} delay={i * 60} className="ltpl">
              <div className="ltpl-paper" style={{ "--tc": x.c }}>
                <div className="tp-name">{x.n}</div>
                <div className="tp-role">{x.r}</div>
                <div className="tp-rule" />
                <div className="tp-sec">Experience</div>
                <div className="tp-l" /><div className="tp-l s" />
                <div className="tp-sec">Education</div>
                <div className="tp-l" />
                <div className="tp-sec">Skills</div>
                <div className="tp-chips"><span>Figma</span><span>React</span><span>UI</span></div>
              </div>
              <div className="ltpl-name">{x.t}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="lfinal">
        <Reveal className="lfinal-card">
          <h2 className="lh2">Ready to land your next role?</h2>
          <p>Create your first CV in minutes - guided every step by AI.</p>
          <button className="btn btn-pri lg" onClick={() => onStart("signup")}>Start building free <ArrowRight size={17} /></button>
        </Reveal>
      </section>

      <footer className="lfoot">
        <div className="lfoot-brand"><Wordmark height={24} /></div>
        <div className="lfoot-credit"><span className="credit-by">Designed &amp; Developed by</span><span className="credit-name">Hafiz Ali Raza Shah</span><span className="credit-copy">© 2026 · All rights reserved</span></div>
      </footer>
    </div>
  );
}

function Auth({ mode, setMode, users, setUsers, onAuthed, theme = "dark" }) {
  const [name, setName] = useState(""), [email, setEmail] = useState(""), [pw, setPw] = useState(""), [pw2, setPw2] = useState(""), [err, setErr] = useState("");
  const [showPw, setShowPw] = useState(false), [showPw2, setShowPw2] = useState(false), [caps, setCaps] = useState(false), [agree, setAgree] = useState(false);
  const [attempts, setAttempts] = useState(0), [lockUntil, setLockUntil] = useState(0), [, tick] = useState(0);
  const [forgot, setForgot] = useState(false), [resetSent, setResetSent] = useState(false);
  const isSignup = mode === "signup";
  const locked = lockUntil > Date.now();

  useEffect(() => {
    if (!locked) return;
    const id = setInterval(() => tick((n) => n + 1), 500);
    return () => clearInterval(id);
  }, [locked, lockUntil]);

  const passed = PW_RULES.filter((r) => r.test(pw));
  const bars = pw.length === 0 ? 0 : pw.length >= 12 ? 4 : pw.length >= 8 ? 3 : pw.length >= 6 ? 2 : 1;
  const onPwKey = (e) => { if (e.getModifierState) setCaps(e.getModifierState("CapsLock")); };

  const submit = () => {
    setErr("");
    if (locked) return;
    if (!email.trim() || !pw) return setErr("Enter your email and password.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return setErr("That email doesn't look right.");
    if (isSignup) {
      if (!name.trim()) return setErr("Enter your name.");
      if (passed.length < PW_RULES.length) return setErr("Password must be at least 4 characters.");
      if (COMMON_PW.includes(pw.toLowerCase())) return setErr("That password is too common - please choose a stronger one.");
      if (pw !== pw2) return setErr("Passwords don't match.");
      if (!agree) return setErr("Please accept the Terms to continue.");
      if (users.some((u) => u.email === email.toLowerCase())) return setErr("An account with this email already exists.");
      const u = { name: name.trim(), email: email.toLowerCase(), pw };
      setUsers([...users, u]); return onAuthed(u);
    }
    const found = users.find((u) => u.email === email.toLowerCase());
    if (!found || found.pw !== pw) {
      const a = attempts + 1;
      if (a >= 5) { setLockUntil(Date.now() + 30000); setAttempts(0); return setErr("Too many failed attempts. Locked for 30 seconds."); }
      setAttempts(a);
      return setErr(`Incorrect email or password - ${5 - a} attempt${5 - a === 1 ? "" : "s"} left.`);
    }
    setAttempts(0); onAuthed(found);
  };

  const lockSecs = Math.max(0, Math.ceil((lockUntil - Date.now()) / 1000));

  return (
    <div className="auth">
      <div className="auth-brand">
        <div className="brand"><Wordmark height={26} /></div>
        <div className="auth-stage">
          <Logo3D height={300} particleCount={42} idle theme={theme} />
          <div className="auth-hero">
          <h1 className="disp">Your career,<br /><em>written sharp.</em></h1>
          <p>Where AI writes your CV from a prompt, tailors it to jobs, and helps you apply to openings worldwide.</p>
          <div className="auth-points">
            <div className="auth-point"><span className="pk"><Wand2 size={13} /></span> Build a full CV from a prompt with AI</div>
            <div className="auth-point"><span className="pk"><LayoutTemplate size={13} /></span> 10+ templates + custom designer</div>
            <div className="auth-point"><span className="pk"><Target size={13} /></span> Tailor to jobs, ATS score & global match</div>
          </div>
          </div>
        </div>
        <div className="auth-meta">© 2026 GoCV · All rights reserved</div>
      </div>
      <div className="auth-pane">
        <div className="auth-card glowring">
          {forgot ? (
            <>
              <div className="eyebrow">Reset</div>
              <h2 className="disp">Forgot password</h2>
              <p className="sub">Enter your email - we'll send a reset link.</p>
              <div className="auth-fields">
                {resetSent ? (
                  <div className="reset-ok"><BadgeCheck size={16} /> If an account exists for <b>{email || "that email"}</b>, a reset link is on its way.</div>
                ) : (
                  <>
                    {err && <div className="form-err"><AlertCircle size={15} />{err}</div>}
                    <Field label="Email" icon={Mail} type="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <button className="btn btn-pri btn-block" style={{ height: 46 }} onClick={() => { if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { setErr("That email doesn't look right."); return; } setErr(""); setResetSent(true); }}><Send size={16} /> Send reset link</button>
                  </>
                )}
                <button type="button" className="link-forgot center" onClick={() => { setForgot(false); setResetSent(false); setErr(""); }}><ArrowLeft size={14} /> Back to sign in</button>
              </div>
            </>
          ) : (
            <>
          <div className="eyebrow">{isSignup ? "Get started" : "Welcome back"}</div>
          <h2 className="disp">{isSignup ? "Create your account" : "Sign in"}</h2>
          <p className="sub">{isSignup ? "Strong, secure sign-up - takes a minute." : "Pick up where you left off."}</p>
          <div className="auth-fields">
            {err && <div className="form-err"><AlertCircle size={15} />{err}</div>}
            {locked && <div className="lock-note"><Lock size={14} /> Account locked. Try again in {lockSecs}s.</div>}
            {isSignup && <Field label="Full name" icon={User} placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} />}
            <Field label="Email" icon={Mail} type="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />

            <div className="field">
              <label>Password</label>
              <div className="ic pw-wrap">
                <Lock size={16} />
                <input className="input" type={showPw ? "text" : "password"} placeholder="••••••••" value={pw}
                  onChange={(e) => setPw(e.target.value)} onKeyUp={onPwKey}
                  onKeyDown={(e) => { onPwKey(e); if (e.key === "Enter" && !isSignup) submit(); }} />
                <button type="button" className="pw-toggle" onClick={() => setShowPw((s) => !s)} aria-label="Toggle password">{showPw ? <EyeOff size={16} /> : <Eye size={16} />}</button>
              </div>
              {caps && <div className="caps-warn"><AlertCircle size={12} /> Caps Lock is on</div>}
              {!isSignup && <button type="button" className="link-forgot" onClick={() => { setForgot(true); setErr(""); }}>Forgot password?</button>}
              {isSignup && pw.length > 0 && (
                <>
                  <div className="strength">{[1, 2, 3, 4].map((i) => <div key={i} className={`bar ${bars >= i ? "on" + bars : ""}`} />)}</div>
                  <div className="strength-lbl" style={{ color: STR_COLOR[bars] || "var(--text-3)" }}>{STR_LABEL[bars] || ""}</div>
                  <div className="pw-rules">
                    {PW_RULES.map((r) => { const ok = r.test(pw); return <div key={r.k} className={`pw-rule ${ok ? "ok" : ""}`}><span className="rb">{ok ? <Check size={10} /> : <X size={10} />}</span>{r.label}</div>; })}
                  </div>
                </>
              )}
            </div>

            {isSignup && (
              <div className="field">
                <label>Confirm password</label>
                <div className="ic pw-wrap">
                  <Lock size={16} />
                  <input className="input" type={showPw2 ? "text" : "password"} placeholder="••••••••" value={pw2}
                    onChange={(e) => setPw2(e.target.value)} onKeyUp={onPwKey}
                    onKeyDown={(e) => { onPwKey(e); if (e.key === "Enter") submit(); }} />
                  <button type="button" className="pw-toggle" onClick={() => setShowPw2((s) => !s)} aria-label="Toggle password">{showPw2 ? <EyeOff size={16} /> : <Eye size={16} />}</button>
                </div>
                {pw2.length > 0 && pw !== pw2 && <div className="caps-warn" style={{ color: "var(--err)" }}><AlertCircle size={12} /> Passwords don't match</div>}
              </div>
            )}

            {isSignup && (
              <>
                <button type="button" className="terms" onClick={() => setAgree((a) => !a)}>
                  <span className={`cb ${agree ? "on" : ""}`}>{agree && <Check size={12} />}</span>
                  <span>I agree to the <b>Terms</b> &amp; <b>Privacy Policy</b>.</span>
                </button>
              </>
            )}

            <button className="btn btn-pri btn-block" style={{ height: 46 }} onClick={submit} disabled={locked}>
              {locked ? <>Locked · {lockSecs}s</> : <>{isSignup ? "Create account" : "Sign in"} <ArrowRight size={16} /></>}
            </button>
            {isSignup && <div className="sec-badge"><ShieldCheck size={12} /> Secure sign-up · your data stays in your browser</div>}
          </div>
          <div className="auth-foot">{isSignup ? "Already have an account? " : "New here? "}<button onClick={() => { setErr(""); setAttempts(0); setMode(isSignup ? "login" : "signup"); }}>{isSignup ? "Sign in" : "Create one"}</button></div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
