<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<!-- Security policy: only this site's own script and Google's sign-in script may run; data can only go to Google -->
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' https://accounts.google.com/gsi/client; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com/gsi/style; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://script.google.com https://script.googleusercontent.com https://sheets.googleapis.com https://www.googleapis.com https://oauth2.googleapis.com https://accounts.google.com/gsi/; frame-src https://accounts.google.com/gsi/; worker-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'self'; object-src 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<script src="theme.js"></script>
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, minimum-scale=1, user-scalable=no, viewport-fit=cover">
<meta name="theme-color" content="#0D1211">
<title>Elite Colour World · Purchase Ledger</title>
<meta name="description" content="Elite Colour World purchase ledger — live dashboard backed by a private Google Sheet.">

<!-- Warm up connections early so sign-in and data fetches start faster -->
<link rel="preconnect" href="https://sheets.googleapis.com" crossorigin>
<link rel="preconnect" href="https://www.googleapis.com" crossorigin>
<link rel="preconnect" href="https://accounts.google.com">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<!-- Non-render-blocking font load (falls back to the system stack instantly) -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Poppins:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" media="print" id="fontCss">
<script id="gsiScript" src="https://accounts.google.com/gsi/client" async></script>
<script src="app.js" defer></script>

<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cdefs%3E%3ClinearGradient id='ecwGold' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='#FBE38E'/%3E%3Cstop offset='.5' stop-color='#E2B43A'/%3E%3Cstop offset='1' stop-color='#B8860B'/%3E%3C/linearGradient%3E %3ClinearGradient id='ecwSilver' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='#D3D9D6'/%3E%3Cstop offset='1' stop-color='#7D8783'/%3E%3C/linearGradient%3E%3C/defs%3E%3Ccircle cx='32' cy='32' r='19' fill='none' stroke='url(#ecwGold)' stroke-width='3.4'/%3E %3Cg transform='rotate(-27 32 32)'%3E %3Cpath fill='url(#ecwGold)' d='M44 21H18C8 21 3 27 4 33c1 5 5 8 9 9-4-3-5-7-4-11 1-3 5-4.5 9-4.5h26z'/%3E %3Crect x='24' y='29.4' width='15' height='5.2' rx='.6' fill='url(#ecwSilver)'/%3E %3Cpath fill='url(#ecwGold)' d='M20 43h26c10 0 15-6 14-12-1-5-5-8-9-9 4 3 5 7 4 11-1 3-5 4.5-9 4.5H20z'/%3E %3C/g%3E%3C/svg%3E">
<link rel="icon" type="image/png" sizes="32x32" href="icons/icon-32.png">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Elite Ledger">
<meta name="application-name" content="Elite Ledger">

<style>
  :root{
    --bg:#0D1211;
    --bg-2:#131B1A;
    --panel:rgba(25,33,32,.74);
    --panel-solid:#19211F;
    --panel-alt:#222C2A;
    --border:rgba(200,190,158,.14);
    --border-strong:rgba(200,190,158,.26);
    --text:#F4F1E8;
    --text-2:#CFCABB;
    --muted:#94978E;
    --brand:#E2B43A;        /* Elite gold */
    --brand-2:#AEB6B2;      /* Elite silver */
    --violet:#B8860B;
    --amber:#F5B544;
    --rose:#F2707A;
    --green:#34D399;
    --strong:#fff;                       /* highest-contrast text (white on dark, near-black on light) */
    --header-bg:rgba(13,18,17,.72);
    --tabs-bg:rgba(13,18,17,.86);
    --float-bg:#0B100F;                  /* tooltip + toast */
    --btn-hover:#2B3633;
    --pill-bg:rgba(255,255,255,.06);
    --track-bg:rgba(0,0,0,.22);
    --foot-bg:rgba(0,0,0,.14);
    --lock-card:rgba(25,33,32,.8);
    --skel-a:rgba(255,255,255,.05);
    --skel-b:rgba(255,255,255,.12);
    --hero-a:#FFF6D8;
    --hero-b:#E9C35A;
    --warn-text:#F9D796;
    --err-text:#FFB3B9;
    --ok-text:#9EF0CB;
    --backdrop:rgba(3,5,5,.66);
    --radius:18px;
    --radius-sm:12px;
    --shadow:0 1px 0 rgba(255,255,255,.04) inset, 0 12px 32px -12px rgba(0,0,0,.55);
    --font:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
    --display:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
    --brandfont:"Montserrat",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif; /* matches the logo lettering */
    --num:"Poppins",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
  }
  *{box-sizing:border-box;}
  html,body{margin:0;padding:0;}
  html{color-scheme:dark;background-color:var(--bg-2);-webkit-text-size-adjust:100%;text-size-adjust:100%;}
  /* App feel: no double-tap zoom, no grey tap flash */
  html,body{touch-action:manipulation;-webkit-tap-highlight-color:transparent;}
  [hidden]{display:none !important;}
  html{
    background:
      radial-gradient(900px 520px at 110% -10%, rgba(226,180,58,.13), transparent 60%),
      radial-gradient(700px 480px at -15% 5%, rgba(174,182,178,.12), transparent 60%),
      linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 100%);
    min-height:100%;
  }
  body{
    color:var(--text);
    font-family:var(--font);
    font-size:14px;
    min-height:100vh;
    -webkit-font-smoothing:antialiased;
    padding-bottom:calc(40px + env(safe-area-inset-bottom));
  }
  button{font-family:inherit;}
  .num{font-family:var(--num);font-variant-numeric:tabular-nums lining-nums;font-feature-settings:"tnum" 1,"lnum" 1;font-weight:600;letter-spacing:-.01em;}
  .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;}

  /* ---------- Header ---------- */
  header{
    position:sticky;top:0;z-index:30;
    background:var(--header-bg);
    backdrop-filter:saturate(160%) blur(14px);
    -webkit-backdrop-filter:saturate(160%) blur(14px);
    border-bottom:1px solid var(--border);
  }
  header{padding-top:env(safe-area-inset-top);}
  .header-inner{
    max-width:1080px;margin:0 auto;
    padding:12px max(16px, env(safe-area-inset-right)) 12px max(16px, env(safe-area-inset-left));
    display:flex;align-items:center;justify-content:space-between;gap:12px;
  }
  .brand{display:flex;align-items:center;gap:11px;min-width:0;}
  .brand-mark{width:40px;height:40px;flex-shrink:0;filter:drop-shadow(0 4px 10px rgba(226,180,58,.35));}
  .brand-text{min-width:0;}
  .brand-title{
    font-family:var(--brandfont);font-size:15px;font-weight:800;letter-spacing:.06em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
    background:linear-gradient(90deg,#FBE38E,#E2B43A 60%,#C9971C);-webkit-background-clip:text;background-clip:text;color:transparent;
  }
  .brand-eyebrow{
    font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);
    display:flex;align-items:center;gap:6px;margin-top:1px;
  }
  .live-dot{width:6px;height:6px;border-radius:50%;background:var(--green);animation:pulse 2.2s infinite;}
  .live-dot.stale{background:var(--amber);animation:none;}
  @keyframes pulse{
    0%{box-shadow:0 0 0 0 rgba(52,211,153,.55);}
    70%{box-shadow:0 0 0 7px rgba(52,211,153,0);}
    100%{box-shadow:0 0 0 0 rgba(52,211,153,0);}
  }
  .header-actions{display:flex;align-items:center;gap:8px;}
  .btn{
    background:var(--panel-alt);border:1px solid var(--border-strong);color:var(--text);
    border-radius:11px;padding:9px 13px;font-size:13px;font-weight:600;cursor:pointer;
    display:inline-flex;align-items:center;gap:7px;
    transition:background .15s ease, border-color .15s ease, transform .1s ease;
  }
  .btn:hover{background:var(--btn-hover);border-color:rgba(200,190,158,.4);}
  .btn:active{transform:scale(.97);}
  .btn:focus-visible,.chip:focus-visible,.bar-col:focus-visible,select:focus-visible,input:focus-visible,.tab:focus-visible{
    outline:2px solid var(--brand);outline-offset:2px;
  }
  .btn svg{width:15px;height:15px;}
  #refreshBtn.spinning svg{animation:spin .8s linear infinite;}
  @keyframes spin{to{transform:rotate(360deg);}}
  .avatar{
    width:36px;height:36px;border-radius:50%;flex-shrink:0;cursor:pointer;
    background:linear-gradient(135deg,#F3D26B,#B8860B);
    border:1px solid var(--border-strong);color:#1A1405;font-weight:700;font-size:14px;
    display:none;align-items:center;justify-content:center;position:relative;
  }
  .avatar.show{display:inline-flex;}
  /* ---------- Account menu (always dark, like the header) ---------- */
  .menu{
    position:absolute;right:0;top:calc(100% + 10px);width:272px;max-width:calc(100vw - 28px);
    background:linear-gradient(180deg,rgba(226,180,58,.11),transparent 96px),#19211F;
    border:1px solid rgba(200,190,158,.26);border-radius:20px;
    padding:8px;box-shadow:0 24px 48px -14px rgba(0,0,0,.65),0 0 0 1px rgba(0,0,0,.25);
    display:none;text-align:left;cursor:default;color:#F4F1E8;font-weight:500;font-size:14px;
  }
  .menu.open{display:block;animation:pop .14s ease-out;}
  @keyframes pop{from{opacity:0;transform:translateY(-4px);}to{opacity:1;transform:none;}}
  .menu-profile{display:flex;align-items:center;gap:12px;padding:10px 10px 12px;}
  .menu-ava{
    width:42px;height:42px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;
    background:linear-gradient(135deg,#F3D26B,#B8860B);color:#1A1405;font-weight:700;font-size:17px;
    box-shadow:0 6px 16px -6px rgba(226,180,58,.7);
  }
  .menu-who{min-width:0;}
  .menu-label{font-size:11.5px;color:#94978E;font-weight:500;}
  .menu-email{font-size:13.5px;color:#F4F1E8;margin-top:1px;overflow-wrap:anywhere;font-weight:600;line-height:1.3;}
  .menu-sep{height:1px;background:rgba(200,190,158,.14);margin:2px 8px 6px;}
  .menu-item{
    display:flex;align-items:center;gap:12px;width:100%;min-height:48px;padding:8px 10px;margin:0;
    border:0;border-radius:13px;background:none;color:#F4F1E8;cursor:pointer;text-align:left;
    font-family:inherit;font-size:13.5px;font-weight:600;line-height:1.2;
    transition:background .15s ease,transform .1s ease;
  }
  .menu-item:hover{background:rgba(255,255,255,.07);}
  .menu-item:active{transform:scale(.98);}
  .menu-item:focus-visible{outline:2px solid #E2B43A;outline-offset:-2px;}
  .mi-ic{
    width:32px;height:32px;border-radius:10px;flex-shrink:0;display:grid;place-items:center;
    background:rgba(255,255,255,.08);color:#CFCABB;
  }
  .mi-ic svg{width:17px;height:17px;}
  .mi-ic.gold{background:rgba(226,180,58,.18);color:#E2B43A;}
  .mi-tx{flex:1;min-width:0;}
  .mi-switch{
    position:relative;flex-shrink:0;width:42px;height:24px;border-radius:999px;
    background:rgba(255,255,255,.16);transition:background .2s ease;
  }
  .mi-knob{
    position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;
    box-shadow:0 1px 3px rgba(0,0,0,.4);transition:transform .2s ease,background .2s ease;
  }
  .menu-theme[aria-checked="true"] .mi-switch{background:linear-gradient(135deg,#F3D26B,#C9971C);}
  .menu-theme[aria-checked="true"] .mi-knob{transform:translateX(18px);background:#1A1405;}
  .menu-theme[aria-checked="true"] .mi-ic{background:rgba(226,180,58,.18);color:#E2B43A;}
  /* the row's icon shows the mode you are in now (the header button shows the one you will switch to) */
  html[data-theme="dark"] .menu-theme .i-sun,html[data-theme="light"] .menu-theme .i-moon{display:none;}
  html[data-theme="dark"] .menu-theme .i-moon,html[data-theme="light"] .menu-theme .i-sun{display:block;}
  .menu-danger{color:#FF8A93;}
  .menu-danger .mi-ic{background:rgba(242,112,122,.15);color:#FF8A93;}
  .menu-danger:hover{background:rgba(242,112,122,.13);}
  /* Morning cheque alerts: switch row with a hint line, plus a small test button under it */
  .alert-row{min-height:60px;}
  .mi-t{display:block;}
  .mi-sub{display:block;margin-top:3px;font-size:11.5px;font-weight:500;line-height:1.35;color:#94978E;transition:color .2s ease;}
  .alert-row .bell-slash{display:none;}
  .alert-row[aria-checked="true"] .mi-switch{background:linear-gradient(135deg,#F3D26B,#C9971C);}
  .alert-row[aria-checked="true"] .mi-knob{transform:translateX(18px);background:#1A1405;}
  .alert-row[aria-checked="true"] .mi-ic{background:rgba(226,180,58,.18);color:#E2B43A;}
  .alert-row[aria-checked="true"] .mi-sub{color:#D8C078;}
  .alert-row.is-busy{pointer-events:none;}
  .alert-row.is-busy .mi-knob{animation:knobBusy .8s ease-in-out infinite alternate;}
  .alert-row.is-blocked .mi-ic{background:rgba(242,112,122,.15);color:#FF8A93;}
  .alert-row.is-blocked .mi-sub{color:#FF8A93;}
  .alert-row.is-blocked .bell-slash{display:block;}
  .alert-row:disabled{cursor:not-allowed;}
  .alert-row:disabled:hover{background:none;}
  .alert-row:disabled .mi-switch{opacity:.4;}
  .alert-row.ring .mi-ic svg{transform-origin:50% 10%;animation:bellRing .8s ease;}
  .alert-test{min-height:44px;width:calc(100% - 44px);margin-left:44px;padding:6px 10px;gap:8px;font-size:12.5px;color:#E2B43A;}
  .alert-test svg{width:15px;height:15px;flex-shrink:0;}
  .alert-test.is-busy{opacity:.6;pointer-events:none;}
  @keyframes knobBusy{from{transform:translateX(0);}to{transform:translateX(18px);}}
  @keyframes bellRing{0%{transform:rotate(0);}15%{transform:rotate(16deg);}30%{transform:rotate(-14deg);}45%{transform:rotate(10deg);}60%{transform:rotate(-7deg);}75%{transform:rotate(3deg);}100%{transform:rotate(0);}}
  @media (prefers-reduced-motion:reduce){
    .alert-row .mi-knob,.alert-row .mi-switch{transition:none;}
    .alert-row.is-busy .mi-knob,.alert-row.ring .mi-ic svg{animation:none;}
  }
  /* ---------- Admin page (alerts, who gets them, system log). The alert rows are moved in here for the admin, so they follow the page theme ---------- */
  #adminView .sec-head{margin-top:14px;}
  .adm-card{margin-top:14px;padding:16px;}
  .adm-h{display:block;font-family:var(--display);font-size:14.5px;font-weight:700;}
  .adm-p{display:block;font-size:12px;color:var(--muted);margin-top:3px;line-height:1.45;}
  .adm-slot{margin-top:10px;}
  .adm-slot .menu-item{color:var(--text);padding-left:6px;padding-right:6px;}
  .adm-slot .menu-item:hover{background:var(--pill-bg);}
  .adm-slot .mi-ic{background:var(--pill-bg);color:var(--text-2);}
  .adm-slot .mi-switch{background:var(--border-strong);}
  .adm-slot .alert-test{color:var(--brand);margin-left:50px;width:calc(100% - 50px);}
  html[data-theme="light"] .alert-row[aria-checked="true"] .mi-sub{color:#8A6A12;}
  .adm-list{margin-top:8px;}
  .adm-row{display:flex;align-items:center;gap:12px;padding:11px 0;border-top:1px solid var(--border);}
  .adm-row:first-child{border-top:0;}
  .adm-ava{width:34px;height:34px;border-radius:50%;flex-shrink:0;display:grid;place-items:center;font-weight:700;font-size:13px;background:rgba(226,180,58,.16);color:var(--brand);}
  .adm-who{flex:1;min-width:0;}
  .adm-email{font-size:13.5px;font-weight:600;overflow-wrap:anywhere;line-height:1.3;}
  .adm-dev{font-size:12px;color:var(--muted);margin-top:2px;}
  .adm-dev.ok{color:var(--ok-text);}
  .adm-tag{font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;background:rgba(226,180,58,.16);color:var(--brand);}
  .adm-x{width:40px;height:40px;border-radius:12px;border:0;background:none;color:var(--muted);display:grid;place-items:center;cursor:pointer;flex-shrink:0;}
  .adm-x:hover{background:rgba(242,112,122,.13);color:var(--rose);}
  .adm-x:disabled{opacity:.4;cursor:default;}
  .adm-x svg{width:18px;height:18px;}
  .adm-add{display:flex;gap:8px;margin-top:6px;padding-top:14px;border-top:1px solid var(--border);}
  .adm-add input{flex:1;min-width:0;height:44px;padding:0 14px;border-radius:12px;border:1px solid var(--border-strong);background:var(--track-bg);color:var(--text);font:inherit;font-size:14px;}
  .adm-add input:focus{outline:2px solid var(--brand);outline-offset:0;}
  .adm-add .btn{height:44px;padding:0 20px;}
  .adm-link{display:flex;align-items:center;gap:12px;width:100%;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;border-radius:12px;}
  .adm-link:focus-visible{outline:2px solid var(--brand);outline-offset:4px;}
  .adm-ic{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:rgba(226,180,58,.16);color:var(--brand);flex-shrink:0;}
  .adm-ic svg{width:19px;height:19px;}
  .adm-lt{flex:1;min-width:0;}

  main{max-width:1080px;margin:0 auto;padding:18px max(16px, env(safe-area-inset-right)) 8px max(16px, env(safe-area-inset-left));}

  .status-bar{
    display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px 12px;
    font-size:12px;color:var(--muted);margin:0 2px 14px;
  }
  #statusMsg{color:var(--amber);}
  #statusMsg:empty{display:none;}

  /* ---------- Section heading ---------- */
  .sec-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:44px 2px 14px;}
  .sec-title{font-family:var(--display);font-size:16px;font-weight:700;letter-spacing:-.01em;}
  .sec-sub{font-size:12px;color:var(--muted);}

  /* ---------- Cards ---------- */
  .card{
    background:var(--panel);border:1px solid var(--border);border-radius:var(--radius);
    padding:18px;box-shadow:var(--shadow);
    backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);
  }

  /* ---------- Hero ---------- */
  .hero{
    position:relative;overflow:hidden;
    background:
      radial-gradient(420px 220px at 100% 0%, rgba(174,182,178,.22), transparent 70%),
      radial-gradient(520px 260px at 0% 100%, rgba(226,180,58,.28), transparent 70%),
      var(--panel);
    padding:22px 20px;
    container-type:inline-size;
  }
  .hero-label{font-size:12px;color:var(--text-2);font-weight:600;display:flex;align-items:center;gap:8px;}
  .hero-value{
    font-size:clamp(28px, 10cqi, 52px);font-weight:600;margin:8px 0 6px;line-height:1.05;
    overflow-wrap:anywhere;
    background:linear-gradient(90deg,var(--hero-a) 0%, var(--hero-b) 100%);
    -webkit-background-clip:text;background-clip:text;color:transparent;
  }
  .hero-meta{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;}
  .pill{
    display:inline-flex;align-items:center;gap:6px;
    background:var(--pill-bg);border:1px solid var(--border);
    border-radius:999px;padding:5px 11px;font-size:12px;color:var(--text-2);
  }
  .pill b{color:var(--text);font-weight:600;}

  /* ---------- KPI grid ---------- */
  .overview{display:grid;gap:16px;}
  .kpi-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;}
  .kpi{
    position:relative;overflow:hidden;container-type:inline-size;
    padding:16px;transition:transform .18s ease, border-color .18s ease;
  }
  .kpi:hover{transform:translateY(-2px);border-color:var(--border-strong);}
  .kpi-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;}
  .kpi-label{font-size:12px;color:var(--text-2);font-weight:600;}
  .kpi-icon{
    width:30px;height:30px;border-radius:9px;display:grid;place-items:center;flex-shrink:0;
    background:color-mix(in srgb, var(--accent) 16%, transparent);color:var(--accent);
  }
  .kpi-icon svg{width:16px;height:16px;}
  .kpi-value{font-size:clamp(17px, 12cqi, 26px);font-weight:600;line-height:1.15;overflow-wrap:anywhere;}
  .kpi-sub{font-size:11.5px;color:var(--muted);margin-top:5px;}
  .kpi::after{
    content:"";position:absolute;left:0;right:0;bottom:0;height:2px;
    background:linear-gradient(90deg,var(--accent),transparent);opacity:.8;
  }

  /* ---------- Skeleton ---------- */
  .skel{
    color:transparent !important;-webkit-text-fill-color:transparent;
    background:linear-gradient(90deg,var(--skel-a) 25%,var(--skel-b) 50%,var(--skel-a) 75%) !important;
    background-size:200% 100% !important;animation:shimmer 1.3s infinite linear;border-radius:8px;
    display:inline-block;min-width:60%;
  }
  @keyframes shimmer{from{background-position:200% 0;}to{background-position:-200% 0;}}

  /* ---------- Finder ---------- */
  .tabs{
    display:flex;gap:4px;padding:4px;background:var(--track-bg);border:1px solid var(--border);
    border-radius:13px;margin-bottom:16px;overflow-x:auto;scrollbar-width:none;
  }
  .tabs::-webkit-scrollbar{display:none;}
  .tab{
    flex:1;white-space:nowrap;background:none;border:0;color:var(--muted);
    padding:9px 12px;border-radius:10px;font-size:13px;font-weight:600;cursor:pointer;
    transition:background .15s ease,color .15s ease;
  }
  .tab:hover{color:var(--text);}
  .tab[aria-selected="true"]{background:var(--panel-alt);color:var(--text);box-shadow:0 2px 8px rgba(0,0,0,.3);}
  .finder-grid{display:grid;gap:14px;}
  .fields{display:grid;gap:12px;}
  .field{display:flex;flex-direction:column;gap:6px;min-width:0;}
  .field-label{font-size:11.5px;color:var(--muted);font-weight:600;}
  .two-col{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
  input[type=date], select{
    background:var(--panel-alt);border:1px solid var(--border-strong);color:var(--text);
    border-radius:11px;padding:11px 12px;font-size:14px;width:100%;font-family:inherit;min-height:44px;
    -webkit-appearance:none;appearance:none;transition:border-color .15s ease;
  }
  input[type=date]:hover, select:hover{border-color:rgba(200,190,158,.4);}
  input[type=date]::-webkit-calendar-picker-indicator{opacity:.85;cursor:pointer;}
  select{
    background-image:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="%238391B8"><path d="M5.5 7.5l4.5 5 4.5-5z"/></svg>');
    background-repeat:no-repeat;background-position:right 10px center;background-size:18px;padding-right:34px;
    text-overflow:ellipsis;
  }
  .finder-card{position:relative;z-index:5;} /* keep the supplier dropdown above later cards */
  .combo{position:relative;}
  .combo-btn{
    width:100%;min-height:44px;display:flex;align-items:center;justify-content:space-between;gap:10px;
    background:var(--panel-alt);border:1px solid var(--border-strong);color:var(--text);
    border-radius:11px;padding:11px 12px;font-size:14px;font-weight:600;cursor:pointer;text-align:left;
    transition:border-color .15s ease;
  }
  .combo-btn:hover,.combo-btn[aria-expanded="true"]{border-color:var(--brand);}
  .combo-btn:focus-visible{outline:2px solid var(--brand);outline-offset:2px;}
  .combo-btn span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;}
  .combo-btn .placeholder{color:var(--muted);font-weight:500;}
  .combo-btn svg{width:18px;height:18px;color:var(--muted);flex-shrink:0;transition:transform .15s ease;}
  .combo-btn[aria-expanded="true"] svg{transform:rotate(180deg);}
  .combo-panel{
    position:absolute;left:0;right:0;top:calc(100% + 6px);z-index:40;
    background:var(--panel-solid);border:1px solid var(--border-strong);border-radius:14px;
    box-shadow:0 20px 44px -12px rgba(0,0,0,.7);overflow:hidden;animation:pop .14s ease-out;
  }
  .combo-search{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--border);}
  .combo-search svg{width:16px;height:16px;color:var(--muted);flex-shrink:0;}
  .combo-search input{
    flex:1;min-width:0;background:none;border:0;outline:none;color:var(--text);
    font-family:inherit;font-size:16px;padding:4px 0;
  }
  .combo-search input::placeholder{color:var(--muted);}
  .combo-list{list-style:none;margin:0;padding:6px;max-height:280px;overflow-y:auto;overscroll-behavior:contain;}
  .combo-opt{
    display:flex;align-items:center;justify-content:space-between;gap:12px;
    padding:10px 10px;border-radius:9px;cursor:pointer;font-size:14px;
  }
  .combo-opt .n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;}
  .combo-opt .v{font-size:12px;color:var(--muted);flex-shrink:0;}
  .combo-opt mark{background:rgba(226,180,58,.28);color:var(--strong);border-radius:3px;padding:0 1px;}
  .combo-opt.active{background:var(--panel-alt);}
  .combo-opt[aria-selected="true"]{color:var(--brand);font-weight:700;}
  .combo-empty{padding:14px 10px;color:var(--muted);font-size:13px;text-align:center;}
  .chips{display:flex;flex-wrap:wrap;gap:6px;}
  .chip{
    background:transparent;border:1px solid var(--border-strong);color:var(--text-2);
    border-radius:999px;padding:6px 12px;font-size:12px;font-weight:600;cursor:pointer;
    transition:all .15s ease;
  }
  .chip:hover{border-color:var(--brand);color:var(--text);}
  .chip.active{background:rgba(226,180,58,.18);border-color:var(--brand);color:var(--strong);}
  .result{
    border-radius:14px;padding:18px;text-align:center;
    background:linear-gradient(135deg,rgba(226,180,58,.14),rgba(174,182,178,.10));
    border:1px solid rgba(226,180,58,.28);
    display:flex;flex-direction:column;justify-content:center;min-height:120px;
    container-type:inline-size;
  }
  .result-label{font-size:11.5px;color:var(--text-2);font-weight:600;margin-bottom:6px;}
  .result-value{font-size:clamp(20px, 9cqi, 32px);font-weight:600;color:var(--strong);overflow-wrap:anywhere;line-height:1.15;}
  .result-value.muted{color:var(--muted);font-family:var(--font);font-size:14px;font-weight:500;letter-spacing:0;}
  .result-value.err{color:var(--rose);font-family:var(--font);font-size:14px;font-weight:600;letter-spacing:0;}
  .result-sub{font-size:12px;color:var(--muted);margin-top:6px;min-height:15px;}

  /* ---------- Column chart ---------- */
  .chart-wrap{position:relative;}
  .chart{
    display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:6px;align-items:end;
    height:200px;padding-top:8px;position:relative;
    background-image:linear-gradient(to top, var(--border) 1px, transparent 1px);
    background-size:100% 25%;background-position:0 0;
  }
  .bar-col{
    height:100%;display:flex;align-items:flex-end;justify-content:center;cursor:pointer;
    background:none;border:0;padding:0;position:relative;border-radius:6px;
  }
  .bar{
    width:100%;max-width:34px;border-radius:5px 5px 2px 2px;min-height:2px;
    background:linear-gradient(180deg,#7E8985,#56605D);opacity:.55;
    transform-origin:bottom;animation:grow .6s cubic-bezier(.2,.8,.2,1) both;
    transition:opacity .15s ease, filter .15s ease;
  }
  .bar-col:hover .bar{opacity:.85;}
  .bar-col.sel .bar{opacity:1;background:linear-gradient(180deg,#F6D46E,#C9971C);box-shadow:0 0 18px -4px rgba(174,182,178,.7);}
  @keyframes grow{from{transform:scaleY(0);}to{transform:scaleY(1);}}
  .chart-labels{display:grid;grid-template-columns:repeat(14,minmax(0,1fr));gap:6px;margin-top:8px;}
  .chart-labels span{font-size:10.5px;color:var(--muted);text-align:center;white-space:nowrap;overflow:hidden;min-width:0;letter-spacing:-.03em;}
  .chart-labels span.sel{color:var(--text);font-weight:700;}
  .chart-detail{
    display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:6px 14px;
    padding:0 0 14px;margin-bottom:14px;border-bottom:1px solid var(--border);
  }
  .chart-detail-name{font-size:12px;color:var(--text-2);font-weight:600;}
  .chart-detail-val{font-size:clamp(18px,5vw,24px);font-weight:600;}
  .chart-detail-sub{font-size:12px;color:var(--muted);}
  .tooltip{
    position:absolute;pointer-events:none;z-index:5;
    background:var(--float-bg);color:var(--text);border:1px solid var(--border-strong);border-radius:10px;
    padding:8px 10px;font-size:12px;white-space:nowrap;box-shadow:0 10px 24px rgba(0,0,0,.5);
    transform:translate(-50%,-100%);opacity:0;transition:opacity .1s ease;
  }
  .tooltip.show{opacity:1;}
  .tooltip b{display:block;color:var(--muted);font-weight:600;font-size:11px;margin-bottom:2px;}

  /* ---------- Lower grid ---------- */
  .supplier-row{display:grid;grid-template-columns:28px 1fr auto;align-items:center;gap:4px 12px;padding:11px 0;}
  .supplier-row + .supplier-row{border-top:1px solid var(--border);}
  .rank{
    width:28px;height:28px;border-radius:9px;background:var(--panel-alt);
    display:grid;place-items:center;font-size:12px;font-weight:700;color:var(--text-2);grid-row:span 2;
  }
  .supplier-row:nth-child(1) .rank{background:linear-gradient(135deg,#F5B544,#E08A1E);color:#1a1205;}
  .supplier-row:nth-child(2) .rank{background:linear-gradient(135deg,#D8DEEE,#9AA5C4);color:#141a2c;}
  .supplier-row:nth-child(3) .rank{background:linear-gradient(135deg,#E0A27A,#B06A3E);color:#1c0f06;}
  .supplier-name{font-size:13.5px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;}
  .supplier-amt{font-size:13px;font-weight:600;text-align:right;}
  .share-track{height:5px;border-radius:3px;background:var(--panel-alt);overflow:hidden;}
  .share-bar{height:100%;border-radius:3px;background:linear-gradient(90deg,var(--brand),var(--brand-2));}
  .share-pct{font-size:11px;color:var(--muted);text-align:right;}


  .empty{color:var(--muted);font-size:13px;padding:10px 0;}

  /* ---------- Primary actions ---------- */
  .btn-primary{
    background:linear-gradient(135deg,#F3D26B,#C9971C);border-color:transparent;color:#1A1405;font-weight:700;
    box-shadow:0 8px 20px -8px rgba(184,134,11,.75);
  }
  .btn-primary:hover{background:linear-gradient(135deg,#F7DC83,#D4A52A);border-color:transparent;}
  .btn-ghost{background:transparent;}
  .btn:disabled{opacity:.6;cursor:default;transform:none;}
  .btn .spinner{display:none;width:15px;height:15px;border:2px solid rgba(26,20,5,.3);border-top-color:#1A1405;border-radius:50%;animation:spin .7s linear infinite;}
  .btn.loading .spinner{display:inline-block;}
  .add-btn{display:none;}
  .fab{
    position:fixed;right:16px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:50;
    display:none;align-items:center;gap:8px;height:54px;padding:0 22px 0 18px;border-radius:999px;border:0;
    background:linear-gradient(135deg,#F3D26B,#C9971C);color:#1A1405;font-weight:800;font-size:15px;cursor:pointer;
    box-shadow:0 14px 30px -8px rgba(184,134,11,.85), 0 0 0 1px rgba(255,255,255,.08) inset;
    transition:transform .12s ease;
  }
  .fab:active{transform:scale(.96);}
  .fab svg,.add-btn svg{width:18px;height:18px;}
  .fab:focus-visible{outline:2px solid var(--strong);outline-offset:3px;}

  /* ---------- Add bill dialog ---------- */
  .modal{
    padding:0;border:1px solid var(--border-strong);border-radius:22px;
    background:var(--panel-solid);color:var(--text);
    width:min(520px, calc(100% - 32px));max-width:none;max-height:calc(100dvh - 48px);
    box-shadow:0 40px 90px -20px rgba(0,0,0,.85);overflow:hidden;
  }
  .modal[open]{display:flex;flex-direction:column;animation:modalIn .22s cubic-bezier(.2,.8,.2,1);}
  .modal::backdrop{background:var(--backdrop);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);}
  @keyframes modalIn{from{opacity:0;transform:translateY(12px) scale(.98);}to{opacity:1;transform:none;}}
  @keyframes sheetUp{from{transform:translateY(100%);}to{transform:none;}}
  /* flex-basis auto (not 0%): iOS Safari collapses 0%-basis children of an auto-height dialog to zero height */
  .modal form{display:flex;flex-direction:column;flex:1 1 auto;min-height:0;}
  .modal-head{display:flex;align-items:center;gap:12px;padding:18px 18px 16px 20px;border-bottom:1px solid var(--border);}
  .modal-icon{width:42px;height:42px;border-radius:13px;flex-shrink:0;display:grid;place-items:center;
    background:linear-gradient(135deg,#F3D26B,#B8860B);box-shadow:0 8px 18px -8px rgba(226,180,58,.8);}
  .modal-icon svg{width:20px;height:20px;}
  .modal-titles{min-width:0;flex:1;}
  .modal-title{font-family:var(--display);font-size:18px;font-weight:700;margin:0;letter-spacing:-.02em;}
  .modal-sub{margin:3px 0 0;font-size:12.5px;color:var(--muted);}
  .modal-sub b{color:var(--brand);font-weight:700;}
  .icon-btn{width:38px;height:38px;border-radius:11px;border:1px solid var(--border);background:transparent;color:var(--muted);
    display:grid;place-items:center;cursor:pointer;flex-shrink:0;transition:background .15s ease,color .15s ease;}
  .icon-btn:hover{background:var(--panel-alt);color:var(--text);}
  .icon-btn svg{width:18px;height:18px;}
  .modal-body{padding:18px 20px 20px;overflow-y:auto;overscroll-behavior:contain;display:grid;gap:18px;flex:1 1 auto;min-height:0;-webkit-overflow-scrolling:touch;}
  .modal-foot{
    display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;
    padding:14px 20px calc(14px + env(safe-area-inset-bottom));border-top:1px solid var(--border);background:var(--foot-bg);
  }
  .foot-btns{display:flex;gap:8px;margin-left:auto;}
  .foot-btns .btn{min-height:44px;padding:10px 18px;font-size:14px;}
  .input{
    background:var(--panel-alt);border:1px solid var(--border-strong);color:var(--text);
    border-radius:11px;padding:11px 12px;font-size:16px;width:100%;font-family:inherit;min-height:46px;
    -webkit-appearance:none;appearance:none;transition:border-color .15s ease, box-shadow .15s ease;
  }
  .input::placeholder{color:var(--muted);opacity:.8;}
  .input:hover{border-color:rgba(200,190,158,.4);}
  .input:focus{outline:none;border-color:var(--brand);box-shadow:0 0 0 3px rgba(226,180,58,.22);}
  .input[type=date]::-webkit-calendar-picker-indicator{opacity:.85;cursor:pointer;}
  .date-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;}
  .date-row .input{flex:1 1 180px;min-width:0;cursor:pointer;}
  .date-quick{display:flex;gap:6px;}
  .date-quick .chip{min-height:40px;padding:8px 14px;font-size:13px;}
  input[type=date]{cursor:pointer;}
  input[type=date]::-webkit-date-and-time-value{text-align:left;}
  .amount-wrap{position:relative;}
  .amount-wrap .cur{position:absolute;left:15px;top:50%;transform:translateY(-50%);color:var(--muted);font-weight:700;font-size:16px;pointer-events:none;}
  .amount-wrap .input{padding-left:50px;font-size:22px;min-height:56px;}
  .req{color:var(--rose);}
  .field-hint{font-size:12px;color:var(--muted);display:flex;align-items:center;gap:6px;}
  .field-hint .tag{background:rgba(226,180,58,.16);color:var(--brand);border-radius:6px;padding:2px 7px;font-weight:700;font-size:11px;}
  .field-err{font-size:12px;color:var(--rose);font-weight:600;}
  .field-hint:empty,.field-err:empty,.form-err:empty,.form-ok:empty{display:none;}
  .field.invalid .input,.field.invalid .combo-btn{border-color:var(--rose);}
  .dup-warn{background:rgba(245,181,68,.10);border:1px solid rgba(245,181,68,.42);color:var(--warn-text);border-radius:12px;padding:11px 13px;font-size:13px;line-height:1.5;}
  .form-err{background:rgba(242,112,122,.10);border:1px solid rgba(242,112,122,.42);color:var(--err-text);border-radius:12px;padding:11px 13px;font-size:13px;line-height:1.5;}
  .form-ok{background:rgba(52,211,153,.10);border:1px solid rgba(52,211,153,.4);color:var(--ok-text);border-radius:12px;padding:10px 13px;font-size:13px;font-weight:600;}
  .check{display:flex;align-items:center;gap:9px;font-size:13px;color:var(--text-2);cursor:pointer;user-select:none;}
  .check input{width:18px;height:18px;accent-color:var(--brand);margin:0;cursor:pointer;}
  .sale-check{margin:2px 0 4px;}
  .modal .combo-panel{position:static;margin-top:6px;box-shadow:none;animation:none;}
  .modal .combo-list{max-height:210px;}
  .combo-new .n{color:var(--brand);font-weight:600;display:flex;align-items:center;gap:8px;}
  .combo-new svg{width:15px;height:15px;flex-shrink:0;}

  /* ---------- Install app ---------- */
  .install-btn svg,.install-link svg{width:16px;height:16px;}
  .install-link{
    margin-top:14px;background:none;border:1px solid var(--border-strong);color:var(--brand);
    border-radius:12px;padding:11px;width:100%;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;
    display:inline-flex;align-items:center;justify-content:center;gap:8px;
  }
  .install-link:hover{border-color:var(--brand);}
  .install-banner{
    position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:55;
    display:flex;align-items:center;gap:12px;padding:12px;border-radius:18px;
    background:var(--panel-solid);border:1px solid var(--border-strong);box-shadow:0 20px 44px -12px rgba(0,0,0,.8);
    animation:pop .25s ease-out;max-width:520px;margin:0 auto;
  }
  .install-banner[hidden]{display:none;}
  .install-banner img{border-radius:12px;flex-shrink:0;}
  .ib-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;}
  .ib-text b{font-size:14px;}
  .ib-text span{font-size:12px;color:var(--muted);}
  .install-banner .btn{padding:9px 14px;}
  .ios-help .modal-body{display:block;}
  .ios-steps{margin:0;padding-left:20px;display:grid;gap:14px;font-size:14.5px;line-height:1.5;color:var(--text-2);}
  .ios-steps b{color:var(--text);}
  .ios-steps svg{width:18px;height:18px;vertical-align:-3px;color:var(--brand);}
  @media (display-mode: standalone){ .install-btn,.install-link,.install-banner{display:none !important;} }

  /* ---------- Toast ---------- */
  .toast{
    position:fixed;left:50%;bottom:calc(88px + env(safe-area-inset-bottom));z-index:60;
    transform:translate(-50%,16px);opacity:0;pointer-events:none;
    max-width:calc(100% - 32px);width:max-content;
    background:var(--float-bg);color:var(--text);border:1px solid var(--border-strong);border-radius:14px;
    padding:12px 16px;font-size:13.5px;font-weight:600;box-shadow:0 18px 40px -12px rgba(0,0,0,.8);
    display:flex;align-items:center;gap:10px;transition:opacity .2s ease, transform .2s ease;
  }
  .toast.show{opacity:1;transform:translate(-50%,0);}
  .toast::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--green);flex-shrink:0;}
  .toast.error::before{background:var(--rose);}

  footer.site-foot{max-width:1080px;margin:22px auto 0;padding:11px 16px 14px;text-align:center;color:var(--muted);font-size:10.5px;border-top:1px solid var(--border);position:relative;}
  footer.site-foot::before{content:"";position:absolute;left:50%;top:-1px;width:64px;height:2px;transform:translateX(-50%);border-radius:2px;background:linear-gradient(90deg,transparent,var(--brand),transparent);}
  .sf-brand{display:inline-flex;align-items:center;gap:6px;color:var(--text);font:700 11.5px var(--display);letter-spacing:.02em;}
  .sf-mark{display:grid;place-items:center;width:18px;height:18px;border-radius:6px;background:rgba(226,180,58,.16);border:1px solid rgba(226,180,58,.4);color:var(--brand);} .sf-mark svg{width:10px;height:10px;}
  .sf-line{margin-top:3px;font-size:10px;} .sf-copy{margin-top:2px;font-size:10px;letter-spacing:.02em;color:var(--text-2);font-weight:500;}





  /* ---------- Secondary dashboard button (Sheets & Bills) ---------- */
  .sup-cta.alt{
    margin-top:14px;color:var(--text);
    background:linear-gradient(120deg,rgba(226,180,58,.16),rgba(174,182,178,.10));background-size:100% 100%;
    border:1px solid rgba(226,180,58,.45);box-shadow:none;animation:none;
  }
  .sup-cta.alt::before{display:none;}
  .sup-cta.alt:hover{border-color:var(--brand);background-position:0 0;}
  .sup-cta.alt .sup-cta-ic{background:rgba(226,180,58,.18);color:var(--brand);}
  .sup-cta.alt .sup-cta-ar{color:var(--brand);}

  /* ---------- Sheets & Bills page ---------- */
  #sheetsView .sec-head{margin-top:14px;}
  .sb-tabs-wrap{
    position:sticky;top:var(--hdr,64px);z-index:20;margin:0 -16px;padding:10px 16px;
    background:var(--tabs-bg);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
    border-bottom:1px solid var(--border);
  }
  .sb-tabs{position:relative;display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;}
  .sb-tabs::-webkit-scrollbar{display:none;}
  .sb-tab{
    flex:0 0 auto;min-width:60px;padding:8px 14px 7px;border-radius:12px;cursor:pointer;
    background:transparent;border:1px solid var(--border-strong);color:var(--text-2);
    font-family:inherit;font-size:13px;font-weight:600;line-height:1.2;text-align:center;
    display:flex;flex-direction:column;align-items:center;gap:2px;transition:all .15s ease;
  }
  .sb-tab small{font-size:10.5px;font-weight:500;color:var(--muted);}
  .sb-tab:hover{border-color:var(--brand);color:var(--text);}
  .sb-tab[aria-selected="true"]{background:rgba(226,180,58,.18);border-color:var(--brand);color:var(--strong);}
  .sb-tab[aria-selected="true"] small{color:var(--brand);}
  .sb-tab.empty{opacity:.5;}
  .sb-tab:focus-visible,.sb-search:focus-visible{outline:2px solid var(--brand);outline-offset:2px;}
  #sbStats .sv-stats{margin-top:18px;}
  .sb-controls{margin-bottom:16px;}
  .sb-ctl-grid{display:grid;gap:12px;}
  .sb-search{
    background:var(--panel-alt);border:1px solid var(--border-strong);color:var(--text);
    border-radius:11px;padding:11px 12px;font-size:14px;width:100%;font-family:inherit;min-height:44px;
    -webkit-appearance:none;appearance:none;transition:border-color .15s ease;
  }
  .sb-search:hover{border-color:rgba(200,190,158,.4);}
  .sb-search::placeholder{color:var(--muted);}
  .sb-hint{font-size:12px;color:var(--muted);margin-top:12px;}
  .sb-hint:empty{display:none;}
  .sb-count{font-size:12px;color:var(--muted);}
  .sb-colhead{display:none;}
  .sb-row{display:grid;grid-template-columns:1fr auto;gap:3px 12px;align-items:center;padding:12px 0;border-top:1px solid var(--border);}
  .sb-sup{grid-column:1;font-size:13.5px;font-weight:600;overflow-wrap:anywhere;min-width:0;}
  .sb-amt{grid-column:2;grid-row:1 / span 2;text-align:right;font-size:13.5px;white-space:nowrap;}
  .sb-meta{grid-column:1;display:flex;flex-wrap:wrap;gap:2px 12px;font-size:12px;color:var(--muted);}
  .sb-inv.none{opacity:.7;}
  @media(min-width:680px){
    .sb-ctl-grid{grid-template-columns:1.4fr 1fr;}
    .sb-colhead,.sb-row{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1.2fr) 120px 80px 150px;gap:12px;align-items:center;}
    .sb-colhead{font-size:11.5px;font-weight:600;color:var(--muted);padding:2px 0 10px;}
    .sb-colhead .r{text-align:right;}
    .sb-meta{display:contents;}
    .sb-sup,.sb-amt{grid-column:auto;grid-row:auto;}
    .sb-inv,.sb-date,.sb-rown{font-size:13px;color:var(--text-2);}
    .sb-rown{color:var(--muted);}
  }

  /* ---------- Top 5 period filter ---------- */
  #topSuppliersPanel .top-custom{margin-top:14px;}
  .top-summary{display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 12px;margin:14px 0 4px;padding-top:14px;border-top:1px solid var(--border);font-size:12px;color:var(--muted);}
  .top-summary b{color:var(--text);font-weight:600;}

  /* ---------- Supplier Bills call-to-action (glowing) ---------- */
  .sup-cta{
    position:relative;isolation:isolate;display:flex;align-items:center;gap:14px;width:100%;
    margin:22px 0 0;padding:16px 18px;text-align:left;cursor:pointer;color:#1A1405;font-family:inherit;
    background:linear-gradient(120deg,#F7DC83 0%,#E2B43A 45%,#C9971C 100%);
    background-size:200% 100%;
    border:1px solid rgba(255,244,200,.55);border-radius:var(--radius);
    box-shadow:0 0 0 0 rgba(226,180,58,.55),0 10px 30px -8px rgba(226,180,58,.65);
    animation:ctaGlow 2.6s ease-in-out infinite;
    transition:transform .15s ease,background-position .4s ease;
  }
  .sup-cta::before{ /* soft halo behind the button */
    content:"";position:absolute;inset:-6px;z-index:-1;border-radius:calc(var(--radius) + 6px);
    background:radial-gradient(60% 120% at 50% 50%,rgba(226,180,58,.45),transparent 70%);
    filter:blur(10px);opacity:.7;animation:ctaHalo 2.6s ease-in-out infinite;
  }
  .sup-cta:hover{background-position:100% 0;}
  .sup-cta:active{transform:scale(.985);}
  .sup-cta:focus-visible{outline:2px solid var(--strong);outline-offset:3px;}
  .sup-cta-ic{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;flex-shrink:0;background:rgba(26,20,5,.14);}
  .sup-cta-ic svg{width:21px;height:21px;}
  .sup-cta-tx{display:flex;flex-direction:column;min-width:0;flex:1;}
  .sup-cta-tx b{font-size:15.5px;font-weight:700;letter-spacing:-.01em;}
  .sup-cta-tx small{font-size:12px;font-weight:500;opacity:.75;margin-top:1px;}
  .sup-cta-ar{width:22px;height:22px;flex-shrink:0;transition:transform .2s ease;}
  .sup-cta:hover .sup-cta-ar{transform:translateX(4px);}
  @keyframes ctaGlow{
    0%,100%{box-shadow:0 0 0 0 rgba(226,180,58,.5),0 10px 30px -8px rgba(226,180,58,.55);}
    50%{box-shadow:0 0 0 9px rgba(226,180,58,0),0 14px 40px -6px rgba(251,227,142,.85);}
  }
  @keyframes ctaHalo{0%,100%{opacity:.45;}50%{opacity:.95;}}

  /* ---------- Supplier bills page ---------- */
  .sv-top{margin-bottom:2px;}
  #supplierView .sec-head{margin-top:14px;}
  .sv-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0;}
  .sv-stat{background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:12px 14px;min-width:0;}
  .sv-stat .k{font-size:11.5px;color:var(--text-2);font-weight:600;}
  .sv-stat .v{font-size:clamp(14px,4.2vw,20px);margin-top:5px;white-space:nowrap;line-height:1.2;}
  .sv-stat.main{grid-column:1 / -1;background:linear-gradient(135deg,rgba(226,180,58,.14),rgba(174,182,178,.10));border-color:rgba(226,180,58,.28);}
  .sv-stat.main .v{font-size:clamp(24px,8vw,34px);white-space:normal;overflow-wrap:anywhere;}
  .sv-stat .s{font-size:11.5px;color:var(--muted);margin-top:4px;}
  .sv-head{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 12px;padding-bottom:12px;}
  .sv-name{font-size:15px;font-weight:700;overflow-wrap:anywhere;}
  .sv-period{font-size:12px;color:var(--muted);}
  .sv-month{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:16px 0 8px;border-bottom:1px solid var(--border-strong);}
  .sv-month:first-of-type{padding-top:4px;}
  .sv-month .m{font-size:13px;font-weight:700;color:var(--brand);}
  .sv-month .t{font-size:12px;color:var(--muted);}
  .sv-row{display:grid;grid-template-columns:1fr auto;align-items:center;gap:2px 12px;padding:11px 0;border-bottom:1px solid var(--border);}
  .sv-inv{grid-column:1;grid-row:1;font-size:13.5px;font-weight:600;overflow-wrap:anywhere;min-width:0;}
  .sv-inv.none{color:var(--muted);font-weight:500;}
  .sv-date{grid-column:1;grid-row:2;font-size:12px;color:var(--muted);}
  .sv-amt{grid-column:2;grid-row:1 / span 2;font-size:13.5px;text-align:right;white-space:nowrap;}
  .sv-foot{display:flex;justify-content:space-between;gap:10px;padding-top:14px;font-size:13px;font-weight:700;}
  .sv-note{font-size:12px;color:var(--amber);margin-top:12px;}
  @media(min-width:680px){
    .sv-stats{grid-template-columns:1.6fr 1fr 1fr 1fr;}
    .sv-stat.main{grid-column:auto;}
    .sv-row{grid-template-columns:130px 1fr auto;}
    .sv-date{grid-column:1;grid-row:1;font-size:12.5px;}
    .sv-inv{grid-column:2;grid-row:1;}
    .sv-amt{grid-column:3;grid-row:1;}
  }

  @media(min-width:680px){
    .authed .add-btn{display:inline-flex;}
    .overview{grid-template-columns:1.2fr 1fr;}
    .hero{display:flex;flex-direction:column;justify-content:center;}
    .kpi-grid{grid-template-columns:1fr;}
    .finder-grid{grid-template-columns:1.3fr 1fr;align-items:stretch;}
    .chart{gap:10px;}
    .chart-labels{gap:10px;}
    .chart-labels span{font-size:11.5px;}
  }
  @media(max-width:679px){
    .authed .fab{display:inline-flex;}
    body.authed{padding-bottom:calc(96px + env(safe-area-inset-bottom));}
    .modal{width:100%;margin:auto 0 0;border-radius:22px 22px 0 0;border-bottom:0;max-height:calc(100dvh - env(safe-area-inset-top) - 12px);}
    .modal[open]{animation:sheetUp .28s cubic-bezier(.2,.8,.2,1);}
    .modal-head{position:relative;padding-top:24px;}
    .modal-head::before{content:"";position:absolute;top:8px;left:50%;transform:translateX(-50%);width:38px;height:4px;border-radius:2px;background:var(--border-strong);}
    .foot-btns{width:100%;}
    .foot-btns .btn{flex:1;justify-content:center;}
  }
  @media(max-width:430px){
    #refreshBtn .lbl{display:none;}
    #refreshBtn{padding:9px 11px;}
    .brand-title{font-size:13.5px;letter-spacing:.04em;}
  }
  @media(max-width:560px){
    .chart{gap:4px;}
    .chart-labels{gap:4px;}
    .chart-labels span{font-size:9px;letter-spacing:-.04em;}
  }
  @media(max-width:420px){
    .chart-labels span{font-size:8.5px;}
  }
  @media(max-width:350px){
    .chart{gap:2px;}
    .chart-labels{gap:2px;}
    .chart-labels span{font-size:7px;letter-spacing:-.06em;}
  }
  @media(max-width:380px){
    .chart{gap:3px;}
    .chart-labels{gap:2px;}
    #refreshBtn .lbl{display:none;}
  }
  @media (prefers-reduced-motion: reduce){
    *,*::before,*::after{animation:none !important;transition:none !important;}
  }

  /* ---------- Lock screen ---------- */
  #lockScreen{
    position:fixed;inset:0;z-index:100;
    background:
      radial-gradient(700px 420px at 85% 10%, rgba(226,180,58,.16), transparent 60%),
      radial-gradient(600px 400px at 10% 90%, rgba(174,182,178,.10), transparent 60%),
      var(--bg);
    display:flex;align-items:center;justify-content:center;
    padding:max(20px, env(safe-area-inset-top)) max(20px, env(safe-area-inset-right)) max(20px, env(safe-area-inset-bottom)) max(20px, env(safe-area-inset-left));
    overflow-y:auto;
  }
  #lockScreen.hidden{display:none;}
  .lock-card{
    width:100%;max-width:380px;background:var(--lock-card);border:1px solid var(--border-strong);
    border-radius:24px;padding:34px 28px 28px;text-align:center;
    box-shadow:0 30px 60px -20px rgba(0,0,0,.7);
    backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
    animation:pop .3s ease-out;
  }
  .lock-mark{display:block;width:104px;height:104px;margin:0 auto 14px;filter:drop-shadow(0 10px 24px rgba(226,180,58,.35));}
  .wordmark{font-family:var(--brandfont);display:flex;flex-direction:column;align-items:center;line-height:1;margin-bottom:18px;}
  .wordmark span{background:linear-gradient(90deg,#FBE38E,#E2B43A 55%,#C9971C);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:800;}
  .wm-1{font-size:40px;letter-spacing:.12em;margin-right:-.12em;}
  .wm-2{font-size:14px;letter-spacing:.34em;margin-top:8px;margin-right:-.34em;}
  .lock-divider{font-family:var(--display);display:flex;align-items:center;gap:12px;margin:0 0 10px;color:var(--text);font-size:15px;font-weight:700;}
  .lock-divider::before,.lock-divider::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--border-strong),transparent);}
  .lock-sub{font-size:13.5px;color:var(--text-2);margin-bottom:24px;line-height:1.5;}
  #lockError{color:var(--rose);font-size:12.5px;margin-top:14px;min-height:16px;line-height:1.45;}
  #googleSignInBtn{
    width:100%;background:#fff;border:0;color:#1f2937;
    border-radius:12px;padding:13px;font-size:14.5px;font-weight:600;cursor:pointer;
    display:flex;align-items:center;justify-content:center;gap:10px;
    transition:transform .1s ease, box-shadow .15s ease;
    box-shadow:0 8px 20px -8px rgba(255,255,255,.35);
  }
  #googleSignInBtn:hover{box-shadow:0 10px 26px -8px rgba(255,255,255,.5);}
  #googleSignInBtn:active{transform:scale(.98);}
  #googleSignInBtn:disabled{opacity:.6;cursor:default;}
  .lock-copy{margin-top:8px;text-align:center;font-size:11px;color:var(--muted);letter-spacing:.02em;}
  .lock-foot{margin-top:22px;font-size:11.5px;color:var(--muted);display:flex;align-items:center;justify-content:center;gap:6px;}

  /* ---------- Theme button ---------- */
  .theme-btn{padding:9px 11px;}
  .theme-btn svg{width:17px;height:17px;}
  .lock-theme{position:fixed;top:max(14px, env(safe-area-inset-top));right:max(14px, env(safe-area-inset-right));z-index:101;}
  html[data-theme="dark"] .i-moon,html[data-theme="light"] .i-sun{display:none;}  /* show the icon of the mode you will switch to */



  /* ---------- Tappable "This Month" card ---------- */
  .kpi-link{cursor:pointer;-webkit-user-select:none;user-select:none;}
  .kpi-link:hover{border-color:var(--brand);}
  .kpi-link:active{transform:scale(.98);}
  .kpi-link:focus-visible{outline:2px solid var(--brand);outline-offset:2px;}
  .kpi-sub-row{display:flex;align-items:center;justify-content:space-between;gap:8px;}
  .kpi-go{width:16px;height:16px;flex-shrink:0;color:var(--brand);transition:transform .18s ease;}
  .kpi-link:hover .kpi-go{transform:translateX(3px);}


  /* ---------- System Log ---------- */
  .mi-go{width:16px;height:16px;flex-shrink:0;color:#94978E;}
  #logView .sec-head{margin-top:14px;}
  #lgStats .sv-stats{margin-top:18px;}
  .lg-controls{margin-bottom:16px;}
  .lg-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;}

  /* bottom menu */
  .bottom-nav{position:fixed;left:50%;bottom:calc(8px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:58;width:calc(100% - 24px);max-width:420px;display:grid;grid-template-columns:repeat(var(--n,2),1fr);padding:5px;border-radius:26px;background:var(--panel-solid);border:1px solid var(--border-strong);box-shadow:0 20px 44px -16px rgba(0,0,0,.6);}
  @supports (backdrop-filter:blur(10px)){.bottom-nav{background:color-mix(in srgb,var(--panel-solid) 88%,transparent);-webkit-backdrop-filter:blur(16px) saturate(1.4);backdrop-filter:blur(16px) saturate(1.4);}}
  .bottom-nav[hidden]{display:none;}
  .bottom-nav[data-n="1"]{max-width:190px;}
  .nav-ind{position:absolute;top:5px;bottom:5px;left:5px;width:calc((100% - 10px) / var(--n,2));border-radius:21px;background:linear-gradient(180deg,rgba(255,236,170,.30) 0%,rgba(226,180,58,.16) 55%,rgba(201,151,28,.10) 100%);border:1px solid rgba(240,200,80,.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 -8px 14px -8px rgba(226,180,58,.35),0 6px 16px -8px rgba(226,180,58,.55);transform:translateX(calc(var(--i,0) * 100%));transition:transform .5s cubic-bezier(.3,.9,.3,1.12);pointer-events:none;}
  .bottom-nav button{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:7px 6px 6px;border:0;border-radius:21px;background:transparent;color:var(--muted);font:600 11px inherit;font-family:inherit;letter-spacing:.02em;cursor:pointer;transition:color .25s ease;-webkit-tap-highlight-color:transparent;}
  .bottom-nav button .nav-ic{width:36px;height:36px;overflow:visible;filter:saturate(.45) brightness(.82) drop-shadow(0 3px 3px rgba(0,0,0,.35));opacity:.78;transition:transform .4s cubic-bezier(.3,.9,.3,1.3),filter .3s ease,opacity .3s ease;}
  .bottom-nav button:active .nav-ic{transform:scale(.9);}
  .bottom-nav button[aria-current="true"]{color:var(--brand);}
  .bottom-nav button[aria-current="true"] .nav-ic{filter:saturate(1.1) drop-shadow(0 5px 5px rgba(0,0,0,.4)) drop-shadow(0 0 8px rgba(226,180,58,.35));opacity:1;transform:translateY(-2px) scale(1.1);animation:navpop .5s cubic-bezier(.3,.9,.3,1.3);}
  :root[data-theme="light"] .bottom-nav button .nav-ic{filter:saturate(.55) drop-shadow(0 3px 3px rgba(0,0,0,.2));}
  @keyframes navpop{0%{transform:translateY(5px) scale(.8);}60%{transform:translateY(-5px) scale(1.18);}100%{transform:translateY(-2px) scale(1.1);}}
  .bottom-nav button:focus-visible{outline:2px solid var(--brand);outline-offset:-2px;}
  body.has-nav{padding-bottom:calc(88px + env(safe-area-inset-bottom));}
  body.has-nav .fab{bottom:calc(92px + env(safe-area-inset-bottom));}
  body.on-cheque .fab{display:none !important;}
  body.has-nav .toast{bottom:calc(142px + env(safe-area-inset-bottom));}
  body.has-nav .install-banner{bottom:calc(136px + env(safe-area-inset-bottom));}
  /* calendar */
  .cal-card{margin-top:0;padding:10px 10px 10px;}
  .cal-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 2px;}
  .cal-title{text-align:center;} .cal-title b{display:block;font:700 17px var(--display);line-height:1.2;} .cal-title span{font:600 12px var(--num);color:var(--muted);letter-spacing:.08em;}
  .cal-nav{display:grid;place-items:center;width:36px;height:36px;border-radius:11px;border:1px solid var(--border-strong);background:var(--panel-alt);color:var(--text);cursor:pointer;} .cal-nav svg{width:16px;height:16px;} .cal-nav:disabled{opacity:.35;cursor:default;} .cal-nav:active:not(:disabled){transform:scale(.92);}
  .cal-sum{display:grid;grid-template-columns:1.7fr .8fr 1fr;gap:1px;margin:8px 0;background:var(--border);border:1px solid var(--border);border-radius:12px;overflow:hidden;} .cal-sum div{background:var(--track-bg);padding:6px 9px;min-width:0;} .cal-sum span{display:block;font-size:10.5px;color:var(--muted);font-weight:600;} .cal-sum b{display:block;margin-top:1px;font:700 12.5px var(--num);white-space:nowrap;}
  .cal-wk,.cal-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;} .cal-wk span{text-align:center;font-size:10px;font-weight:700;color:var(--muted);padding:0 0 4px;}
  .cal-grid i{display:block;} .cal-grid{min-height:60px;}
  .cal-d{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:1px;min-height:44px;padding:4px 1px 3px;border-radius:10px;border:1px solid var(--border);background:linear-gradient(180deg,rgba(226,180,58,calc(var(--h,0) * .36)),rgba(226,180,58,calc(var(--h,0) * .12))),var(--panel-alt);color:var(--text);font-family:inherit;min-width:0;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .15s ease,border-color .15s ease;}
  .cal-d b{font:700 13px var(--num);line-height:1.2;} .cal-d em{font:600 9.5px var(--num);line-height:1.2;font-style:normal;color:var(--text-2);letter-spacing:-.02em;white-space:nowrap;}
  .cal-d:disabled{background:transparent;border-color:transparent;color:var(--muted);cursor:default;opacity:.7;} .cal-d.wk:disabled b{opacity:.6;}
  .cal-d.has:hover{border-color:var(--brand);} .cal-d.has:active{transform:scale(.94);}
  .cal-d.today{border-color:var(--brand);box-shadow:0 0 0 2px rgba(226,180,58,.35);} .cal-d.today b{color:var(--brand);}
  .cal-d.has em{color:var(--text);} .cal-d:focus-visible{outline:2px solid var(--brand);outline-offset:2px;}
  .cal-grid>*{animation:cqfade .35s ease backwards;animation-delay:calc(var(--k,0) * 8ms);}
  .cal-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:8px;font-size:11.5px;color:var(--muted);}
  .cal-today{min-height:30px;padding:0 12px;border-radius:999px;border:1px solid var(--brand);background:rgba(226,180,58,.14);color:var(--brand);font:700 12.5px inherit;font-family:inherit;cursor:pointer;}
  @media (max-height:700px){.cal-d{min-height:38px;}.cal-sum{display:none;}}
  /* day popup */
  .cq-modal{position:fixed;inset:0;z-index:80;display:flex;align-items:flex-end;justify-content:center;background:rgba(5,8,8,0);transition:background .22s ease;} .cq-modal[hidden]{display:none;} .cq-modal.open{background:rgba(5,8,8,.62);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);}
  .cq-sheet{position:relative;width:100%;max-width:520px;max-height:88vh;overflow-y:auto;overscroll-behavior:contain;padding:18px 16px calc(18px + env(safe-area-inset-bottom));border-radius:24px 24px 0 0;background:var(--panel-solid);border:1px solid var(--border-strong);border-bottom:0;box-shadow:0 -20px 50px -16px rgba(0,0,0,.6);transform:translateY(40px);opacity:0;transition:transform .32s cubic-bezier(.2,.9,.25,1.05),opacity .22s ease;}
  .cq-modal.open .cq-sheet{transform:none;opacity:1;}
  @media (min-width:640px){.cq-modal{align-items:center;} .cq-sheet{border-radius:24px;border-bottom:1px solid var(--border-strong);}}
  body.modal-open{overflow:hidden;}
  .md-h{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;} .md-date{font:700 17px var(--display);line-height:1.25;} .md-rel{margin-top:3px;font-size:12px;color:var(--muted);}
  .md-x{flex:0 0 auto;display:grid;place-items:center;width:40px;height:40px;margin:-4px -4px 0 0;border-radius:50%;border:1px solid var(--border-strong);background:var(--panel-alt);color:var(--text);cursor:pointer;} .md-x svg{width:17px;height:17px;} .md-x:focus-visible{outline:2px solid var(--brand);outline-offset:2px;}
  .md-tot{margin-top:14px;padding:14px 16px;border-radius:16px;background:linear-gradient(135deg,rgba(226,180,58,.18),rgba(226,180,58,.06));border:1px solid rgba(226,180,58,.32);} .md-tot span{display:block;font-size:11.5px;color:var(--text-2);font-weight:600;} .md-tot b{display:block;margin:3px 0;font:700 28px var(--num);line-height:1.1;} .md-tot em{font-style:normal;font-size:12px;color:var(--muted);}
  .md-banks{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin-top:10px;}
  .md-bt{padding:11px 13px;border-radius:14px;color:#fff;display:flex;flex-direction:column;gap:2px;min-width:0;} .md-bt span{font-size:11.5px;font-weight:700;opacity:.92;} .md-bt b{font:700 16px var(--num);} .md-bt em{font-style:normal;font-size:11px;opacity:.8;}
  .md-sec{margin-top:14px;} .md-sh{display:flex;justify-content:space-between;align-items:center;gap:10px;padding-bottom:6px;font:600 12.5px var(--num);color:var(--text-2);}
  .md-r{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--border);} .md-r>div{min-width:0;} .md-r b{display:block;font-size:13.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;} .md-r em{display:block;margin-top:2px;font-style:normal;font-size:11.5px;color:var(--muted);} .md-r strong{font:700 14px var(--num);white-space:nowrap;}
  .md-find{width:100%;min-height:46px;margin-top:16px;border-radius:13px;border:1px solid var(--border-strong);background:var(--panel-alt);color:var(--text);font:600 14px inherit;font-family:inherit;cursor:pointer;}
  @media (prefers-reduced-motion:reduce){.cq-sheet,.cq-modal,.cal-grid>*{transition:none !important;animation:none !important;}}
  .md-grab{display:block;width:42px;height:5px;margin:-6px auto 12px;border-radius:3px;background:var(--border-strong);}
  @media (min-width:640px){.md-grab{display:none;}}
  .cq-sheet{touch-action:pan-y;}
  .cq-link{display:inline;padding:0;border:0;background:none;color:var(--brand);font:700 12px inherit;font-family:inherit;cursor:pointer;text-decoration:underline;text-underline-offset:3px;} .cq-link:focus-visible{outline:2px solid var(--brand);outline-offset:3px;border-radius:4px;}
  .cq-ytotrow .cq-link{font-size:12.5px;} .cq-dc2 .cq-link{font-size:12px;}
  .md-hero{position:relative;overflow:hidden;isolation:isolate;margin-top:2px;padding:16px;border-radius:18px;color:#fff;} .md-hero .bk-top{padding-right:46px;}
  .md-hero-v{margin-top:14px;font:700 clamp(26px,8vw,32px) var(--num);line-height:1.1;} .md-hero-s{margin-top:4px;font-size:12px;opacity:.85;}
  .md-x-lt{position:absolute;top:10px;right:10px;margin:0;background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.32);color:#fff;}
  .md-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px;} .md-stats div{padding:10px 11px;border-radius:13px;background:var(--track-bg);border:1px solid var(--border);min-width:0;} .md-stats span{display:block;font-size:10.5px;font-weight:600;color:var(--muted);} .md-stats b{display:block;margin-top:3px;font:700 12.5px var(--num);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} .md-stats em{display:block;margin-top:2px;font-style:normal;font-size:10.5px;color:var(--muted);}
  .md-btn{width:100%;background:none;border-left:0;border-right:0;border-bottom:0;color:var(--text);font-family:inherit;text-align:left;cursor:pointer;} .md-btn:active{opacity:.7;}
  .md-m{display:grid;grid-template-columns:78px 1fr 52px;align-items:center;gap:10px;padding:6px 0;font-size:12px;color:var(--text-2);} .md-m i{display:block;height:7px;border-radius:4px;background:var(--track-bg);overflow:hidden;} .md-m u{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#C9971C,#F3D26B);text-decoration:none;} .md-m b{font:700 12px var(--num);text-align:right;color:var(--text);} .md-m.cur span{color:var(--brand);font-weight:700;}
  /* finder v2 */
  .cq-search{display:flex;gap:8px;} .cq-search .cq-in:first-child{flex:1;min-width:0;} .cq-banksel{flex:0 0 38%;max-width:170px;font-weight:600;}
  .cq-custom{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;padding:12px 12px 2px;background:var(--panel);border:1px solid var(--border);border-radius:16px;animation:cqfade .3s ease;} .cq-custom .field{margin-bottom:10px;}
  .cq-sum{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:14px 0 2px;background:none;border:0;border-radius:0;overflow:visible;}
  .cq-sum>div{position:relative;overflow:hidden;padding:11px 10px 10px;border-radius:14px;background:var(--panel);border:1px solid var(--border);min-width:0;}
  .cq-sum>div::before{content:"";position:absolute;left:0;right:0;top:0;height:3px;background:var(--muted);opacity:.55;} .cq-sum .up::before{background:#34D399;opacity:1;} .cq-sum .all::before{background:var(--brand);opacity:1;}
  .cq-sum span{display:block;font-size:10px;color:var(--muted);font-weight:700;letter-spacing:.05em;text-transform:uppercase;}
  .cq-sum b{display:block;margin-top:5px;font:700 clamp(13px,4.1vw,15.5px) var(--num);white-space:nowrap;overflow:visible;text-overflow:clip;letter-spacing:-.02em;}
  .cq-sum em{display:block;margin-top:2px;font-style:normal;font-size:10.5px;color:var(--muted);}
  .cq-sum .up b{color:var(--ok-text,#34D399);} .cq-sum .all b{color:var(--text);} .cq-sum .ps b{color:var(--text-2);}
  .cq-day{margin-top:14px;border-radius:18px;} 
  .cq-dayhead{display:flex;align-items:center;gap:12px;padding:12px 14px;background:linear-gradient(180deg,rgba(226,180,58,.12),rgba(226,180,58,.04));border-bottom:1px solid var(--border);}
  .cq-dbadge{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;width:48px;height:52px;border-radius:13px;background:var(--panel-alt);border:1px solid var(--border-strong);} .cq-dbadge b{font:700 20px var(--num);line-height:1;} .cq-dbadge span{margin-top:3px;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);}
  .cq-dinfo{flex:1;min-width:0;} .cq-dinfo b{display:block;font:700 14.5px var(--display);} .cq-dinfo em{display:block;margin-top:3px;font-style:normal;font-size:11.5px;color:var(--muted);}
  .cq-daytot{text-align:right;flex:0 0 auto;} .cq-daytot span{display:block;font-size:9.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);} .cq-daytot b{display:block;margin-top:3px;font:700 15px var(--num);color:var(--brand);white-space:nowrap;}
  .cq-day.today{border-color:var(--brand);box-shadow:0 0 0 2px rgba(226,180,58,.22);} .cq-day.today .cq-dbadge{background:linear-gradient(135deg,#F3D26B,#C9971C);border-color:transparent;color:#1A1405;} .cq-day.today .cq-dbadge span{color:#4A3705;}
  .cq-day.past .cq-dayhead{background:var(--track-bg);} .cq-day.past .cq-daytot b{color:var(--text-2);} .cq-day.past{opacity:.88;}
  button.cq-row{width:100%;border:0;border-top:1px solid var(--border);background:transparent;color:var(--text);font-family:inherit;text-align:left;cursor:pointer;transition:background .15s ease;} button.cq-row:hover{background:var(--track-bg);} button.cq-row:active{background:var(--track-bg);} button.cq-row:focus-visible{outline:2px solid var(--brand);outline-offset:-2px;}
  .cq-chev{width:16px;height:16px;flex:0 0 auto;color:var(--muted);margin-left:-4px;}
  .md-pill{display:inline-block;margin-top:10px;padding:3px 11px;border-radius:999px;font-size:11px;font-weight:700;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.35);}
  .md-kvs{margin-top:12px;border:1px solid var(--border);border-radius:16px;overflow:hidden;background:var(--panel);}
  .md-kv{display:flex;justify-content:space-between;gap:14px;padding:12px 14px;border-top:1px solid var(--border);font-size:13px;} .md-kv:first-child{border-top:0;} .md-kv span{color:var(--muted);flex:0 0 auto;} .md-kv b{text-align:right;font-weight:600;min-width:0;overflow-wrap:anywhere;font-family:var(--num);}
  /* finder v3 */
  button.cq-row{display:grid;grid-template-columns:118px minmax(0,1fr) 16px;align-items:center;gap:10px;}
  button.cq-row .cq-amt{text-align:left;font-size:14px;}
  button.cq-row .cq-chev{margin:0;}
  .cq-dayhead{background:linear-gradient(135deg,rgba(226,180,58,.62),rgba(226,180,58,.26));border-bottom:1px solid rgba(226,180,58,.6);box-shadow:inset 4px 0 0 var(--brand);padding-left:18px;}
  .cq-daytot b{font-size:16.5px;}
  .cq-day.past .cq-dayhead{background:linear-gradient(135deg,rgba(131,145,184,.30),rgba(131,145,184,.10));border-bottom-color:var(--border-strong);box-shadow:inset 4px 0 0 var(--muted);}
  .cq-day.past .cq-daytot b{color:var(--text);}
  .md-back{display:inline-flex;align-items:center;gap:4px;min-height:34px;margin:-2px 0 10px -4px;padding:0 12px 0 8px;border:0;border-radius:999px;background:var(--track-bg);color:var(--text);font:700 13px inherit;font-family:inherit;cursor:pointer;} .md-back svg{width:15px;height:15px;}
  .md-r .cq-chev{margin-left:6px;} .md-r.md-btn{display:flex;align-items:center;}  .md-r.md-btn>div{flex:1;min-width:0;}
  /* finder section headers */
  .cq-sech.up{border:0;color:#fff;background:radial-gradient(120% 140% at 100% 0%,rgba(255,255,255,.22) 0,transparent 55%),linear-gradient(135deg,#0B6E52 0%,#12936B 52%,#27B987 100%);box-shadow:0 12px 26px -14px rgba(18,147,107,.75);}
  .cq-sech.up em{color:rgba(255,255,255,.82);} .cq-sech.up .cq-dot{background:#fff;box-shadow:0 0 0 4px rgba(255,255,255,.28);}
  .cq-sech.past{border:0;color:#fff;background:radial-gradient(120% 140% at 100% 0%,rgba(255,255,255,.16) 0,transparent 55%),linear-gradient(135deg,#2F3A63 0%,#47557F 55%,#5E6D9A 100%);box-shadow:0 12px 26px -16px rgba(47,58,99,.8);}
  .cq-sech.past em,.cq-sech.past svg{color:rgba(255,255,255,.78);} .cq-sech.past .cq-dot{background:#C9D2F0;}
  /* register section in cheque popup */
  .md-terms{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:2px 0 8px;padding:9px 12px;border-radius:12px;background:rgba(226,180,58,.14);border:1px solid rgba(226,180,58,.4);font-size:12.5px;} .md-terms span{color:var(--text-2);font-weight:600;} .md-terms b{font:700 13px var(--num);color:var(--brand);}
  .md-inv{padding:11px 0;border-top:1px solid var(--border);} .md-inv:first-of-type{border-top:0;}
  .md-inv-t{display:flex;justify-content:space-between;align-items:baseline;gap:12px;} .md-inv-t b{font:700 13.5px var(--num);min-width:0;overflow-wrap:anywhere;} .md-inv-t strong{font:700 14px var(--num);white-space:nowrap;}
  .md-inv-s{margin-top:3px;font-size:11.5px;color:var(--muted);} .md-inv-d{margin-top:3px;font-size:11.5px;color:var(--text-2);}
  .md-inv-d .late{color:var(--err-text,#F2707A);font-weight:700;} .md-inv-d .ok{color:var(--ok-text,#34D399);font-weight:700;}
  .md-kvs-s{margin-top:8px;} .md-kvs-s .md-kv{padding:10px 14px;font-size:12.5px;}
  /* Realized (tick passed cheques) */
  #chequeView .sv-stat:not(.main),#chequeView .cq-card,.rz-card,.rz-row{box-shadow:0 8px 18px -14px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.06);}
  .rz-card.due{box-shadow:none;}
  .cq-hero{grid-column:1/-1;display:grid;grid-template-columns:auto 1fr;gap:6px 16px;align-items:center;padding:16px;border-radius:22px;background:radial-gradient(120% 140% at 0% 0%,rgba(226,180,58,.11),transparent 60%),linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.015)),var(--panel);border:1px solid rgba(226,180,58,.26);box-shadow:0 8px 18px -14px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.1);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);container-type:inline-size;}
  .cq-hr{position:relative;width:92px;height:92px;} .cq-hr svg{width:100%;height:100%;overflow:visible;}
  .cq-hrt{fill:none;stroke:rgba(255,255,255,.1);stroke-width:8;} .cq-hrp{fill:none;stroke:url(#cqHg);stroke-width:8;stroke-linecap:round;filter:drop-shadow(0 0 3px rgba(226,180,58,.35));animation:rzring .9s cubic-bezier(.3,.9,.3,1) both;}
  .cq-hr b{position:absolute;inset:0;display:grid;place-items:center;padding-bottom:10px;font:700 21px var(--num,inherit);} .cq-hr small{position:absolute;left:0;right:0;bottom:25px;text-align:center;font-size:9.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);}
  .cq-hm{min-width:0;display:flex;flex-direction:column;gap:3px;} .cq-hm span{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);}
  .cq-hm strong{font:700 clamp(19px,7.6cqi,30px) var(--num,inherit);color:var(--brand);white-space:nowrap;} .cq-hm strong i{font-style:normal;} .cq-hm em{font-style:normal;font-size:12px;color:var(--muted);}
  .cq-hf{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px;}
  .cq-hf>div{position:relative;padding:9px 12px 9px 16px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid var(--border);display:flex;flex-direction:column;min-width:0;}
  .cq-hf u{position:absolute;left:0;top:10px;bottom:10px;width:4px;border-radius:0 4px 4px 0;background:#4FC48A;} .cq-hf .u u{background:var(--brand);}
  .cq-hf span{font-size:10.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--muted);} .cq-hf b{font:700 clamp(12.5px,5.2cqi,17px) var(--num,inherit);white-space:nowrap;}
  .cq-hf .p b{color:#4FC48A;} .cq-hf .u b{color:var(--brand);}
  @media (min-width:900px){.cq-hero{grid-template-columns:auto 1fr auto;padding:18px 22px;} .cq-hf{grid-column:auto;margin-top:0;grid-template-columns:repeat(2,minmax(150px,1fr));} .cq-hr{width:104px;height:104px;} .cq-hr b{font-size:24px;}}
  .rz-tk{color:var(--brand);font-weight:700;}
  .rz-pager{margin:18px 0 6px;display:flex;flex-direction:column;align-items:center;gap:10px;}
  .rz-pgs{display:flex;align-items:center;gap:6px;padding:6px;border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.02)),var(--panel);border:1px solid var(--border-strong);box-shadow:0 8px 18px -14px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.08);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);max-width:100%;}
  .rz-pg{min-width:38px;height:38px;padding:0 8px;border-radius:999px;border:1px solid transparent;background:transparent;color:var(--text);font:700 14px var(--num,inherit);cursor:pointer;display:grid;place-items:center;transition:background .2s ease,transform .15s ease,color .2s ease;-webkit-tap-highlight-color:transparent;}
  .rz-pg:active{transform:scale(.92);} .rz-pg svg{width:18px;height:18px;}
  .rz-pg.on{background:linear-gradient(135deg,#F3CE63,#D7A52B);color:#2A1A02;box-shadow:0 6px 14px -6px rgba(226,180,58,.7);}
  .rz-pg.nav{color:var(--muted);} .rz-pg:disabled{opacity:.3;cursor:default;} .rz-pg:focus-visible{outline:2px solid var(--brand);outline-offset:2px;}
  .rz-gap{color:var(--muted);padding:0 2px;font-weight:700;}
  .rz-pager p{margin:0;font-size:12px;color:var(--muted);} .rz-pager p b{color:var(--text);font-weight:700;}
  .rz-filters{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;}
  .rz-search{grid-column:1/-1;position:relative;display:block;} .rz-search svg{position:absolute;left:14px;top:50%;width:18px;height:18px;transform:translateY(-50%);color:var(--muted);pointer-events:none;}
  .rz-search input{width:100%;height:48px;padding:0 14px 0 42px;border-radius:14px;border:1px solid var(--border-strong);background:var(--panel-alt);color:var(--text);font:500 14.5px inherit;font-family:inherit;-webkit-appearance:none;appearance:none;}
  .rz-fld{position:relative;display:block;height:52px;border-radius:14px;border:1px solid var(--border-strong);background:var(--panel-alt);overflow:hidden;}
  .rz-fld span{position:absolute;left:14px;top:8px;font-size:10px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);pointer-events:none;}
  .rz-fld select{position:absolute;inset:0;width:100%;height:100%;padding:18px 34px 0 14px;border:0;background:transparent;color:var(--text);font:600 14.5px inherit;font-family:inherit;-webkit-appearance:none;appearance:none;text-overflow:ellipsis;cursor:pointer;background-image:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="%238391B8"><path d="M5.5 7.5l4.5 5 4.5-5z"/></svg>');background-repeat:no-repeat;background-position:right 10px center;background-size:18px;}
  .rz-search input:focus,.rz-fld:focus-within{outline:none;border-color:var(--brand);box-shadow:0 0 0 3px rgba(226,180,58,.18);} .rz-fld select:focus{outline:none;}
  @media (min-width:900px){.rz-filters{grid-template-columns:1fr 200px 200px;} .rz-search{grid-column:auto;}}
  .rz-sum{margin-bottom:12px;}
  .rz-hero{display:flex;align-items:center;gap:16px;padding:16px;margin-bottom:10px;border-radius:22px;background:radial-gradient(120% 140% at 0% 0%,rgba(79,196,138,.1),transparent 60%),linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.015)),var(--panel);border:1px solid var(--border-strong);box-shadow:0 8px 18px -14px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.1);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);}
  .rz-ring{position:relative;flex:none;width:84px;height:84px;} .rz-ring svg{width:100%;height:100%;overflow:visible;}
  .rz-trk{fill:none;stroke:rgba(255,255,255,.1);stroke-width:8;} .rz-prg{fill:none;stroke:url(#rzRg);stroke-width:8;stroke-linecap:round;filter:drop-shadow(0 0 3px rgba(79,196,138,.35));animation:rzring .9s cubic-bezier(.3,.9,.3,1) both;}
  @keyframes rzring{from{stroke-dasharray:0 300;}}
  .rz-ring b{position:absolute;inset:0;display:grid;place-items:center;font:700 19px var(--num,inherit);}
  .rz-hl{min-width:0;display:flex;flex-direction:column;gap:3px;} .rz-hl span{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);}
  .rz-hl strong{font:700 clamp(20px,6.4vw,28px) var(--num,inherit);color:#4FC48A;white-space:nowrap;} .rz-hl em{font-style:normal;font-size:12px;color:var(--muted);} .rz-hl u{text-decoration:none;color:#F0785A;font-weight:700;}
  .rz-cards{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;}
  .rz-card p{margin:6px 0 0;font-size:11.5px;line-height:1.4;color:var(--muted);}
  .rz-card b{font-size:clamp(14px,8.5cqi,20px) !important;}
  .rz-row.done .rz-main b{text-decoration:line-through;text-decoration-thickness:2px;text-decoration-color:#4FC48A;color:var(--muted);}
  .rz-row.done .rz-amt{color:var(--muted);}
  .rz-card{position:relative;padding:10px 10px 11px;border-radius:18px;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.015)),var(--panel);border:1px solid var(--border);display:flex;flex-direction:column;gap:2px;min-width:0;container-type:inline-size;overflow:hidden;}
  .rz-ic{display:block;width:34px;height:34px;margin-bottom:3px;filter:drop-shadow(0 4px 5px rgba(0,0,0,.35));} .rz-ic svg{width:100%;height:100%;display:block;overflow:visible;}
  .rz-card span{font-size:10.5px;font-weight:700;color:var(--muted);letter-spacing:.05em;text-transform:uppercase;}
  .rz-card b{font:700 clamp(12px,9cqi,18px) var(--num,inherit);white-space:nowrap;}
  .rz-card em{font-style:normal;font-size:11px;color:var(--muted);}
  .rz-card.pend b{color:var(--brand);} .rz-card.due{border-color:rgba(240,120,90,.45);box-shadow:inset 0 0 22px -12px rgba(240,120,90,.6);} .rz-card.due b{color:#F0785A;} .rz-card.ok b{color:#4FC48A;}
  .rz-bank{display:inline-block;font-style:normal;font-size:10px;font-weight:700;letter-spacing:.03em;padding:1px 7px;border-radius:999px;margin-left:4px;vertical-align:1px;color:#fff;background:#6B7280;}
  .rz-bank.com{background:linear-gradient(135deg,#2D6BE0,#1B3FA0);} .rz-bank.ama{background:linear-gradient(135deg,#2FA971,#16694A);} .rz-bank.ndb{background:linear-gradient(135deg,#D8384A,#9B1425);}
  .rz-empty{display:flex;flex-direction:column;align-items:center;gap:4px;padding:34px 12px;text-align:center;color:var(--muted);font-size:13px;} .rz-empty i{width:64px;height:64px;margin-bottom:6px;} .rz-empty i svg{width:100%;height:100%;} .rz-empty b{font:700 16px var(--display);color:var(--text);}
  .rz-in:checked + .rz-box{animation:rzpop .38s cubic-bezier(.3,.9,.3,1.4);} @keyframes rzpop{0%{transform:scale(.7);}60%{transform:scale(1.18);}100%{transform:scale(1);}}
  @media (min-width:900px){.rz-sum{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:12px;align-items:stretch;} .rz-hero{margin-bottom:0;}}
  .rz-mh{margin:16px 2px 8px;font:700 12px var(--display);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);}
  .rz-row{display:flex;align-items:center;gap:12px;padding:11px 12px;margin-bottom:8px;border-radius:16px;background:var(--panel);border:1px solid var(--border);cursor:pointer;transition:background .2s ease,border-color .2s ease,opacity .2s ease;-webkit-tap-highlight-color:transparent;}
  .rz-row.over{border-left:3px solid #F0785A;} .rz-row.done{background:linear-gradient(90deg,rgba(79,196,138,.14),transparent 70%),var(--panel);border-color:rgba(79,196,138,.4);}
  .rz-row.busy{opacity:.55;pointer-events:none;} .rz-in{position:absolute;opacity:0;pointer-events:none;}
  .rz-box{flex:none;width:28px;height:28px;border-radius:9px;border:2px solid var(--border-strong);display:grid;place-items:center;color:transparent;transition:all .22s cubic-bezier(.3,.9,.3,1.3);}
  .rz-box svg{width:17px;height:17px;transform:scale(.4);transition:transform .25s cubic-bezier(.3,.9,.3,1.5);}
  .rz-in:checked + .rz-box{background:linear-gradient(135deg,#5FD8A0,#2FA971);border-color:transparent;color:#06281A;box-shadow:0 4px 12px -4px rgba(47,169,113,.7);} .rz-in:checked + .rz-box svg{transform:scale(1);}
  .rz-in:focus-visible + .rz-box{outline:2px solid var(--brand);outline-offset:2px;}
  .rz-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px;} .rz-main b{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} .rz-main em{font-style:normal;font-size:12px;color:var(--muted);} .rz-main small{font-size:11.5px;color:var(--muted);} .rz-late{color:#F0785A;font-weight:700;}
  .rz-amt{flex:none;font:700 14px var(--num,inherit);white-space:nowrap;}
  /* page transitions + cheque intro */
  .pg-r{animation:pgr .42s cubic-bezier(.2,.8,.2,1);} .pg-l{animation:pgl .42s cubic-bezier(.2,.8,.2,1);}
  @keyframes pgr{from{opacity:0;transform:translateX(28px);}} @keyframes pgl{from{opacity:0;transform:translateX(-28px);}}
  @keyframes cqrise{from{opacity:0;transform:translateY(18px);}} @keyframes cqpop{from{opacity:0;transform:translateY(22px) scale(.94);}}
  @keyframes cqgrow{from{transform:scaleY(0);}} @keyframes cqfade{from{opacity:0;transform:translateY(5px);}}
  #cqBody.anim>*{animation:cqrise .6s cubic-bezier(.2,.8,.2,1) backwards;animation-delay:calc(var(--i,0) * 75ms);}
  #cqBody.anim .bk{animation:cqpop .7s cubic-bezier(.2,.9,.25,1.1) backwards;} #cqBody.anim .bk:nth-child(1){animation-delay:.14s;} #cqBody.anim .bk:nth-child(2){animation-delay:.26s;} #cqBody.anim .bk:nth-child(3){animation-delay:.38s;}
  #cqBody.anim .cq-bar i,.cq-bars.regrow .cq-bar i{transform-origin:bottom;animation:cqgrow .75s cubic-bezier(.2,.8,.2,1) backwards;animation-delay:calc(var(--k,0) * 40ms + .3s);}
  .cq-bars.regrow .cq-bar i{animation-delay:calc(var(--k,0) * 40ms);}
  .cq-detail>*{animation:cqfade .3s ease backwards;}
  @media (prefers-reduced-motion:reduce){.pg-r,.pg-l,#cqBody.anim>*,#cqBody.anim .bk,#cqBody.anim .cq-bar i,.cq-bars.regrow .cq-bar i,.cq-detail>*,.nav-ind,.bottom-nav button .nav-ic{animation:none !important;transition:none !important;}}
  /* cheque */
  #chequeView{padding-top:0;}
  .cq-head{position:sticky;top:var(--hdr,64px);z-index:20;margin:0 -16px;padding:10px 16px 8px;background:var(--bg);border-bottom:1px solid var(--border);}
  .cq-seg{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:4px;background:var(--track-bg);border:1px solid var(--border);border-radius:14px;}
  .cq-seg button{min-height:40px;border:0;border-radius:10px;background:transparent;color:var(--muted);font:600 13.5px inherit;font-family:inherit;cursor:pointer;}
  .cq-seg button[aria-selected="true"]{background:var(--panel-alt);color:var(--text);box-shadow:0 2px 8px rgba(0,0,0,.22);}
  .cq-seg button:focus-visible,.cq-ref:focus-visible,.cq-fbtn:focus-visible{outline:2px solid var(--brand);outline-offset:2px;}
  .cq-meta{display:flex;justify-content:space-between;align-items:center;margin-top:7px;font-size:11.5px;color:var(--muted);}
  .cq-ref{display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:0 10px;border:0;border-radius:9px;background:transparent;color:var(--text-2);font:600 12px inherit;font-family:inherit;cursor:pointer;}
  .cq-ref svg{width:15px;height:15px;} .cq-ref.spin svg{animation:cqspin .9s linear infinite;}
  @keyframes cqspin{to{transform:rotate(360deg);}}
  #cqBody{padding-top:14px;}
  .cq-stats{grid-template-columns:repeat(3,1fr);margin-top:0;}
  .cq-stats .sv-stat.main .v{font-family:var(--display);}
  .cq-card{margin-top:14px;padding:16px;background:var(--panel);border:1px solid var(--border);border-radius:16px;}
  .cq-card h3{margin:0;font:700 15px var(--display);display:flex;align-items:baseline;gap:8px;}
  .cq-card h3 em,.cq-dayhead em,.cq-line em,.cq-bl em{font-style:normal;font-weight:500;font-size:12px;color:var(--muted);}
  .cq-note{margin:3px 0 8px;font-size:12px;color:var(--muted);line-height:1.45;} .cq-lead{margin:2px 2px 12px;font-size:13px;}
  .cq-card h3+.cq-line{margin-top:6px;}
  .cq-line{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 0;border-top:1px solid var(--border);font-size:13.5px;min-height:40px;}
  h3+.cq-line,.cq-note+.cq-line{border-top:0;}
  .cq-line>span{display:flex;flex-wrap:wrap;align-items:center;gap:2px 8px;min-width:0;} .cq-line>span.col{flex-direction:column;align-items:flex-start;flex-wrap:nowrap;} .cq-line b{white-space:nowrap;font-variant-numeric:tabular-nums;}
  .cq-line.sub{min-height:34px;padding:6px 0;} 
  .cq-tot{font-weight:700;color:var(--brand);}
  .cq-bl{position:relative;display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:48px;padding:9px 0 12px;border:0;border-top:1px solid var(--border);background:transparent;color:var(--text);font:inherit;text-align:left;}
  .cq-bl:first-of-type{border-top:0;} button.cq-bl{cursor:pointer;} button.cq-bl:hover .cq-bl-l b{color:var(--brand);}
  .cq-bl-l{display:flex;flex-direction:column;gap:2px;min-width:0;} .cq-bl-l b{font-size:13.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
  .cq-bl-v{font-weight:700;font-size:13.5px;white-space:nowrap;font-variant-numeric:tabular-nums;}
  .cq-bl i{position:absolute;left:0;bottom:4px;height:3px;border-radius:3px;background:var(--brand);opacity:.55;}
  .cq-in{width:100%;min-height:46px;padding:11px 13px;border-radius:12px;border:1px solid var(--border-strong);background:var(--panel-alt);color:var(--text);font:500 15px inherit;font-family:inherit;-webkit-appearance:none;appearance:none;}
  input.cq-in:focus,select.cq-in:focus{outline:none;border-color:var(--brand);box-shadow:0 0 0 3px rgba(226,180,58,.18);}
  select.cq-in{background-image:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="%238391B8"><path d="M5.5 7.5l4.5 5 4.5-5z"/></svg>');background-repeat:no-repeat;background-position:right 10px center;background-size:18px;padding-right:34px;}
  .cq-big{font-size:24px;font-weight:700;min-height:58px;font-family:var(--display);}
  .cq-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:2px 0 14px;} .cq-full{grid-column:1/-1;}
  .field-label i{font-style:normal;font-weight:500;opacity:.75;}
  .cq-search{display:flex;gap:8px;} .cq-search .cq-in{flex:1;min-width:0;}
  .cq-fbtn{position:relative;min-height:46px;padding:0 16px;border-radius:12px;border:1px solid var(--border-strong);background:var(--panel-alt);color:var(--text);font:600 14px inherit;font-family:inherit;cursor:pointer;display:inline-flex;align-items:center;gap:7px;}
  .cq-fbtn[aria-expanded="true"],.cq-fbtn.on{border-color:var(--brand);}
  .cq-fbtn span{display:inline-grid;place-items:center;min-width:18px;height:18px;border-radius:9px;background:var(--brand);color:#1A1405;font-size:11px;font-weight:800;}
  .cq-chips{display:flex;gap:8px;overflow-x:auto;margin:12px -16px 0;padding:2px 16px 4px;scrollbar-width:none;} .cq-chips::-webkit-scrollbar{display:none;}
  .cq-chips .chip{flex:0 0 auto;min-height:38px;white-space:nowrap;}
  .cq-panel{margin-top:12px;padding:14px 14px 4px;background:var(--panel);border:1px solid var(--border);border-radius:16px;} .cq-panel[hidden]{display:none;}
  .cq-clear{margin:-4px 0 12px;padding:6px 0;border:0;background:none;color:var(--brand);font:600 13px inherit;font-family:inherit;cursor:pointer;}
  .cq-sum{display:grid;grid-template-columns:1.25fr 1.25fr 1fr;gap:1px;margin:12px 0 2px;background:var(--border);border:1px solid var(--border);border-radius:14px;overflow:hidden;}
  .cq-sum div{background:var(--panel);padding:10px 11px;min-width:0;} .cq-sum span{display:block;font-size:10.5px;color:var(--muted);font-weight:700;letter-spacing:.02em;text-transform:uppercase;} .cq-sum b{display:block;margin-top:3px;font:700 13.5px var(--num);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} .cq-sum em{display:block;margin-top:1px;font-style:normal;font-size:10.5px;color:var(--muted);} .cq-sum .up b{color:var(--brand);}
  .cq-pills{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px;} .cq-pill{display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:0 10px 0 12px;border-radius:999px;border:1px solid rgba(226,180,58,.45);background:rgba(226,180,58,.12);color:var(--text);font:600 12px inherit;font-family:inherit;cursor:pointer;} .cq-pill svg{width:12px;height:12px;opacity:.7;} .cq-pill:focus-visible{outline:2px solid var(--brand);outline-offset:2px;}
  .cq-sech{display:flex;align-items:center;gap:10px;width:100%;margin:20px 0 0;padding:12px 14px;border-radius:14px;border:1px solid var(--border);background:var(--track-bg);color:var(--text);font-family:inherit;text-align:left;} .cq-sech b{display:block;font:700 14px var(--display);} .cq-sech div:nth-child(2){flex:1;min-width:0;} .cq-sech em{display:block;margin-top:2px;font-style:normal;font-size:11.5px;color:var(--muted);}
  .cq-sechv{text-align:right;font:700 13.5px var(--num);white-space:nowrap;} .cq-sechv em{font-family:var(--body,inherit);font-weight:500;}
  .cq-dot{width:9px;height:9px;border-radius:50%;background:var(--muted);flex:0 0 auto;} .cq-sech.up .cq-dot{background:#34D399;box-shadow:0 0 0 4px rgba(52,211,153,.18);} .cq-sech.past .cq-dot{background:var(--muted);}
  button.cq-sech{cursor:pointer;} button.cq-sech svg{width:18px;height:18px;flex:0 0 auto;color:var(--muted);transition:transform .25s ease;} button.cq-sech[aria-expanded="true"] svg{transform:rotate(180deg);} button.cq-sech:focus-visible{outline:2px solid var(--brand);outline-offset:2px;}
  .cq-day{margin-top:12px;background:var(--panel);border:1px solid var(--border);border-radius:16px;overflow:hidden;}
  .cq-day.past{opacity:.8;} .cq-day.today{border-color:var(--brand);}
  .cq-dayhead{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:11px 14px;background:var(--track-bg);}
  .cq-dayhead b{display:block;font-size:13.5px;} .cq-dayhead em{display:block;margin-top:2px;}
  .cq-daytot{text-align:right;font-weight:700;font-size:13.5px;font-variant-numeric:tabular-nums;} .cq-daytot em{display:block;font-weight:500;}
  .cq-row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:11px 14px;border-top:1px solid var(--border);}
  .cq-main{min-width:0;} .cq-sup{font-size:14px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
  .cq-sub{display:flex;gap:6px;align-items:center;font-size:12px;color:var(--muted);margin-top:4px;flex-wrap:wrap;}
  .cq-amt{font-weight:700;font-size:14px;white-space:nowrap;font-variant-numeric:tabular-nums;}
  .cq-tag{display:inline-block;padding:1px 8px;border-radius:999px;font-size:10.5px;font-weight:700;background:var(--track-bg);border:1px solid var(--border);color:var(--text);}
  .cq-ama{color:#2FA877;} .cq-com{color:#4C8FE0;} .cq-ndb{color:#E5576A;} .cq-cash{color:var(--warn-text);}
  .cq-more{margin:14px 0;text-align:center;font-size:12.5px;color:var(--muted);}
  .cq-empty{margin-top:14px;padding:30px 18px;text-align:center;border:1px dashed var(--border-strong);border-radius:16px;} .cq-empty b{display:block;font-size:14.5px;} .cq-empty span{display:block;margin-top:5px;font-size:12.5px;color:var(--muted);}
  #chequeView{--num:"Space Grotesk","Poppins",-apple-system,"Segoe UI",sans-serif;}
  #chequeView .cq-amt,#chequeView .cq-bl-v,#chequeView .cq-daytot,#chequeView .cq-sum b,#chequeView .sv-stat .v,#chequeView .cq-line b,#chequeView .cq-big,#chequeView .cq-dc b,#chequeView .cq-dc em,#chequeView .cq-ytot,#chequeView .cq-dv,#chequeView .bk-amt,#chequeView .bk-foot b{font-family:var(--num);font-variant-numeric:tabular-nums;font-feature-settings:"tnum" 1;letter-spacing:-.01em;}
  .cq-yhead{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;} .cq-yhead .cq-note{margin:3px 0 0;}
  .cq-ysw{position:relative;display:grid;grid-template-columns:1fr 1fr;padding:3px;border-radius:12px;background:var(--track-bg);border:1px solid var(--border);flex:0 0 auto;}
  .cq-ysw i{position:absolute;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);border-radius:9px;background:linear-gradient(135deg,#F3D26B,#C9971C);transition:transform .35s cubic-bezier(.3,.9,.3,1.1);}
  .cq-ysw button{position:relative;z-index:1;min-width:54px;min-height:34px;border:0;background:transparent;color:var(--muted);font:700 13px var(--num);cursor:pointer;transition:color .2s;}
  .cq-ysw button[aria-pressed="true"]{color:#1A1405;} .cq-ysw button:focus-visible{outline:2px solid var(--brand);outline-offset:2px;border-radius:9px;}
  .cq-ytotrow{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px;margin-top:14px;} .cq-ytotrow span{font-size:12px;color:var(--muted);font-weight:600;} .cq-ytotrow b{font:700 22px var(--num);} .cq-ytotrow em{font-style:normal;font-size:12px;color:var(--muted);}
  .cq-bars{display:grid;grid-template-columns:repeat(12,1fr);gap:4px;height:160px;margin-top:12px;padding:0;align-items:end;}
  .cq-bar{appearance:none;-webkit-appearance:none;position:relative;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:6px;padding:0;border:0;background:transparent;cursor:pointer;min-width:0;-webkit-tap-highlight-color:transparent;}
  .cq-bar i{display:block;width:100%;border-radius:7px 7px 3px 3px;background:linear-gradient(180deg,rgba(148,151,142,.75),rgba(148,151,142,.32));transition:filter .15s ease,transform .15s ease;}
  .cq-bar span{font-size:9.5px;font-weight:600;color:var(--muted);height:14px;}
  .cq-bar.zero i{opacity:.4;}
  .cq-bar:hover i{filter:brightness(1.15);}
  .cq-bar.now span{color:var(--text-2);text-decoration:underline;text-underline-offset:3px;}
  .cq-bar.sel i{background:linear-gradient(180deg,#F3D26B,#C9971C);box-shadow:0 6px 16px -6px rgba(226,180,58,.7);transform:scaleX(1.06);}
  .cq-bar.sel span{color:var(--brand);font-weight:800;}
  .cq-bar:focus-visible{outline:2px solid var(--brand);outline-offset:3px;border-radius:6px;}
  .cq-detail{margin-top:14px;padding:13px 15px;border-radius:14px;background:var(--track-bg);border:1px solid var(--border);}
  .cq-dm{font-size:12px;font-weight:600;color:var(--muted);} .cq-dv{margin-top:3px;font-size:26px;font-weight:700;line-height:1.1;color:var(--text);} .cq-dc2{margin-top:4px;font-size:12px;color:var(--muted);}
  .cq-split{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:10px;padding-top:10px;border-top:1px solid var(--border);} .cq-split span{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;} .cq-split b{font-family:var(--num);}
  .bk-grid{display:grid;grid-template-columns:1fr;gap:12px;margin-top:14px;} @media (min-width:720px){.bk-grid{grid-template-columns:repeat(3,1fr);}}
  .bk{position:relative;overflow:hidden;display:flex;flex-direction:column;gap:2px;width:100%;padding:16px;border:0;border-radius:18px;color:#fff;text-align:left;font-family:inherit;cursor:pointer;isolation:isolate;box-shadow:0 14px 28px -16px rgba(0,0,0,.55);transition:transform .15s ease,box-shadow .15s ease;}
  #chequeView .sv-stat.main{container-type:inline-size;} #chequeView .sv-stat.main .v{white-space:nowrap;font-size:clamp(20px,10.5cqi,32px);}
  #chequeView .sv-stat .v{white-space:nowrap;}
  .bk{container-type:inline-size;}
  .bk .bk-amt{white-space:nowrap;font-size:clamp(17px,9.4cqi,30px);}
  .bk .bk-foot b{font-size:clamp(11px,4.6cqi,14px);}
  .bk .bk-foot{font-size:clamp(9.5px,3.4cqi,11px);gap:8px;}
  .bk:active{transform:scale(.985);} .bk:focus-visible{outline:2px solid var(--brand);outline-offset:3px;}
  .bk-art{position:absolute;inset:0;z-index:-1;overflow:hidden;background:linear-gradient(120deg,rgba(255,255,255,.16) 0%,rgba(255,255,255,0) 38%),radial-gradient(120% 90% at 100% 0%,var(--bk-a) 0%,transparent 55%),radial-gradient(90% 80% at 0% 110%,var(--bk-b) 0%,transparent 60%);}
  .bk-art::before{content:"";position:absolute;right:-70px;top:-95px;width:250px;height:250px;border-radius:50%;border:1px solid rgba(255,255,255,.16);box-shadow:0 0 0 26px rgba(255,255,255,.035),0 0 0 54px rgba(255,255,255,.025);}
  .bk-art::after{content:"";position:absolute;left:-40px;bottom:-70px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.2),rgba(255,255,255,0) 65%);animation:bkfloat 9s ease-in-out infinite alternate;}
  @keyframes bkfloat{to{transform:translate(26px,-14px) scale(1.08);}}
  @media (prefers-reduced-motion:reduce){.bk-art::after{animation:none;}}
  .bk-com{background:linear-gradient(135deg,#08336F,#1456B8);--bk-a:rgba(255,199,44,.5);--bk-b:rgba(94,164,255,.38);}
  .bk-ama{background:linear-gradient(135deg,#064B33,#119062);--bk-a:rgba(232,199,102,.46);--bk-b:rgba(70,214,160,.34);}
  .bk-ndb{background:linear-gradient(135deg,#6E0C1C,#C62839);--bk-a:rgba(255,168,120,.46);--bk-b:rgba(255,92,110,.38);}
  .bk-top{display:flex;align-items:center;gap:10px;} .bk-mono{display:grid;place-items:center;min-width:34px;height:34px;padding:0 6px;border-radius:10px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.28);font:800 12px var(--display);letter-spacing:.02em;}
  .bk-mono.lg-com{background:url(data:image/webp;base64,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) center/contain no-repeat;}
  .bk-mono.lg-ama{background:url(data:image/webp;base64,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) center/contain no-repeat;}
  .bk-mono.lg-ndb{background:url(data:image/webp;base64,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) center/contain no-repeat;}
  .bk-mono.lg-com,.bk-mono.lg-ama,.bk-mono.lg-ndb{min-width:0;height:38px;padding:0;border:0;background-color:transparent;font-size:0;color:transparent;filter:drop-shadow(0 1px 3px rgba(0,0,0,.35));} .bk-mono.lg-com{width:50px;} .bk-mono.lg-ama,.bk-mono.lg-ndb{width:38px;}
  /* cheque-paper popup */
  .ck-wrap{position:relative;margin-top:8px;} .ck-wrap .md-x-lt{top:-12px;right:-6px;z-index:3;background:#1b2430;border-color:#fff;color:#fff;box-shadow:0 4px 12px rgba(0,0,0,.35);}
  .ck-com{--ck:#1456B8;--ck2:#e6efff;} .ck-ama{--ck:#119062;--ck2:#e3f6ee;} .ck-ndb{--ck:#C62839;--ck2:#fde8ea;}
  .ck{position:relative;overflow:hidden;padding:14px 14px 10px 18px;border-radius:12px;color:#1b2430;background:linear-gradient(135deg,#fffdf7 0%,var(--ck2) 100%);box-shadow:0 10px 26px rgba(0,0,0,.32),inset 0 0 0 1px rgba(255,255,255,.7);font-family:var(--display);}
  .ck::before{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-radial-gradient(circle at 85% 110%,transparent 0 7px,color-mix(in srgb,var(--ck) 9%,transparent) 7px 8px),repeating-linear-gradient(135deg,transparent 0 9px,color-mix(in srgb,var(--ck) 5%,transparent) 9px 10px);opacity:.9;}
  .ck::after{content:"";position:absolute;left:0;top:0;bottom:0;width:7px;background:linear-gradient(180deg,var(--ck),color-mix(in srgb,var(--ck) 55%,#fff));}
  .ck>*{position:relative;z-index:1;}
  .ck-h{display:flex;align-items:center;gap:8px;padding-right:26px;} .ck-h .bk-mono{flex:0 0 auto;filter:none;} .ck-h .bk-mono.lg-com{background-color:#1456B8;background-size:72%;border-radius:9px;width:46px;height:38px;} .ck-bn{font:800 13px var(--display);color:var(--ck);line-height:1.15;} .ck-bn small{display:block;font:600 9px var(--display);letter-spacing:.14em;text-transform:uppercase;color:#6b7280;margin-top:2px;}
  .ck-dt{display:flex;align-items:center;justify-content:flex-end;gap:6px;margin-top:8px;} .ck-dt>span{font:700 8px var(--display);letter-spacing:.14em;color:#6b7280;} .ck-d{display:inline-flex;gap:2px;} .ck-d i{width:15px;height:20px;display:grid;place-items:center;border:1px solid color-mix(in srgb,var(--ck) 60%,#fff);background:rgba(255,255,255,.7);font:700 11px var(--num);font-style:normal;color:#1b2430;} .ck-d i.g{margin-right:4px;}
  .ck-pay{display:flex;align-items:flex-end;gap:8px;margin-top:10px;} .ck-pay>span{font:700 9px var(--display);letter-spacing:.12em;color:#6b7280;padding-bottom:3px;} .ck-pay b{flex:1;min-width:0;font:italic 700 15px Georgia,'Times New Roman',serif;line-height:1.25;padding-bottom:2px;border-bottom:1.5px dotted #6b7280;overflow-wrap:anywhere;}
  .ck-ac{margin-left:auto;flex:0 0 auto;transform:rotate(-6deg);font:800 7px var(--display);letter-spacing:.1em;color:#475569;border-top:1.5px solid #475569;border-bottom:1.5px solid #475569;padding:2px 4px;opacity:.75;z-index:1;}
  .ck-rs{display:flex;gap:10px;align-items:flex-end;margin-top:10px;} .ck-w{flex:1;min-width:0;font:italic 600 12px Georgia,'Times New Roman',serif;line-height:22px;color:#334155;background:repeating-linear-gradient(180deg,transparent 0 21px,#9ca3af 21px 22px);min-height:44px;} .ck-w{position:relative;padding-left:34px;} .ck-w em{position:absolute;left:0;top:0;line-height:22px;font-style:normal;font:700 7px/22px var(--display);letter-spacing:.14em;color:#6b7280;}
  .ck-amt{flex:0 0 auto;max-width:48%;padding:7px 10px;border:1.5px solid var(--ck);border-radius:6px;background:rgba(255,255,255,.75);font:800 clamp(14px,4.6vw,18px) var(--num);white-space:nowrap;color:#111827;}
  .ck-ft{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;margin-top:12px;} .ck-st{display:inline-block;padding:3px 9px;border:2px solid;border-radius:6px;font:800 10px var(--display);letter-spacing:.12em;text-transform:uppercase;transform:rotate(-5deg);} .ck-st.up{color:#1d4ed8;} .ck-st.ps{color:#0f766e;} .ck-st.nd{color:#b45309;}
  .ck-sg{width:42%;text-align:center;font:600 8px var(--display);letter-spacing:.08em;color:#6b7280;border-top:1px solid #6b7280;padding-top:3px;}
  .ck-mi{margin-top:10px;padding-top:7px;border-top:1px dashed color-mix(in srgb,var(--ck) 40%,#fff);font:600 13px/1 'Courier New',ui-monospace,monospace;letter-spacing:.16em;color:#374151;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .ck-meta{display:flex;justify-content:space-between;gap:8px;margin:10px 2px 0;font-size:12px;color:var(--muted);} .ck-meta b{color:var(--text);font-weight:600;}
  .bk-name{font:700 14px var(--display);flex:1;} .bk-go{font-size:12px;font-weight:600;opacity:.8;}
  .bk-amt{margin-top:14px;font-size:clamp(24px,7.4vw,30px);font-weight:700;line-height:1.1;} .bk-sub{font-size:12px;opacity:.82;margin-top:3px;}
  .bk-foot{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px;padding-top:11px;border-top:1px solid rgba(255,255,255,.22);font-size:11px;opacity:.95;} .bk-foot span{display:flex;flex-direction:column;gap:2px;min-width:0;} .bk-foot b{font-size:14px;font-weight:600;white-space:nowrap;}
  .cq-alert{display:flex;flex-direction:column;gap:4px;margin-top:14px;padding:13px 15px;border-radius:14px;border:1px solid;font-size:13px;line-height:1.45;} .cq-alert b{font-size:14px;}
  .cq-alert.ok{background:rgba(52,211,153,.10);border-color:rgba(52,211,153,.4);color:var(--ok-text);}
  .cq-alert.warn{background:rgba(226,180,58,.12);border-color:rgba(226,180,58,.45);color:var(--warn-text);}
  .cq-alert.bad{background:rgba(242,112,122,.10);border-color:rgba(242,112,122,.45);color:var(--err-text);}
  .cq-load{display:flex;height:8px;margin:12px 0 6px;border-radius:5px;background:var(--track-bg);overflow:hidden;} .cq-load i{background:var(--muted);opacity:.7;} .cq-load u{background:var(--brand);text-decoration:none;}
  .cq-strip{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;}
  .cq-dc{display:flex;flex-direction:column;align-items:center;gap:2px;min-height:64px;padding:7px 2px;border:1px solid var(--border);border-radius:11px;background:var(--panel-alt);color:var(--text);font-family:inherit;cursor:pointer;min-width:0;}
  .cq-dc span{font-size:10px;color:var(--muted);} .cq-dc b{font-size:15px;} .cq-dc em{font-style:normal;font-size:9.5px;color:var(--muted);white-space:nowrap;}
  .cq-dc.sel{border-color:var(--brand);background:rgba(226,180,58,.14);} .cq-dc.sel b{color:var(--brand);}
  .cq-acc{padding:0;} .cq-acc summary{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;min-height:48px;font-weight:700;font-size:14px;cursor:pointer;list-style:none;} .cq-acc summary::-webkit-details-marker{display:none;}
  .cq-acc summary span{min-width:24px;padding:2px 8px;text-align:center;border-radius:999px;background:var(--track-bg);font-size:12px;}
  .cq-acc[open] summary{border-bottom:1px solid var(--border);} .cq-acc .cq-line{padding:9px 16px;} .cq-acc .cq-note{padding:0 16px 10px;}
  .cq-skel i{display:block;height:86px;margin-top:12px;border-radius:16px;background:var(--panel);animation:cqpulse 1.2s ease-in-out infinite;} @keyframes cqpulse{50%{opacity:.45;}}
  @media (min-width:900px){
    .cq-ov{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start;}
    .cq-ov > *{margin-top:0 !important;margin-bottom:0 !important;}
    .cq-ov > .cq-stats{grid-column:1/-1;grid-template-columns:repeat(3,1fr);} .cq-ov > .bk-grid{grid-column:1/-1;}
    .cq-ov > .cq-days{grid-column:1;grid-row:3/5;} .cq-ov > .cq-yr{grid-column:2;grid-row:3;} .cq-ov > .cq-sup{grid-column:2;grid-row:4;}
  }
  @media (min-width:720px){#chequeView{max-width:1080px;margin-left:auto;margin-right:auto;} .cq-form.wide{grid-template-columns:repeat(3,1fr);}}
  @media (prefers-reduced-motion:reduce){.cq-ref.spin svg,.cq-skel i{animation:none;}}
  .lg-seg{display:inline-flex;gap:4px;padding:4px;background:var(--track-bg);border:1px solid var(--border);border-radius:13px;}
  .lg-seg button{
    background:none;border:0;color:var(--muted);padding:8px 14px;border-radius:10px;font-family:inherit;
    font-size:13px;font-weight:600;cursor:pointer;transition:background .15s ease,color .15s ease;
  }
  .lg-seg button:hover{color:var(--text);}
  .lg-seg button[aria-selected="true"]{background:var(--panel-alt);color:var(--text);box-shadow:0 2px 8px rgba(0,0,0,.25);}
  .lg-seg button:focus-visible{outline:2px solid var(--brand);outline-offset:2px;}
  #lgRefresh.spinning svg{animation:spin .8s linear infinite;}
  .lg-note{font-size:12px;color:var(--amber);margin:0 2px 12px;}
  .lg-row{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;padding:12px 0;border-top:1px solid var(--border);}
  .lg-row:first-of-type{border-top:0;}
  .lg-ic{
    width:38px;height:38px;border-radius:12px;display:grid;place-items:center;flex-shrink:0;
    background:rgba(226,180,58,.14);color:var(--brand);font-weight:700;font-size:15px;
  }
  .lg-ic svg{width:19px;height:19px;}
  .lg-email{font-size:13.5px;font-weight:600;overflow-wrap:anywhere;line-height:1.3;}
  .lg-dev{font-size:12px;color:var(--muted);margin-top:2px;overflow-wrap:anywhere;line-height:1.35;}
  .lg-when{text-align:right;white-space:nowrap;}
  .lg-use{display:inline-block;margin-top:4px;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;color:var(--brand);background:rgba(226,180,58,.14);border:1px solid rgba(226,180,58,.32);}
  .lg-time{font-size:13px;font-weight:600;}
  .lg-date{font-size:11.5px;color:var(--muted);margin-top:2px;}
  .lg-tag{display:inline-block;font-size:10.5px;font-weight:700;padding:1px 8px;border-radius:999px;margin-left:6px;vertical-align:1px;white-space:nowrap;}
  .lg-tag.editor{background:rgba(52,211,153,.16);color:var(--green);}
  .lg-tag.viewer{background:rgba(226,180,58,.2);color:var(--brand);}
  .lg-tag.none{background:rgba(242,112,122,.16);color:var(--rose);}
  @media(max-width:560px){   /* phones: time goes under the email so long emails keep their full width */
    .lg-row{grid-template-columns:auto minmax(0,1fr);gap:2px 12px;align-items:start;}
    .lg-ic{grid-row:span 2;}
    .lg-when{grid-column:2;text-align:left;white-space:normal;display:flex;flex-wrap:wrap;align-items:baseline;gap:0 8px;margin-top:3px;}
    .lg-date{margin-top:0;}
  }

  /* ---------- Phone header: keep the full title visible ---------- */
  @media(max-width:480px){
    .header-actions > .theme-btn{display:none;}     /* the toggle moves into the account menu */
    .header-inner{padding-top:10px;padding-bottom:10px;gap:8px;padding-left:max(14px, env(safe-area-inset-left));padding-right:max(14px, env(safe-area-inset-right));}
    .header-actions{gap:6px;}
    .brand{gap:9px;}
    .brand-mark{width:34px;height:34px;}
    .brand-title{font-size:13px;letter-spacing:.035em;}
    .brand-eyebrow{font-size:9.5px;letter-spacing:.09em;}
  }
  @media(max-width:340px){
    .brand-title{font-size:12px;letter-spacing:.02em;}
    .brand-eyebrow{letter-spacing:.05em;}
  }

  /* ---------- Light theme ---------- */
  :root[data-theme="light"]{
    color-scheme:light;
    --bg:#F6F3EA;
    --bg-2:#ECE7D9;
    --panel:rgba(255,255,255,.9);
    --panel-solid:#FFFFFF;
    --panel-alt:#F1EEE4;
    --border:rgba(70,58,20,.13);
    --border-strong:rgba(70,58,20,.24);
    --text:#1B2220;
    --text-2:#444C48;
    --muted:#6A706A;
    --brand:#9A7000;
    --brand-2:#7D8783;
    --amber:#B45309;
    --rose:#C62F3B;
    --green:#12805C;
    --strong:#12100A;
    --shadow:0 1px 0 rgba(255,255,255,.8) inset, 0 10px 28px -14px rgba(70,58,20,.28);
    --tabs-bg:rgba(246,243,234,.9);
    --float-bg:#FFFFFF;
    --btn-hover:#E7E2D2;
    --pill-bg:rgba(70,58,20,.06);
    --track-bg:rgba(70,58,20,.07);
    --foot-bg:rgba(70,58,20,.04);
    --lock-card:rgba(255,255,255,.92);
    --skel-a:rgba(70,58,20,.05);
    --skel-b:rgba(70,58,20,.11);
    --hero-a:#7A5600;
    --hero-b:#B8860B;
    --warn-text:#8A5A00;
    --err-text:#B3202C;
    --ok-text:#0B6B47;
    --backdrop:rgba(30,26,12,.45);
  }
  /* The header stays dark in both themes (the gold logo is drawn for it, and iOS status bar text stays readable) */
  :root[data-theme="light"] header{
    --text:#F4F1E8;--text-2:#CFCABB;--muted:#94978E;--strong:#fff;--brand:#E2B43A;
    --panel-alt:#222C2A;--panel-solid:#19211F;--btn-hover:#2B3633;
    --border:rgba(200,190,158,.14);--border-strong:rgba(200,190,158,.26);
    --header-bg:rgba(13,18,17,.94);
    color:var(--text);
  }
  :root[data-theme="light"] .tab[aria-selected="true"]{box-shadow:0 2px 8px rgba(70,58,20,.14);}
  :root[data-theme="light"] .tooltip,
  :root[data-theme="light"] .toast,
  :root[data-theme="light"] .install-banner{box-shadow:0 14px 34px -12px rgba(50,40,10,.32);}
  :root[data-theme="light"] .modal{box-shadow:0 30px 70px -20px rgba(50,40,10,.4);}
  :root[data-theme="light"] .lock-card{box-shadow:0 24px 50px -20px rgba(50,40,10,.3);}
  :root[data-theme="light"] #googleSignInBtn{border:1px solid var(--border-strong);box-shadow:0 8px 20px -10px rgba(50,40,10,.35);}
  :root[data-theme="light"] #googleSignInBtn:hover{box-shadow:0 10px 24px -10px rgba(50,40,10,.45);}
  :root[data-theme="light"] .bar{background:linear-gradient(180deg,#A3ACA8,#7D8783);opacity:.6;}
  :root[data-theme="light"] .bar-col.sel .bar{
    background:linear-gradient(180deg,#F6D46E,#C9971C);opacity:1;
    box-shadow:0 0 18px -3px rgba(201,151,28,.75);
  }
  :root[data-theme="light"] .combo-opt mark{background:rgba(226,180,58,.4);}

  @media (min-width:1000px){
    .pu-two{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:start;}
    .pu-two .sec-head{margin-top:44px;}
    #dashView .chart{height:170px;}
  }

  /* ---------- Purchase page polish ---------- */
  .tg{display:inline-flex;align-items:center;gap:7px;padding:4px 11px 4px 4px;border-radius:999px;font-size:12px;font-weight:600;color:var(--text-2);white-space:nowrap;border:1px solid color-mix(in srgb,var(--tc) 40%,transparent);background:linear-gradient(180deg,color-mix(in srgb,var(--tc) 20%,transparent),color-mix(in srgb,var(--tc) 8%,transparent));box-shadow:inset 0 1px 0 rgba(255,255,255,.08);}
  .tg i{width:20px;height:20px;border-radius:50%;display:grid;place-items:center;flex:0 0 auto;background:color-mix(in srgb,var(--tc) 30%,transparent);color:var(--tc);} .tg i svg{width:11px;height:11px;} .tg b{color:var(--text);font-weight:700;font-family:var(--num,inherit);}
  .tg-avg{display:none;} .kpi-tags{display:flex;flex-wrap:wrap;gap:6px;min-width:0;}
  .hero{border:1px solid rgba(226,180,58,.26);border-radius:22px;box-shadow:0 8px 18px -14px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.1);}
  .hero-label{text-transform:uppercase;letter-spacing:.07em;font-size:11px;color:var(--muted);} .hero-ic{width:26px;height:26px;border-radius:8px;display:grid;place-items:center;background:rgba(226,180,58,.16);color:var(--brand);} .hero-ic svg{width:15px;height:15px;}
  .hero-spark-w{display:none;margin-top:auto;padding-top:18px;} .hero-spark-w>span{display:block;font-size:10.5px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin-bottom:8px;}
  .hero-spark{position:relative;} .hero-spark svg{display:block;width:100%;height:84px;overflow:visible;} .hs-l{fill:none;stroke:#F2C94C;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke;filter:drop-shadow(0 2px 5px rgba(226,180,58,.45));} .hs-g{fill:none;stroke:rgba(255,255,255,.08);stroke-width:1;stroke-dasharray:3 4;vector-effect:non-scaling-stroke;}
  .hs-d{position:absolute;width:11px;height:11px;margin:-5.5px 0 0 -5.5px;border-radius:50%;background:#F6D46E;border:2px solid #1b2220;box-shadow:0 0 0 3px rgba(226,180,58,.3),0 0 14px rgba(226,180,58,.8);} .hs-m{display:flex;justify-content:space-between;margin-top:6px;padding:0 2px;} .hs-m span{font-size:9.5px;font-weight:600;color:var(--muted);width:1em;text-align:center;} .hs-m span.on{color:var(--brand);}
  .kpi{border-radius:22px;padding:18px 18px 16px 22px;background:radial-gradient(120% 140% at 0% 0%,color-mix(in srgb,var(--accent) 13%,transparent),transparent 62%),linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.015)),var(--panel);box-shadow:0 8px 18px -14px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.08);}
  .kpi::after{display:none;} .kpi::before{content:"";position:absolute;left:0;top:16px;bottom:16px;width:4px;border-radius:0 4px 4px 0;background:var(--accent);}
  .kpi-label{text-transform:uppercase;letter-spacing:.07em;font-size:11px;color:var(--muted);font-weight:700;}
  .kpi-icon{width:34px;height:34px;border-radius:11px;background:linear-gradient(180deg,color-mix(in srgb,var(--accent) 26%,transparent),color-mix(in srgb,var(--accent) 10%,transparent));border:1px solid color-mix(in srgb,var(--accent) 34%,transparent);} .kpi-icon svg{width:17px;height:17px;}
  .kpi-value{color:var(--accent);margin-top:2px;} .kpi-sub{margin-top:12px;}
  .kpi-go{width:26px;height:26px;padding:6px;border-radius:50%;background:color-mix(in srgb,var(--accent) 16%,transparent);color:var(--accent);}
  .chart-detail-sub{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;} .chart-detail-sub .tg{padding:3px 10px;font-size:11.5px;}
  .sec-title{display:flex;align-items:center;gap:9px;} .sec-title::before{content:"";width:4px;height:16px;border-radius:3px;background:linear-gradient(180deg,#F6D46E,#C9971C);}
  .bar-v{display:none;}
  @media(max-width:679px){
    .kpi-tags .tg{padding:0;border:0;background:none;box-shadow:none;gap:0;font-size:11.5px;color:var(--muted);font-weight:500;} .kpi-tags .tg i{display:none;} .kpi-tags .tg b{color:var(--text);margin-right:4px;}
  }
  @media(min-width:680px){
    .tg-avg{display:inline-flex;} .hero-spark-w{display:block;}
    .hero{padding:24px 24px 22px;} .hero-meta{gap:8px;}
    .kpi{padding:20px 20px 18px 24px;}
  }
  @media (min-width:1000px){
    #dashView .chart{height:270px;gap:10px;padding-top:30px;}
    #dashView .chart-labels{gap:10px;margin-top:10px;} #dashView .chart-labels span{font-size:12px;font-weight:500;}
    #dashView .bar{max-width:none;width:86%;border-radius:9px 9px 3px 3px;position:relative;background:linear-gradient(180deg,#8A9691,#4E5855);}
    #dashView .bar-col{border-radius:10px;transition:background .15s ease;} #dashView .bar-col:hover{background:rgba(255,255,255,.04);}
    #dashView .bar-col.sel .bar{background:linear-gradient(180deg,#F6D46E,#C9971C);box-shadow:0 0 22px -3px rgba(226,180,58,.65);}
    #dashView .bar-v{display:block;position:absolute;left:50%;top:-20px;transform:translateX(-50%);font:600 11px var(--num,inherit);color:var(--muted);white-space:nowrap;font-style:normal;}
    #dashView .bar-col.sel .bar-v{color:var(--brand);font-weight:700;} #dashView .bar-v.z{display:none;}
    #dashView .card[aria-label="Monthly trend"]{padding:22px 26px 20px;}
    .pu-two{align-items:stretch;} .pu-col{display:flex;flex-direction:column;} .pu-col>.card{flex:1;}
    .finder-card{display:flex;flex-direction:column;} .finder-card .finder-grid{flex:1;} .finder-card .fields{align-content:start;}
  }
  :root[data-theme="light"] .tg{color:var(--text-2);} :root[data-theme="light"] .hero-spark u{background:linear-gradient(180deg,rgba(201,151,28,.5),rgba(201,151,28,.18));} :root[data-theme="light"] #dashView .bar{background:linear-gradient(180deg,#A3ACA8,#7D8783);}

  /* Sheets & Bills KPI */
  #sbStats .sv-stats{gap:12px;}
  #sbStats .sv-stat{position:relative;overflow:hidden;container-type:inline-size;border-radius:20px;padding:14px 14px 14px 18px;background:radial-gradient(120% 140% at 0% 0%,color-mix(in srgb,var(--accent) 14%,transparent),transparent 62%),linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.015)),var(--panel);box-shadow:0 8px 18px -14px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.08);}
  #sbStats .sv-stat::before{content:"";position:absolute;left:0;top:14px;bottom:14px;width:4px;border-radius:0 4px 4px 0;background:var(--accent);}
  #sbStats .sv-stat.main{border-color:rgba(226,180,58,.3);}
  #sbStats .sv-stat .k{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:10.5px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);}
  #sbStats .sv-stat .k span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
  .sb-ic{width:26px;height:26px;border-radius:9px;display:grid;place-items:center;flex:0 0 auto;font-style:normal;background:linear-gradient(180deg,color-mix(in srgb,var(--accent) 28%,transparent),color-mix(in srgb,var(--accent) 10%,transparent));border:1px solid color-mix(in srgb,var(--accent) 34%,transparent);color:var(--accent);} .sb-ic svg{width:14px;height:14px;}
  #sbStats .sv-stat .v{color:var(--accent);margin-top:8px;font-size:clamp(15px,9cqi,22px);font-weight:700;}
  #sbStats .sv-stat.main .v{font-size:clamp(24px,8vw,34px);white-space:nowrap;font-size:clamp(22px,11cqi,36px);}
  #sbStats .sv-stat .s{margin-top:6px;}
  @media(max-width:679px){#sbStats .sv-stat:not(.main) .sb-ic,#sbStats .sv-stat:not(.main) .s{display:none;}}
  @media(min-width:680px){
    #sbStats .sv-stat{padding:18px 18px 16px 22px;} #sbStats .sv-stat.main{background:radial-gradient(130% 150% at 0% 0%,rgba(226,180,58,.2),transparent 62%),linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.015)),var(--panel);}
    #sbStats .sv-stat.main .s{display:inline-block;padding:3px 11px;border-radius:999px;font-size:11.5px;font-weight:600;color:var(--text-2);background:rgba(226,180,58,.14);border:1px solid rgba(226,180,58,.34);}
    #sbStats .sv-stat .v{font-size:clamp(18px,10cqi,26px);}
  }

  /* Sheets search card (mobile): search + compact sort button */
  @media(max-width:679px){
    #sheetsView .sb-controls{padding:12px;border-radius:18px;}
    #sheetsView .sb-ctl-grid{grid-template-columns:minmax(0,1fr) 48px;gap:8px;align-items:center;}
    #sheetsView .sb-ctl-grid .field-label{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;}
    #sheetsView .sb-ctl-grid .field{gap:0;}
    #sheetsView #sbSearch{height:48px;border-radius:14px;padding:0 12px 0 40px;font-size:14px;background-image:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%238A948F" stroke-width="2.3" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>');background-repeat:no-repeat;background-position:13px center;background-size:18px;}
    #sheetsView #sbSort{width:48px;height:48px;min-height:48px;padding:0;border-radius:14px;color:transparent;border-color:rgba(226,180,58,.4);background-color:rgba(226,180,58,.12);background-image:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23E2B43A" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M7 12h10M10 17h4"/></svg>');background-repeat:no-repeat;background-position:center;background-size:22px;box-shadow:inset 0 1px 0 rgba(255,255,255,.12);}
    #sheetsView #sbSort option{color:var(--text);background:var(--panel-solid,#1b2220);font-size:14px;}
  }
.md-today{display:inline-block;margin-right:8px;padding:2px 9px;border-radius:999px;font:800 10px var(--display);letter-spacing:.1em;text-transform:uppercase;vertical-align:2px;color:#1b1405;background:linear-gradient(180deg,#F6D46E,#C9971C);box-shadow:0 0 12px -2px rgba(226,180,58,.7);}
  /* ---------- Glass ---------- */
  :root{--glass:color-mix(in srgb,var(--panel-solid) 58%,transparent);--glass-in:rgba(255,255,255,.07);--glass-edge:rgba(255,255,255,.2);--glass-hi:rgba(255,255,255,.32);}
  :root[data-theme="light"]{--glass:color-mix(in srgb,var(--panel-solid) 72%,transparent);--glass-in:rgba(255,255,255,.55);--glass-edge:rgba(255,255,255,.75);--glass-hi:rgba(255,255,255,.95);}
  @supports ((backdrop-filter:blur(2px)) or (-webkit-backdrop-filter:blur(2px))){
    .cq-sheet,.modal,.bottom-nav,.install-banner,.menu{-webkit-backdrop-filter:blur(26px) saturate(1.7);backdrop-filter:blur(26px) saturate(1.7);}
    .cq-sheet{background:linear-gradient(160deg,rgba(255,255,255,.16) 0%,rgba(255,255,255,.03) 42%),var(--glass);border-color:var(--glass-edge);box-shadow:inset 0 1px 0 var(--glass-hi),0 -24px 60px -18px rgba(0,0,0,.65);}
    .modal{background:linear-gradient(160deg,rgba(255,255,255,.14) 0%,rgba(255,255,255,.02) 42%),var(--glass);border-color:var(--glass-edge);box-shadow:inset 0 1px 0 var(--glass-hi),0 40px 90px -20px rgba(0,0,0,.8);}
    .bottom-nav{background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.03)),color-mix(in srgb,var(--panel-solid) 52%,transparent);border-color:var(--glass-edge);box-shadow:inset 0 1px 0 var(--glass-hi),0 18px 40px -16px rgba(0,0,0,.6);}
    :root[data-theme="light"] .bottom-nav{background:linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,.4)),color-mix(in srgb,var(--panel-solid) 55%,transparent);}
    .menu{-webkit-backdrop-filter:blur(22px) saturate(1.5);backdrop-filter:blur(22px) saturate(1.5);background:linear-gradient(180deg,rgba(226,180,58,.12),transparent 110px),rgba(22,29,27,.94);border-color:rgba(255,255,255,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 24px 48px -14px rgba(0,0,0,.65);}
    .install-banner{background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.02)),var(--glass);border-color:var(--glass-edge);}
    .cq-sheet .md-kvs,.cq-sheet .md-stats div,.cq-sheet .md-back,.cq-sheet .md-x:not(.md-x-lt),.cq-sheet .md-find{background:var(--glass-in);border-color:var(--glass-edge);}
    .modal .modal-head,.modal .modal-foot{background:transparent;}
    .modal::backdrop{background:rgba(5,8,8,.5);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);}
  }
</style>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="ecwGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FBE38E"/><stop offset=".5" stop-color="#E2B43A"/><stop offset="1" stop-color="#B8860B"/></linearGradient>
    <linearGradient id="ecwSilver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D3D9D6"/><stop offset="1" stop-color="#7D8783"/></linearGradient>
    <symbol id="ecw-mark" viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="19" fill="none" stroke="url(#ecwGold)" stroke-width="3.4"/>
    <g transform="rotate(-27 32 32)">
      <path fill="url(#ecwGold)" d="M44 21H18C8 21 3 27 4 33c1 5 5 8 9 9-4-3-5-7-4-11 1-3 5-4.5 9-4.5h26z"/>
      <rect x="24" y="29.4" width="15" height="5.2" rx=".6" fill="url(#ecwSilver)"/>
      <path fill="url(#ecwGold)" d="M20 43h26c10 0 15-6 14-12-1-5-5-8-9-9 4 3 5 7 4 11-1 3-5 4.5-9 4.5H20z"/>
    </g>
    </symbol>
  </defs>
</svg>

<div id="lockScreen" role="dialog" aria-modal="true" aria-labelledby="lockTitle">
  <button class="btn theme-btn lock-theme" type="button" aria-label="Switch theme"><svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button>
  <div class="lock-card">
    <svg class="lock-mark" aria-hidden="true"><use href="#ecw-mark"/></svg>
    <div class="wordmark" id="lockTitle"><span class="wm-1">ELITE</span><span class="wm-2">COLOUR WORLD</span></div>
    <div class="lock-divider"><span>Purchase Ledger</span></div>
    <div class="lock-sub">Sign in with an authorized Google account to view the live purchase dashboard.</div>
    <button id="googleSignInBtn" type="button" disabled>
      <svg width="18" height="18" viewBox="0 0 48 48" style="flex-shrink:0;" aria-hidden="true">
        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.8 32.4 29.3 35.5 24 35.5c-6.4 0-11.7-5.2-11.7-11.7S17.6 12.1 24 12.1c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.6 6 29 4.1 24 4.1 13 4.1 4.1 13 4.1 24S13 43.9 24 43.9 43.9 35 43.9 24c0-1.2-.1-2.4-.3-3.5z"/>
        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.9 18.9 12.1 24 12.1c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.6 6 29 4.1 24 4.1c-7.7 0-14.4 4.4-17.7 10.6z"/>
        <path fill="#4CAF50" d="M24 43.9c5.2 0 9.7-1.7 12.9-4.6l-6-5c-1.9 1.3-4.3 2.1-6.9 2.1-5.2 0-9.7-3.1-11.3-7.6l-6.6 5.1C9.5 39.5 16.2 43.9 24 43.9z"/>
        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.4l6 5C41 34.9 43.9 30 43.9 24c0-1.2-.1-2.4-.3-3.5z"/>
      </svg>
      <span id="signInLabel">Loading sign-in&hellip;</span>
    </button>
    <div id="lockError" role="alert"></div>
    <button type="button" class="install-link" id="installLockBtn" hidden>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>
      Install Elite Ledger app
    </button>
    <div class="lock-foot">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
      Secured by Google Sign-In
    </div>
    <div class="lock-copy">&copy; <span data-year>2026</span> Hanoon. All rights reserved.</div>
  </div>
</div>

<header>
  <div class="header-inner">
    <div class="brand">
      <svg class="brand-mark" aria-hidden="true"><use href="#ecw-mark"/></svg>
      <div class="brand-text">
        <div class="brand-title">ELITE COLOUR WORLD</div>
        <div class="brand-eyebrow"><span class="live-dot" id="liveDot"></span><span id="liveLabel">Purchase Ledger &middot; Live</span></div>
      </div>
    </div>
    <div class="header-actions">
      <button id="addBillBtn" class="btn btn-primary add-btn" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        Add bill
      </button>
      <button class="btn theme-btn" type="button" aria-label="Switch theme"><svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button>
      <button id="refreshBtn" class="btn" type="button" aria-label="Refresh data">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/></svg>
        <span class="lbl">Refresh</span>
      </button>
      <div class="avatar" id="avatar" role="button" tabindex="0" aria-haspopup="true" aria-expanded="false" aria-label="Account">
        <span id="avatarLetter">?</span>
        <div class="menu" id="accountMenu">
          <div class="menu-profile">
            <span class="menu-ava" id="menuAvatarLetter" aria-hidden="true">?</span>
            <div class="menu-who">
              <div class="menu-label">Signed in as</div>
              <div class="menu-email" id="accountEmail">&mdash;</div>
            </div>
          </div>
          <div class="menu-sep"></div>
          <button class="menu-item menu-theme" type="button" role="switch" aria-checked="true" aria-label="Dark mode">
            <span class="mi-ic" aria-hidden="true">
              <svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
              <svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
            </span>
            <span class="mi-tx">Dark mode</span>
            <span class="mi-switch" aria-hidden="true"><span class="mi-knob"></span></span>
          </button>
          <button class="menu-item alert-row" id="alertsMenuBtn" type="button" role="switch" aria-checked="false" aria-describedby="alertsHint" hidden>
            <span class="mi-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10.3 20a2 2 0 0 0 3.4 0"/><path class="bell-slash" d="M4 4l16 16"/></svg></span>
            <span class="mi-tx"><span class="mi-t">Morning cheque alerts</span><span class="mi-sub" id="alertsHint">Get the cheque total on your phone each morning</span></span>
            <span class="mi-switch" aria-hidden="true"><span class="mi-knob"></span></span>
          </button>
          <button class="menu-item alert-test" id="alertsTestBtn" type="button" hidden>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/></svg>
            <span class="mi-tx">Send test to my devices</span>
          </button>
          <button class="menu-item install-btn" id="installMenuBtn" type="button" hidden>
            <span class="mi-ic gold" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg></span>
            <span class="mi-tx">Install app</span>
          </button>
          <button class="menu-item" id="adminMenuBtn" type="button" hidden>
            <span class="mi-ic gold" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7.5 3v5.5c0 4.6-3.1 8-7.5 9.5-4.4-1.5-7.5-4.9-7.5-9.5V6z"/><path d="M9 12l2.2 2.2L15.5 10"/></svg></span>
            <span class="mi-tx">Admin</span>
            <svg class="mi-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
          </button>
          <div class="menu-sep"></div>
          <button class="menu-item menu-danger" id="signOutBtn" type="button">
            <span class="mi-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3"/><path d="M16 8l4 4-4 4M20 12H9"/></svg></span>
            <span class="mi-tx">Sign out</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</header>

<main id="dashView">
  <div class="status-bar">
    <span id="updatedAt">Loading data&hellip;</span>
    <span id="statusMsg" role="status"></span>
  </div>

  <!-- Overview -->
  <section class="overview" aria-label="Overview">
    <div class="card hero">
      <div class="hero-label"><span class="hero-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2z"/><circle cx="16.5" cy="14.5" r="1.2"/></svg></span>Total Purchase</div>
      <div class="hero-value num"><span id="k-total" class="skel">Rs. 0.00M</span></div>
      <div class="hero-meta">
        <span class="tg" style="--tc:#E2B43A"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/></svg></i><b id="k-bills">&mdash;</b> bills</span>
        <span class="tg" style="--tc:#4FC48A"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.5a3 3 0 0 1 0 5.6M18 14.8c1.8.7 3 2.4 3 5.2"/></svg></i><b id="k-suppliers">&mdash;</b> active suppliers</span>
        <span class="tg tg-avg" style="--tc:#5EA4FF"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 18l5-6 4 3 7-9"/><path d="M15 6h5v5"/></svg></i>Avg <b id="k-avg">&mdash;</b> / bill</span>
      </div>
      <div class="hero-spark-w"><span>2026 &middot; month by month</span><div class="hero-spark" id="heroSpark" aria-hidden="true"></div></div>
    </div>
    <div class="kpi-grid">
      <div class="card kpi kpi-link" id="kpiMonth" role="button" tabindex="0" aria-label="This month: show this month's bills" style="--accent:var(--brand)">
        <div class="kpi-top"><span class="kpi-label">This Month</span>
          <span class="kpi-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></span></div>
        <div class="kpi-value num"><span id="k-month" class="skel">Rs. 0.0M</span></div>
        <div class="kpi-sub kpi-sub-row"><span class="kpi-tags"><span class="tg" style="--tc:#E2B43A"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/></svg></i><b id="k-monthbills">&mdash;</b> bills</span><span class="tg tg-avg" style="--tc:#5EA4FF"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 18l5-6 4 3 7-9"/><path d="M15 6h5v5"/></svg></i>Avg <b id="k-monthavg">&mdash;</b></span></span>
          <svg class="kpi-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></div>
      </div>
      <div class="card kpi kpi-link" id="kpiLast" role="button" tabindex="0" aria-label="Last month: show last month's bills" style="--accent:var(--brand-2)">
        <div class="kpi-top"><span class="kpi-label">Last Month</span>
          <span class="kpi-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5M12 7v5l3 2"/></svg></span></div>
        <div class="kpi-value num"><span id="k-last" class="skel">Rs. 0.0M</span></div>
        <div class="kpi-sub kpi-sub-row"><span class="kpi-tags"><span class="tg" style="--tc:#AEB6B2"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/></svg></i><b id="k-lastbills">&mdash;</b> bills</span><span class="tg tg-avg" style="--tc:#5EA4FF"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 18l5-6 4 3 7-9"/><path d="M15 6h5v5"/></svg></i>Avg <b id="k-lastavg">&mdash;</b></span></span>
          <svg class="kpi-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></div>
      </div>
    </div>
  </section>

  <!-- Monthly trend -->
  <div class="sec-head"><div><div class="sec-title">Monthly Trend</div><div class="sec-sub">2025 archive + 2026 monthly sheets &middot; tap a bar</div></div></div>
  <section class="card" aria-label="Monthly trend">
    <div class="chart-detail">
      <div><div class="chart-detail-name" id="detailName">&mdash;</div><div class="chart-detail-val num" id="detailVal">&mdash;</div></div>
      <div class="chart-detail-sub" id="detailSub"></div>
    </div>
    <div class="chart-wrap">
      <div class="chart" id="chart" role="list"></div>
      <div class="tooltip" id="tooltip"></div>
    </div>
    <div class="chart-labels" id="chartLabels" aria-hidden="true"></div>
  </section>

<div class="pu-two">
<div class="pu-col">
  <div class="sec-head"><div><div class="sec-title">Top 5 Suppliers</div><div class="sec-sub">By total purchase value</div></div></div>
  <section class="card" id="topSuppliersPanel" aria-label="Top suppliers">
    <div class="chips" id="topChips">
      <button class="chip" type="button" data-p="all">All time</button>
      <button class="chip active" type="button" data-p="thisMonth">This month</button>
      <button class="chip" type="button" data-p="lastMonth">Last month</button>
      <button class="chip" type="button" data-p="last3">Last 3 months</button>
      <button class="chip" type="button" data-p="last30">Last 30 days</button>
      <button class="chip" type="button" data-p="custom">Custom</button>
    </div>
    <div class="two-col top-custom" id="topCustom" hidden>
      <div class="field"><label class="field-label" for="topFrom">From</label><input type="date" id="topFrom"></div>
      <div class="field"><label class="field-label" for="topTo">To</label><input type="date" id="topTo"></div>
    </div>
    <div class="top-summary" id="topSummary"></div>
    <div id="topList"><div class="empty">Loading&hellip;</div></div>
  </section>

</div>
<div class="pu-col">
  <!-- Finder -->
  <div class="sec-head"><div><div class="sec-title">Quick Finder</div><div class="sec-sub">Totals by date range and supplier</div></div></div>
  <section class="card finder-card" aria-label="Quick finder">
    <div class="tabs" role="tablist">
      <button class="tab" role="tab" aria-selected="true" data-mode="range" type="button">Date range</button>
      <button class="tab" role="tab" aria-selected="false" data-mode="supplier" type="button">Supplier</button>
      <button class="tab" role="tab" aria-selected="false" data-mode="both" type="button">Supplier + dates</button>
    </div>
    <div class="finder-grid">
      <div class="fields">
        <div class="field" id="supplierField" hidden>
          <span class="field-label" id="supplierLabel">Supplier</span>
          <div class="combo" id="supplierCombo"></div>
        </div>
        <div id="dateFields" class="fields">
          <div class="two-col">
            <div class="field"><label class="field-label" for="dateFrom">From</label><input type="date" id="dateFrom"></div>
            <div class="field"><label class="field-label" for="dateTo">To</label><input type="date" id="dateTo"></div>
          </div>
          <div class="chips" id="presetChips">
            <button class="chip active" type="button" data-preset="thisMonth">This month</button>
            <button class="chip" type="button" data-preset="lastMonth">Last month</button>
            <button class="chip" type="button" data-preset="last30">Last 30 days</button>
            <button class="chip" type="button" data-preset="ytd">This year</button>
            <button class="chip" type="button" data-preset="all">All time</button>
          </div>
        </div>
      </div>
      <div class="result" aria-live="polite">
        <div class="result-label" id="resultLabel">Total purchase</div>
        <div class="result-value num" id="resultValue">&mdash;</div>
        <div class="result-sub" id="resultSub"></div>
      </div>
    </div>
  </section>

</div>
</div>

  <button id="openSupBtn" class="sup-cta" type="button">
    <span class="sup-cta-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg></span>
    <span class="sup-cta-tx"><b>Supplier Bills</b><small>See every bill by supplier and period</small></span>
    <svg class="sup-cta-ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
  </button>

  <button id="openSheetsBtn" class="sup-cta alt" type="button">
    <span class="sup-cta-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 10h18M9 10v10"/></svg></span>
    <span class="sup-cta-tx"><b>Sheets &amp; Bills</b><small>Browse every bill, sheet by sheet</small></span>
    <svg class="sup-cta-ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
  </button>
</main>

<main id="chequeView" hidden>
  <div class="cq-head">
    <div class="cq-seg" role="tablist" aria-label="Cheque sections" id="cqSeg">
      <button type="button" role="tab" data-t="overview" aria-selected="true">Overview</button>
      <button type="button" role="tab" data-t="finder" aria-selected="false">Finder</button>
      <button type="button" role="tab" data-t="calendar" aria-selected="false">Calendar</button>
      <button type="button" role="tab" data-t="realized" aria-selected="false">Realized</button>
    </div>
    <div class="cq-meta"><span id="cqUpdated">Cheque sheet</span>
      <button id="cqRefresh" class="cq-ref" type="button" aria-label="Refresh cheque data"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>Refresh</button></div>
  </div>
  <div id="cqBody"></div>
</main>

<div id="cqModal" class="cq-modal" role="dialog" aria-modal="true" aria-labelledby="cqMdTitle" hidden><div class="cq-sheet" id="cqModalBody"></div></div>

<nav id="bottomNav" class="bottom-nav" aria-label="Main menu" hidden></nav>

<main id="adminView" hidden>
  <div class="sv-top">
    <button id="admBack" class="btn" type="button">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>
      Dashboard
    </button>
  </div>
  <div class="sec-head"><div><div class="sec-title">Admin</div><div class="sec-sub">Alerts, who gets them, and the system log. Only you can see this page.</div></div></div>

  <section class="card adm-card" aria-label="Morning cheque alerts">
    <div class="adm-h">Morning cheque alerts</div>
    <div class="adm-p">Switch alerts on for this phone, and send a test to check that they arrive.</div>
    <div class="adm-slot" id="admAlertsSlot">
      <button class="menu-item alert-test" id="alertsTestAllBtn" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 5 18.5V20M11 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM19 8v6M22 11h-6"/></svg>
        <span class="mi-tx">Send test to everyone</span>
      </button>
    </div>
  </section>

  <section class="card adm-card" aria-label="Who gets alerts">
    <div class="adm-h">Who gets alerts</div>
    <div class="adm-p">These logins can switch alerts on. Each person opens the app, signs in with their own email and turns alerts on. Their devices show here.</div>
    <div id="admRecipients" class="adm-list" aria-live="polite"></div>
    <form id="admAddForm" class="adm-add" autocomplete="off" novalidate>
      <input id="admEmail" type="email" inputmode="email" placeholder="name@gmail.com" autocapitalize="off" spellcheck="false" enterkeyhint="done" aria-label="Email to add">
      <button id="admAddBtn" class="btn btn-primary" type="submit">Add</button>
    </form>
  </section>

  <section class="card adm-card" aria-label="System Log">
    <button id="admLogBtn" class="adm-link" type="button">
      <span class="adm-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M9 8.5h6M9 12.5h6M9 16.5h3.5"/></svg></span>
      <span class="adm-lt"><span class="adm-h">System Log</span><span class="adm-p">Who signed in, on which device, and for how long</span></span>
      <svg class="mi-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
    </button>
  </section>
</main>

<main id="logView" hidden>
  <div class="sv-top">
    <button id="lgBack" class="btn" type="button">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>
      Admin
    </button>
  </div>
  <div class="sec-head"><div><div class="sec-title">System Log</div><div class="sec-sub">Who signed in with Google, when, and on which device</div></div></div>
  <div id="lgStats"></div>
  <section class="card lg-controls" aria-label="Log view">
    <div class="lg-bar">
      <div class="lg-seg" role="tablist" aria-label="Log view" id="lgSeg">
        <button type="button" role="tab" data-t="recent" aria-selected="true">Sign-ins</button>
        <button type="button" role="tab" data-t="people" aria-selected="false">People</button>
      </div>
      <button id="lgRefresh" class="btn" type="button">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/></svg>
        Refresh
      </button>
    </div>
    <input type="search" id="lgSearch" class="sb-search" placeholder="Search email, device or browser" autocomplete="off" spellcheck="false" enterkeyhint="search" aria-label="Search the log">
  </section>
  <div id="lgList" aria-live="polite"></div>
</main>

<main id="sheetsView" hidden>
  <div class="sv-top">
    <button id="sbBack" class="btn" type="button">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>
      Dashboard
    </button>
  </div>
  <div class="sec-head"><div><div class="sec-title">Sheets &amp; Bills</div><div class="sec-sub">Pick a sheet to see every bill in it</div></div></div>
  <div class="sb-tabs-wrap"><div class="sb-tabs" id="sbTabs" role="tablist" aria-label="Sheets"></div></div>
  <div id="sbStats"></div>
  <section class="card sb-controls" aria-label="Sort and search">
    <div class="sb-ctl-grid">
      <div class="field"><label class="field-label" for="sbSearch">Search</label><input type="search" id="sbSearch" class="sb-search" placeholder="Supplier or invoice no." autocomplete="off" spellcheck="false" enterkeyhint="search"></div>
      <div class="field"><label class="field-label" for="sbSort">Sort by</label>
        <select id="sbSort" aria-label="Sort by">
          <option value="recent">Recently added</option>
          <option value="oldest">Oldest added</option>
          <option value="amtHigh">Amount: high to low</option>
          <option value="amtLow">Amount: low to high</option>
          <option value="dateNew">Bill date: newest</option>
          <option value="dateOld">Bill date: oldest</option>
          <option value="supplier">Supplier A–Z</option>
        </select>
      </div>
    </div>
    <div class="sb-hint" id="sbHint"></div>
  </section>
  <div id="sbList" aria-live="polite"></div>
</main>

<main id="supplierView" hidden>
  <div class="sv-top">
    <button id="svBack" class="btn" type="button">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>
      Dashboard
    </button>
  </div>
  <div class="sec-head"><div><div class="sec-title">Supplier Bills</div><div class="sec-sub">Choose a supplier and a period to see every bill</div></div></div>
  <section class="card finder-card" aria-label="Supplier bills filter">
    <div class="fields">
      <div class="field">
        <span class="field-label" id="svSupLabel">Supplier</span>
        <div class="combo" id="svCombo"></div>
      </div>
      <div class="field">
        <span class="field-label">Period</span>
        <div class="chips" id="svChips">
          <button class="chip active" type="button" data-p="thisMonth">This month</button>
          <button class="chip" type="button" data-p="lastMonth">Last month</button>
          <button class="chip" type="button" data-p="last3">Last 3 months</button>
          <button class="chip" type="button" data-p="ytd">This year</button>
          <button class="chip" type="button" data-p="all">All time</button>
          <button class="chip" type="button" data-p="custom">Custom</button>
        </div>
      </div>
      <div class="two-col" id="svCustom" hidden>
        <div class="field"><label class="field-label" for="svFrom">From</label><input type="date" id="svFrom"></div>
        <div class="field"><label class="field-label" for="svTo">To</label><input type="date" id="svTo"></div>
      </div>
    </div>
  </section>
  <div id="svOut" aria-live="polite"></div>
</main>


<button id="addBillFab" class="fab" type="button" aria-label="Add new bill">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
  Add bill
</button>

<dialog id="billDialog" class="modal" aria-labelledby="billTitle">
  <form id="billForm" novalidate autocomplete="off">
    <div class="modal-head">
      <div class="modal-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#1A1405" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/></svg></div>
      <div class="modal-titles">
        <h2 class="modal-title" id="billTitle">Add new bill</h2>
        <p class="modal-sub" id="billDest">Saves to the month tab of the bill date</p>
      </div>
      <button type="button" class="icon-btn" id="billClose" aria-label="Close">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>

    <div class="modal-body">
      <div class="form-ok" id="formOk" role="status"></div>

      <div class="field">
        <span class="field-label" id="billSupplierLabel">Supplier <span class="req" aria-hidden="true">*</span></span>
        <div class="combo" id="billSupplierCombo"></div>
        <div class="field-hint" id="supplierHint"></div>
        <div class="field-err" id="errSupplier"></div>
      </div>

      <div class="field">
        <label class="field-label" for="billAmount">Amount <span class="req" aria-hidden="true">*</span></label>
        <div class="amount-wrap">
          <span class="cur" aria-hidden="true">Rs.</span>
          <input class="input num" id="billAmount" type="text" inputmode="decimal" placeholder="0.00" enterkeyhint="next" aria-describedby="errAmount">
        </div>
        <div class="field-err" id="errAmount"></div>
      </div>

      <div class="field">
        <label class="field-label" for="billInvoice">Invoice no. <span class="req" aria-hidden="true">*</span></label>
        <input class="input" id="billInvoice" type="text" placeholder="e.g. INV-10234" maxlength="60" enterkeyhint="next" spellcheck="false" aria-describedby="errInvoice">
        <div class="field-err" id="errInvoice"></div>
      </div>

      <div class="field">
        <label class="field-label" for="billDate">Bill date <span class="req" aria-hidden="true">*</span></label>
        <div class="date-row">
          <input class="input" id="billDate" type="date" aria-describedby="dateHint errDate">
          <div class="date-quick" id="dateQuick">
            <button type="button" class="chip" data-days="0">Today</button>
            <button type="button" class="chip" data-days="1">Yesterday</button>
          </div>
        </div>
        <div class="field-hint" id="dateHint"></div>
        <div class="field-err" id="errDate"></div>
      </div>

      <label class="check sale-check"><input type="checkbox" id="billSale"> Sale purchase &middot; save to the Sale tab</label>

      <div class="dup-warn" id="dupWarn" hidden></div>
      <div class="form-err" id="formErr" role="alert"></div>
    </div>

    <div class="modal-foot">
      <label class="check"><input type="checkbox" id="billAnother"> Add another after saving</label>
      <div class="foot-btns">
        <button type="button" class="btn btn-ghost" id="billCancel">Cancel</button>
        <button type="submit" class="btn btn-primary" id="billSave"><span class="spinner" aria-hidden="true"></span><span id="billSaveLabel">Save bill</span></button>
      </div>
    </div>
  </form>
</dialog>

<div class="install-banner" id="installBanner" hidden>
  <img src="icons/icon-192.png" alt="" width="44" height="44">
  <div class="ib-text"><b>Install Elite Ledger</b><span>Open it like an app from your home screen</span></div>
  <button type="button" class="btn btn-primary" id="installBannerBtn">Install</button>
  <button type="button" class="icon-btn" id="installBannerClose" aria-label="Not now">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
  </button>
</div>

<dialog id="iosDialog" class="modal ios-help" aria-labelledby="iosTitle">
  <div class="modal-head">
    <img src="icons/icon-192.png" alt="" width="42" height="42" style="border-radius:12px">
    <div class="modal-titles"><h2 class="modal-title" id="iosTitle">Install on iPhone / iPad</h2><p class="modal-sub">Takes 10 seconds, in Safari</p></div>
    <button type="button" class="icon-btn" id="iosClose" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  </div>
  <div class="modal-body">
    <ol class="ios-steps">
      <li>Tap the <b>Share</b> button <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Share icon"><path d="M12 3v12M8 7l4-4 4 4M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg> at the bottom of Safari</li>
      <li>Scroll down and tap <b>Add to Home Screen</b></li>
      <li>Tap <b>Add</b>. The Elite Ledger icon appears on your home screen</li>
    </ol>
  </div>
</dialog>

<div class="toast" id="toast" role="status" aria-live="polite"></div>

<footer class="site-foot">
  <div class="sf-brand"><span class="sf-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></span><b>Elite Colour World</b></div>
  <div class="sf-line">Purchase Ledger &middot; Secured with Google Sign-In</div>
  <div class="sf-copy">&copy; <span data-year>2026</span> Hanoon. All rights reserved.</div>
</footer>

</body>
</html>
