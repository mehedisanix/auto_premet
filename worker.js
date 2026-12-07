/* ===== Cloudflare-ready JS Bundle (All original logic & UI preserved) ===== */
(() => {
  if (window.__BOOSTCORE_GW_LOADED__) return;
  window.__BOOSTCORE_GW_LOADED__ = true;

  const HEAD_ASSETS = [
    { tag: "meta", attrs: { name: "viewport", content: "width=device-width, initial-scale=1.0, viewport-fit=cover" } },
    { tag: "meta", attrs: { name: "robots", content: "noindex,nofollow" } },
    { tag: "meta", attrs: { name: "referrer", content: "strict-origin-when-cross-origin" } },
    { tag: "meta", attrs: { name: "theme-color", content: "#070A12" } },
    { tag: "link", attrs: { rel: "preconnect", href: "https://fonts.googleapis.com" } },
    { tag: "link", attrs: { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" } },
    { tag: "link", attrs: { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Hind+Siliguri:wght@400;500;600;700&display=swap" } },
    { tag: "link", attrs: { rel: "stylesheet", href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" } }
  ];

  function ensureHeadAssets() {
    for (const item of HEAD_ASSETS) {
      const selector = item.tag === "meta"
        ? `meta[name="${item.attrs.name}"]`
        : `link[href="${item.attrs.href}"]`;
      if (!document.head.querySelector(selector)) {
        const el = document.createElement(item.tag);
        for (const [k, v] of Object.entries(item.attrs)) el.setAttribute(k, v);
        document.head.appendChild(el);
      }
    }
  }

  function loadQrScript() {
    return new Promise((resolve) => {
      if (typeof window.QRCode === "function") return resolve();
      const existing = document.querySelector('script[src*="qrcode.min.js"]');
      if (existing) {
        existing.addEventListener("load", () => resolve(), { once: true });
        existing.addEventListener("error", () => resolve(), { once: true });
        return;
      }
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => resolve();
      document.head.appendChild(s);
    });
  }

  const STYLES_CSS = `
:root{--bg:#070A12;--card:#0E1424;--card2:#121A2E;--glass:rgba(255,255,255,.05);--txt:#EEF2FF;--mut:#8D9AB8;--bd:rgba(255,255,255,.09);--soft:rgba(255,255,255,.04);--pri:#3B82F6;--mc:#3B82F6;--mc2:#1D4ED8;--ok:#10B981;--err:#F43F5E;--warn:#F59E0B;--shadow:0 30px 80px rgba(0,0,0,.55)}
[data-mode=light]{--bg:#EEF2F9;--card:#FFFFFF;--card2:#F6F8FD;--glass:rgba(11,21,48,.04);--txt:#0B1530;--mut:#6B7A99;--bd:rgba(11,21,48,.09);--soft:rgba(11,21,48,.035);--shadow:0 30px 70px rgba(30,60,140,.16)}
*{margin:0;padding:0;box-sizing:border-box}
html{-webkit-tap-highlight-color:transparent}
body{font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;background:var(--bg);color:var(--txt);min-height:100vh;position:relative;overflow-x:hidden;transition:background .3s}
body::before{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;background:radial-gradient(600px 420px at 85% -5%,color-mix(in srgb,var(--mc) 38%,transparent),transparent 70%),radial-gradient(520px 380px at -10% 105%,color-mix(in srgb,var(--mc2) 30%,transparent),transparent 70%);transition:background .6s}
body::after{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;opacity:.5;background-image:linear-gradient(var(--bd) 1px,transparent 1px),linear-gradient(90deg,var(--bd) 1px,transparent 1px);background-size:44px 44px;-webkit-mask-image:radial-gradient(ellipse at 50% 0%,#000 10%,transparent 70%);mask-image:radial-gradient(ellipse at 50% 0%,#000 10%,transparent 70%)}
.off{display:none;background:var(--warn);color:#222;text-align:center;font-size:12px;font-weight:700;padding:7px;position:relative;z-index:6}
.shell{position:relative;z-index:1;max-width:460px;margin:0 auto;padding:14px 14px 26px;min-height:100vh;display:flex;flex-direction:column;gap:12px}
@media(min-width:520px){.shell{padding-top:26px}}
/* top */
.hd{display:flex;align-items:center;justify-content:space-between;gap:10px}
.bk{display:flex;align-items:center;gap:10px;min-width:0}
.ib{width:38px;height:38px;border-radius:13px;background:var(--glass);border:1px solid var(--bd);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:13px;color:var(--txt);font-family:inherit;font-weight:700;flex-shrink:0;transition:.2s}
.ib:hover{border-color:var(--mc);color:var(--mc)}
.brand{display:flex;align-items:center;gap:10px;min-width:0}
.logo{width:42px;height:42px;border-radius:14px;background:#fff;overflow:hidden;flex-shrink:0;box-shadow:0 8px 20px rgba(0,0,0,.35),0 0 0 2px color-mix(in srgb,var(--mc) 55%,transparent)}
.logo img{width:100%;height:100%;object-fit:cover}
.brand h1{font-size:14px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ver{font-size:10px;font-weight:700;color:var(--ok);display:flex;align-items:center;gap:4px;margin-top:1px}
.tools{display:flex;gap:6px}
/* order glass */
.og{background:linear-gradient(135deg,var(--glass),transparent),var(--card);border:1px solid var(--bd);border-radius:22px;padding:14px 16px;display:flex;align-items:center;gap:14px;box-shadow:var(--shadow);backdrop-filter:blur(12px)}
.og small{display:block;font-size:10px;color:var(--mut);font-weight:700;letter-spacing:.2px}
.og b{font-size:13px;font-weight:800}
.og .mid{flex:1;min-width:0}
.og .tot{text-align:right}.og .tot b{font-size:22px;color:var(--mc);font-weight:800;transition:color .4s}
.ring{display:flex;align-items:center;gap:8px}
.ring svg{width:38px;height:38px;transform:rotate(-90deg)}
.ring .tr{stroke:var(--bd)}.ring .pg{stroke:var(--mc);transition:stroke-dashoffset 1s linear,stroke .3s}.ring.low .pg{stroke:var(--err)}
.ring b{font-size:12px;font-variant-numeric:tabular-nums;color:var(--txt)}
/* main card */
.card{background:var(--card);border:1px solid var(--bd);border-radius:28px;padding:18px;box-shadow:var(--shadow);position:relative}
.stp{display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:18px}
.dt{display:flex;align-items:center;gap:7px;font-size:11px;font-weight:700;color:var(--mut)}
.dt b{width:26px;height:26px;border-radius:50%;background:var(--soft);border:1px solid var(--bd);color:var(--mut);display:flex;align-items:center;justify-content:center;font-size:11px;transition:.3s}
.dt.on{color:var(--txt)}.dt.on b{background:var(--mc);border-color:var(--mc);color:#fff;box-shadow:0 0 0 4px color-mix(in srgb,var(--mc) 22%,transparent)}
.dt.done b{background:var(--ok);border-color:var(--ok);color:#fff}
.ln{width:30px;height:2px;border-radius:2px;background:var(--bd)}.ln.on{background:var(--mc)}
h2.t{font-size:19px;font-weight:800;text-align:center}
p.sub{font-size:12px;color:var(--mut);text-align:center;margin:5px 0 16px;font-weight:500;line-height:1.55}
/* amount */
.ab{text-align:center;padding:22px 10px 16px;border:1.5px solid var(--bd);border-radius:24px;background:linear-gradient(180deg,var(--soft),transparent);margin-bottom:14px;transition:.25s}
.ab:focus-within{border-color:var(--mc);box-shadow:0 0 0 5px color-mix(in srgb,var(--mc) 16%,transparent)}
.ab label{display:block;font-size:11px;font-weight:700;color:var(--mut);margin-bottom:6px}
.ar{display:flex;align-items:center;justify-content:center;gap:8px}
.sb{width:42px;height:42px;border-radius:50%;border:1.5px solid var(--bd);background:var(--soft);color:var(--txt);font-size:18px;font-weight:700;cursor:pointer;flex-shrink:0;font-family:inherit;transition:.2s}
.sb:hover{border-color:var(--mc);color:var(--mc)}
.ar .tk{font-size:32px;font-weight:800;color:var(--mc)}
.ar input{width:min(170px,44%);border:none;background:none;outline:none;font-family:inherit;font-size:50px;font-weight:800;color:var(--txt);text-align:center;-moz-appearance:textfield}
.ar input::-webkit-outer-spin-button,.ar input::-webkit-inner-spin-button{-webkit-appearance:none}
.ar input::placeholder{color:var(--bd)}
.an{font-size:11px;color:var(--mut);font-weight:600;margin-top:8px}
.chips{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:16px}
.chip{padding:10px 0;border:1.5px solid var(--bd);border-radius:14px;background:var(--soft);font-size:13px;font-weight:700;cursor:pointer;color:var(--txt);font-family:inherit;transition:.2s}
.chip.on,.chip:hover{border-color:var(--mc);color:var(--mc);background:color-mix(in srgb,var(--mc) 12%,transparent)}
.btn{width:100%;background:linear-gradient(135deg,var(--mc),var(--mc2));color:#fff;border:none;padding:16px;border-radius:18px;font-size:15px;font-weight:800;cursor:pointer;font-family:inherit;box-shadow:0 14px 30px color-mix(in srgb,var(--mc) 38%,transparent);transition:.2s;display:flex;align-items:center;justify-content:center;gap:8px}
.btn:active{transform:scale(.985)}.btn:disabled{opacity:.55;cursor:not-allowed}
.btn.gh{background:var(--soft);color:var(--txt);border:1px solid var(--bd);box-shadow:none;padding:13px;font-size:13px}
.row{display:flex;gap:8px}.row .btn{flex:1}
.fine{text-align:center;font-size:11px;color:var(--mut);margin-top:12px;font-weight:500}
.fine a{color:var(--mc);font-weight:700;cursor:pointer;text-decoration:underline}
.disc{background:var(--soft);border:1px dashed var(--bd);border-radius:16px;padding:11px 13px;font-size:11px;color:var(--mut);line-height:1.7;font-weight:500;margin-top:14px}
.disc b{color:var(--txt)}
/* methods */
.meth{display:flex;align-items:center;gap:14px;width:100%;padding:14px 14px 14px 20px;border:1.5px solid var(--bd);border-radius:20px;margin-bottom:11px;cursor:pointer;background:var(--card2);text-align:left;color:var(--txt);font-family:inherit;position:relative;overflow:hidden;transition:.25s}
.meth::before{content:"";position:absolute;left:0;top:0;bottom:0;width:6px;background:linear-gradient(180deg,var(--mcol),var(--mdk))}
.meth::after{content:"";position:absolute;right:-30px;top:-30px;width:120px;height:120px;border-radius:50%;background:radial-gradient(var(--mcol),transparent 70%);opacity:.14;transition:.3s}
.meth:hover,.meth:focus-visible{border-color:var(--mcol);transform:translateY(-2px);box-shadow:0 16px 34px color-mix(in srgb,var(--mcol) 26%,transparent);outline:none}
.meth:hover::after{opacity:.3}
.meth .lg{width:64px;height:46px;border-radius:13px;background:#fff;display:flex;align-items:center;justify-content:center;padding:5px;flex-shrink:0;box-shadow:0 6px 14px rgba(0,0,0,.18);position:relative;z-index:1}
.meth .lg img{width:100%;height:100%;object-fit:contain}
.meth .tx{position:relative;z-index:1}
.meth b{font-size:15px;display:block;font-weight:800}.meth small{font-size:11px;color:var(--mut);font-weight:600}
.meth .rad{margin-left:auto;width:24px;height:24px;border-radius:50%;border:2px solid var(--bd);flex-shrink:0;position:relative;z-index:1;transition:.2s}
.meth:hover .rad{border-color:var(--mcol);box-shadow:inset 0 0 0 5px var(--card2),inset 0 0 0 20px var(--mcol)}
.badge{position:absolute;top:0;right:0;z-index:2;font-size:9px;font-weight:800;padding:3px 11px;border-radius:0 0 0 12px;background:var(--ok);color:#fff}
.paybar{background:var(--soft);border:1px solid var(--bd);border-radius:16px;padding:13px;text-align:center;font-weight:800;color:var(--mc);font-size:15px}
/* wallet card */
.wc{border-radius:26px;padding:20px;color:#fff;position:relative;overflow:hidden;background:linear-gradient(135deg,var(--mc),var(--mc2));box-shadow:0 24px 50px color-mix(in srgb,var(--mc) 40%,transparent);margin-bottom:14px}
.wc::before{content:"";position:absolute;right:-50px;top:-60px;width:210px;height:210px;border-radius:50%;background:rgba(255,255,255,.12)}
.wc::after{content:"";position:absolute;left:-40px;bottom:-80px;width:200px;height:200px;border-radius:50%;background:rgba(255,255,255,.08)}
.wc>*{position:relative;z-index:1}
.wt{display:flex;align-items:center;justify-content:space-between}
.wt .lg{width:68px;height:48px;border-radius:14px;background:#fff;display:flex;align-items:center;justify-content:center;padding:5px;box-shadow:0 8px 18px rgba(0,0,0,.2)}
.wt .lg img{width:100%;height:100%;object-fit:contain}
.wt .pt{text-align:right;font-size:11px;font-weight:700;opacity:.9}.wt .pt b{display:block;font-size:15px}
.chipic{width:42px;height:32px;border-radius:8px;margin:20px 0 14px;background:linear-gradient(135deg,#F7E7A8,#D9B44A);box-shadow:inset 0 0 0 1px rgba(0,0,0,.15);position:relative}
.chipic::before{content:"";position:absolute;inset:6px 10px;border:1.5px solid rgba(0,0,0,.25);border-radius:4px}
.wl{font-size:10px;font-weight:700;opacity:.8;letter-spacing:.4px}
.wn{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:3px 0 14px}
.wn b{font-size:27px;font-weight:800;letter-spacing:2px;font-variant-numeric:tabular-nums;text-shadow:0 2px 8px rgba(0,0,0,.2)}
.wb2{display:flex;align-items:flex-end;justify-content:space-between;gap:10px}
.wb2 b{font-size:25px;font-weight:800;font-variant-numeric:tabular-nums}
.cpw{background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.35);color:#fff;padding:8px 14px;border-radius:12px;font-size:12px;font-weight:800;cursor:pointer;font-family:inherit;backdrop-filter:blur(6px);transition:.2s;flex-shrink:0}
.cpw:hover{background:rgba(255,255,255,.32)}.cpw.done{background:#fff;color:var(--ok)}
.tabs{display:flex;background:var(--soft);border:1px solid var(--bd);border-radius:15px;padding:4px;margin-bottom:12px}
.tabs button{flex:1;border:none;background:none;padding:10px;border-radius:11px;font-weight:700;font-size:12px;color:var(--mut);cursor:pointer;font-family:inherit}
.tabs button.on{background:var(--mc);color:#fff;box-shadow:0 6px 14px color-mix(in srgb,var(--mc) 35%,transparent)}
.tl{margin:14px 2px 6px}
.tli{display:flex;gap:12px;position:relative;padding-bottom:13px;font-size:13px;font-weight:600;line-height:1.55}
.tli:last-child{padding-bottom:0}
.tli::before{content:"";position:absolute;left:11px;top:26px;bottom:0;width:2px;background:var(--bd)}.tli:last-child::before{display:none}
.tli i{width:24px;height:24px;border-radius:50%;background:color-mix(in srgb,var(--mc) 18%,transparent);border:1.5px solid var(--mc);color:var(--mc);font-style:normal;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.qr{display:none;text-align:center;padding:14px;background:#fff;border-radius:18px;margin:10px 0}
.qr div{display:inline-block}.qr small{display:block;color:#475569;font-size:11px;margin-top:6px;font-weight:700}
.sec{font-size:13px;font-weight:800;margin:18px 0 10px;display:flex;align-items:center;gap:8px}
.sec i{color:var(--mc)}
.smsb{background:var(--soft);border:1.5px dashed var(--bd);border-radius:18px;padding:12px;margin-top:14px}
.smsb h4{font-size:12px;font-weight:800;margin-bottom:8px;display:flex;align-items:center;gap:6px}.smsb h4 i{color:var(--mc)}
textarea.ta{width:100%;padding:11px;resize:vertical;min-height:54px;background:var(--card2);border:1.5px solid var(--bd);border-radius:13px;font-size:12px;font-weight:500;color:var(--txt);outline:none;font-family:inherit}
textarea.ta:focus,.inp input:focus{border-color:var(--mc);box-shadow:0 0 0 4px color-mix(in srgb,var(--mc) 16%,transparent)}
.smsmsg{font-size:11px;font-weight:700;min-height:14px;margin-top:6px}.smsmsg.ok{color:var(--ok)}.smsmsg.no{color:var(--err)}
.inp{position:relative}.inp i{position:absolute;left:16px;top:50%;transform:translateY(-50%);color:var(--mut);font-size:14px}
.inp input{width:100%;padding:18px 14px 18px 44px;background:var(--card2);border:2px solid var(--bd);border-radius:18px;font-size:17px;font-weight:800;color:var(--txt);outline:none;font-family:inherit;letter-spacing:1.5px}
.inp input.bad{border-color:var(--err)}
.err{font-size:11px;color:var(--err);font-weight:600;min-height:15px;margin:6px 0 4px}
.dock{position:sticky;bottom:10px;z-index:4;margin-top:14px;background:color-mix(in srgb,var(--card) 88%,transparent);backdrop-filter:blur(14px);border:1px solid var(--bd);border-radius:22px;padding:10px;display:flex;align-items:center;gap:10px;box-shadow:0 14px 34px rgba(0,0,0,.35)}
.dock .am{padding:0 6px 0 8px;flex-shrink:0}.dock small{display:block;font-size:10px;color:var(--mut);font-weight:700}.dock b{font-size:17px;font-weight:800;color:var(--mc)}
.dock .btn{padding:15px}
.dock .ps{width:50px;height:50px;border-radius:16px;flex-shrink:0;padding:0}
/* faq */
details{border-bottom:1px solid var(--bd);padding:11px 0}details:last-child{border:none}
summary{font-size:13px;font-weight:700;cursor:pointer}details p{font-size:12px;color:var(--mut);margin-top:7px;line-height:1.6}
.help h3{font-size:14px;font-weight:800;margin-bottom:4px}
.sup{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.sup button{flex:1;min-width:90px;padding:11px;border-radius:13px;border:1px solid var(--bd);background:var(--soft);font-size:12px;font-weight:700;color:var(--txt);cursor:pointer;font-family:inherit}
.sup button:hover{border-color:var(--mc);color:var(--mc)}
.foot{text-align:center;font-size:11px;color:var(--mut);font-weight:600;padding:6px 10px;line-height:1.7}
/* overlays */
.ov{display:none;position:fixed;inset:0;background:rgba(3,6,16,.74);backdrop-filter:blur(7px);justify-content:center;align-items:center;z-index:9999;flex-direction:column;gap:14px;color:#fff;padding:16px}
.spin{width:50px;height:50px;border:4px solid rgba(255,255,255,.18);border-top-color:var(--mc);border-radius:50%;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.prog{display:flex;flex-direction:column;gap:10px;font-size:13px;font-weight:600;min-width:240px}
.prog div{opacity:.35;display:flex;gap:10px;align-items:center;transition:.3s}.prog div.on{opacity:1}.prog i{color:var(--mc)}
.dlg{background:var(--card);color:var(--txt);padding:28px 22px;border-radius:30px;text-align:center;max-width:390px;width:100%;max-height:92vh;overflow:auto;border:1px solid var(--bd);box-shadow:var(--shadow);position:relative;z-index:2}
.dlg .ic{font-size:50px;margin-bottom:10px}.dlg h3{font-size:20px;font-weight:800;margin-bottom:6px}
.dlg p{font-size:12px;color:var(--mut);margin-bottom:14px;line-height:1.65}
.dlg.left{text-align:left}.dlg.left p{margin-bottom:8px}
.okc{width:84px;height:84px;margin:0 auto 10px}
.okc circle{stroke:var(--ok);stroke-width:4;fill:none;stroke-dasharray:226;stroke-dashoffset:226;animation:dr .6s ease forwards}
.okc path{stroke:var(--ok);stroke-width:5;fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:50;stroke-dashoffset:50;animation:dr .4s .5s ease forwards}
@keyframes dr{to{stroke-dashoffset:0}}
.rc{display:none;background:var(--soft);border:1px dashed var(--bd);border-radius:16px;padding:10px 14px;margin-bottom:14px;text-align:left;font-size:12px}
.rc div{display:flex;justify-content:space-between;padding:5px 0;gap:10px;border-bottom:1px dashed var(--bd)}.rc div:last-child{border:none}
.rc span{color:var(--mut)}.rc b{word-break:break-all;text-align:right}
#conf{position:fixed;inset:0;pointer-events:none;z-index:10001}
.toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,30px);background:#0B1530;color:#fff;padding:11px 18px;border-radius:30px;font-size:13px;font-weight:600;opacity:0;pointer-events:none;transition:.3s;z-index:10002;max-width:90%;text-align:center;border:1px solid rgba(255,255,255,.12)}
.toast.show{opacity:1;transform:translate(-50%,0)}
:focus-visible{outline:2px solid var(--mc);outline-offset:2px}
@media(max-width:380px){.wn b{font-size:22px}.ar input{font-size:42px}.chips{grid-template-columns:repeat(3,1fr)}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}.okc circle,.okc path{stroke-dashoffset:0}}
@media print{body *{visibility:hidden}#errorModalOverlay .dlg,#errorModalOverlay .dlg *{visibility:visible}#errorModalOverlay .dlg{position:absolute;left:0;top:0;box-shadow:none;border:none}.dlg button{display:none}}
`;

  const BODY_HTML = `
<canvas id="conf"></canvas>
<div class="off" id="offBar"></div>

<div class="shell">
  <div class="hd">
    <div class="bk">
      <button class="ib" aria-label="Back" onclick="goBackToChannelOrReset()"><i class="fa-solid fa-arrow-left"></i></button>
      <div class="brand">
        <div class="logo"><img id="brandLogo" src="" alt="Logo"></div>
        <div style="min-width:0"><h1 id="brandName"></h1><div class="ver"><i class="fa-solid fa-circle-check"></i><span data-i="verified"></span></div></div>
      </div>
    </div>
    <div class="tools">
      <button class="ib" id="langBtn" onclick="toggleLang()">EN</button>
      <button class="ib" id="modeBtn" aria-label="Theme" onclick="toggleMode()"><i class="fa-solid fa-sun"></i></button>
      <button class="ib" aria-label="Cancel" onclick="cancelPayment()"><i class="fa-solid fa-xmark"></i></button>
    </div>
  </div>

  <div class="og">
    <div class="mid"><small data-i="order"></small><b id="orderId">—</b></div>
    <div class="ring" id="ringBox"><svg viewBox="0 0 44 44"><circle class="tr" cx="22" cy="22" r="18" fill="none" stroke-width="4"/><circle class="pg" id="ringPg" cx="22" cy="22" r="18" fill="none" stroke-width="4" stroke-linecap="round" stroke-dasharray="113.1" stroke-dashoffset="0"/></svg><b id="timerTxt">--:--</b></div>
    <div class="tot"><small data-i="payable"></small><b id="topAmt">৳0.00</b></div>
  </div>

  <div class="card">
    <div class="stp">
      <div class="dt on" id="sp1"><b>1</b><span data-i="l1"></span></div><div class="ln" id="ln1"></div>
      <div class="dt" id="sp2"><b>2</b><span data-i="l2"></span></div><div class="ln" id="ln2"></div>
      <div class="dt" id="sp3"><b>3</b><span data-i="l3"></span></div>
    </div>

    <!-- Stage 1 : শুধু অ্যামাউন্ট -->
    <div id="screenStageOne">
      <h2 class="t" data-i="enterAmt"></h2><p class="sub" data-i="enterSub"></p>
      <div class="ab">
        <label data-i="amtLbl"></label>
        <div class="ar">
          <button class="sb" aria-label="Minus" onclick="bump(-50)">−</button>
          <span class="tk">৳</span><input type="number" inputmode="decimal" id="globalInputAmount" placeholder="0" oninput="syncChips();syncTop()">
          <button class="sb" aria-label="Plus" onclick="bump(50)">+</button>
        </div>
        <div class="an" data-i="amtNote"></div>
      </div>
      <div class="chips" id="chips"></div>
      <button class="btn" onclick="proceedToChannelSelection()"><span data-i="next"></span> <i class="fa-solid fa-arrow-right"></i></button>
      <div class="fine"><span data-i="finePre"></span> <a onclick="openTerms()" data-i="readTerms"></a></div>
      <div class="disc" id="disc1"></div>
    </div>

    <!-- Stage 2 -->
    <div id="screenStageTwo" style="display:none">
      <h2 class="t" data-i="selMethod"></h2><p class="sub" data-i="methSub"></p>
      <div id="channelGrid"></div>
      <div class="paybar" id="bottomPayDisplayBtn">Pay ৳0.00</div>
      <div class="disc" id="disc2"></div>
    </div>

    <!-- Stage 3 -->
    <div id="screenStageThree" style="display:none">
      <div class="wc">
        <div class="wt">
          <div class="lg"><img id="activeChannelLogoImg" src="" alt=""></div>
          <div class="pt"><b id="wbName"></b><span data-i="sendPers"></span></div>
        </div>
        <div class="chipic"></div>
        <div class="wl" data-i="s3"></div>
        <div class="wn"><b id="dynamicAdminNumber"></b><button class="cpw" onclick="copyNum(this)">Copy</button></div>
        <div class="wb2">
          <div><div class="wl" data-i="s4"></div><b id="dynamicExactAmount">৳0.00</b></div>
          <button class="cpw" onclick="copyAmt(this)">Copy</button>
        </div>
      </div>

      <div class="tabs"><button id="tApp" class="on" onclick="setTab('app')" data-i="tabApp"></button><button id="tUssd" onclick="setTab('ussd')" data-i="tabUssd"></button></div>
      <div class="tl" id="stepsBox"></div>
      <button class="btn gh" style="margin-top:12px" onclick="toggleQR()"><i class="fa-solid fa-qrcode"></i> <span data-i="showQr"></span></button>
      <div class="qr" id="qrBox"><div id="qrCode"></div><small id="qrCap"></small></div>

      <div class="smsb">
        <h4><i class="fa-solid fa-wand-magic-sparkles"></i><span data-i="smsT"></span></h4>
        <textarea class="ta" id="smsIn" data-p="smsPh" oninput="parseSms()"></textarea>
        <div class="smsmsg" id="smsMsg"></div>
      </div>

      <div class="sec"><i class="fa-solid fa-receipt"></i><span data-i="enterTrx"></span></div>
      <div class="inp"><i class="fa-solid fa-hashtag"></i><input type="text" id="userTransactionCode" data-p="trxPh" autocomplete="off" autocapitalize="characters" maxlength="20"></div>
      <div class="err" id="trxHint"></div>

      <div class="dock">
        <div class="am"><small data-i="payable"></small><b id="activeDisplayAmtText">৳0.00</b></div>
        <button class="btn gh ps" aria-label="Paste" onclick="pasteTrx()"><i class="fa-regular fa-paste"></i></button>
        <button class="btn" id="verifyBtn" onclick="executeFinalVerification()">VERIFY PAYMENT</button>
      </div>
      <div class="disc" id="disc3"></div>
    </div>
  </div>

  <div class="card help">
    <h3 data-i="faq"></h3>
    <details><summary data-i="q1"></summary><p data-i="a1"></p></details>
    <details><summary data-i="q2"></summary><p data-i="a2"></p></details>
    <details><summary data-i="q3"></summary><p data-i="a3"></p></details>
    <div class="sup">
      <button onclick="contact('whatsapp')"><i class="fa-brands fa-whatsapp"></i> WhatsApp</button>
      <button onclick="contact('telegram')"><i class="fa-brands fa-telegram"></i> Telegram</button>
      <button onclick="contact('phone')"><i class="fa-solid fa-phone"></i> <span data-i="call"></span></button>
    </div>
  </div>
  <div class="foot" id="footTxt"></div>
</div>

<div class="ov" id="loadingOverlay">
  <div class="spin"></div><h3 style="font-size:15px;font-weight:700" data-i="verifying"></h3>
  <div class="prog"><div id="p1"><i class="fa-solid fa-plug"></i><span data-i="p1"></span></div><div id="p2"><i class="fa-solid fa-magnifying-glass"></i><span data-i="p2"></span></div><div id="p3"><i class="fa-solid fa-scale-balanced"></i><span data-i="p3"></span></div></div>
</div>

<div class="ov" id="errorModalOverlay">
  <div class="dlg" role="dialog" aria-modal="true">
    <div class="ic" id="modalIconDiv"></div>
    <h3 id="errorModalTitle"></h3><p id="errorModalDesc"></p>
    <div class="rc" id="receipt"></div>
    <button class="btn" id="errorModalBtn" onclick="handleRetryOrRedirect()" style="background:var(--err)"></button>
    <button class="btn" id="retBtn" onclick="goReturn()" style="display:none;margin-top:8px"><i class="fa-solid fa-arrow-up-right-from-square"></i> <span data-i="backMerchant"></span></button>
    <div class="row" id="rcBtns" style="display:none;margin-top:8px">
      <button class="btn gh" onclick="shareReceipt()"><i class="fa-solid fa-share-nodes"></i> Share</button>
      <button class="btn gh" onclick="window.print()"><i class="fa-solid fa-print"></i> Print</button>
    </div>
  </div>
</div>
<div class="ov" id="termsOverlay" onclick="if(event.target===this)closeTerms()">
  <div class="dlg left"><h3 data-i="termsT"></h3><p data-i="terms1"></p><p data-i="terms2"></p><p data-i="terms3"></p><p data-i="terms4"></p>
    <button class="btn" style="margin-top:8px" onclick="closeTerms()" data-i="ok"></button></div>
</div>
<div class="toast" id="toast" role="status"></div>
`;

  function mountStylesAndDom() {
    ensureHeadAssets();
    if (!document.getElementById("gw-styles")) {
      const st = document.createElement("style");
      st.id = "gw-styles";
      st.textContent = STYLES_CSS;
      document.head.appendChild(st);
    }
    const mountRoot = document.getElementById("payment-root") || document.body;
    if (mountRoot === document.body) {
      document.body.insertAdjacentHTML("afterbegin", BODY_HTML);
    } else {
      mountRoot.innerHTML = BODY_HTML;
    }
  }

  function initGatewayLogic() {
    /* ===== BRAND ===== */
    const BRAND={name:"⚡ BoostCore Best Smm 🛍️",plain:"⚡ BoostCore Best Smm 🛍️",logo:"https://i.postimg.cc/XvbD24xr/IMG-20261207-202514-875.jpg",primary:"#3B82F6",dark:"#1D4ED8",prefix:"AX"};

    /* ===== CONFIG =====
       সতর্কতা: secret key ব্রাউজার কোডে রাখবেন না। নিজের সার্ভারে proxy বানিয়ে PROXY_URL এ বসান,
       তখন CREDENTIALS ফাঁকা রাখুন। ফাঁস হওয়া পুরোনো কী বাতিল করে নতুন কী ব্যবহার করুন। */
    const CONFIG={
      API_VERIFY:"https://pay1.urontopay.com/api/payment/verify",
      PROXY_URL:"",
      CREDENTIALS:{brand_key:"YOUR_BRAND_KEY",client_id:"YOUR_CLIENT_ID",secret_key:"YOUR_SECRET_KEY",device_key:"YOUR_DEVICE_KEY"},
      MIN_AMOUNT:20,MAX_AMOUNT:50000,MIN_LOADING_MS:5000,SESSION_SECONDS:900,MAX_ATTEMPTS:5,LOCK_SECONDS:60,
      QUICK_AMOUNTS:[50,100,200,500,1000],
      SUPPORT:{whatsapp:"+22893637247",telegram:"@XrootCodeX",phone:"+22893637247"},
      RETURN_URL:"",ALLOWED_RETURN_HOSTS:[],
      CHANNELS:[
        {name:'bKash', num:'01540554828',color:'#E2136E',dark:'#9B0E4D',logo:'https://iili.io/naRQlbs.md.jpg',ussd:'*247#',fee:0,min:20,max:50000,badge:'rec'},
        {name:'Nagad', num:'01540554828',color:'#EC1C24',dark:'#9A1118',logo:'https://iili.io/naRtOVj.md.jpg',ussd:'*167#',fee:0,min:20,max:50000},
        {name:'Rocket',num:'01776649906',color:'#8C349B',dark:'#5A2064',logo:'https://iili.io/na5ZeJS.md.jpg',ussd:'*322#',fee:0,min:20,max:50000},
        {name:'Upay',  num:'01540554828',color:'#0A5BD8',dark:'#063A8C',logo:'https://iili.io/na5tmy7.md.jpg',ussd:'*268#',fee:0,min:20,max:50000}
      ]
    };

    const L={
    bn:{verified:'ভেরিফাইড মার্চেন্ট',order:'অর্ডার আইডি',payable:'পরিশোধযোগ্য',l1:'পরিমাণ',l2:'মাধ্যম',l3:'যাচাই',enterAmt:'কত টাকা ডিপোজিট করবেন?',enterSub:'শুধু পরিমাণ লিখুন, বাকিটা আমরা সাজিয়ে দেব।',amtLbl:'ডিপোজিট পরিমাণ',amtNote:'সর্বনিম্ন ৳২০',next:'পরবর্তী ধাপ',
     finePre:'এগিয়ে গেলে আপনি',readTerms:'শর্তাবলী মেনে নিচ্ছেন',selMethod:'পেমেন্ট মাধ্যম বেছে নিন',methSub:'যে ওয়ালেট থেকে টাকা পাঠাবেন সেটি সিলেক্ট করুন।',rec:'রেকমেন্ডেড',sendPers:'Personal · Send Money',
     tabApp:'অ্যাপ দিয়ে',tabUssd:'USSD দিয়ে',showQr:'নম্বরের QR দেখান',scanCap:'প্রাপক নম্বর',s3:'প্রাপক নম্বর',s4:'টাকার পরিমাণ',
     smsT:'স্মার্ট পেস্ট: কনফার্মেশন SMS',smsPh:'টাকা পাঠানোর পর আসা পুরো SMS এখানে পেস্ট করুন, TrxID নিজে বের হবে।',
     smsFound:'TrxID পাওয়া গেছে: ',smsAmt:' · SMS-এর পরিমাণ ৳#A, অর্ডারের পরিমাণ ৳#B — মিলিয়ে দেখুন।',smsNone:'SMS থেকে TrxID পাওয়া যায়নি, ম্যানুয়ালি লিখুন।',
     enterTrx:'ট্রানজেকশন আইডি দিন',trxPh:'ট্রানজেকশন আইডি দিন',faq:'সাধারণ প্রশ্ন',
     q1:'পেমেন্ট কতক্ষণে যাচাই হয়?',a1:'TrxID দিয়ে VERIFY চাপলে সাধারণত কয়েক সেকেন্ডে যাচাই সম্পন্ন হয়।',
     q2:'ভুল নম্বরে টাকা পাঠালে?',a2:'পাঠানোর আগে নম্বর ও পরিমাণ মিলিয়ে নিন। Copy বাটন বা QR ব্যবহার করলে ভুল কম হয়।',
     q3:'TrxID কোথায় পাব?',a3:'টাকা পাঠানোর পর আসা SMS বা অ্যাপের হিস্ট্রিতে TrxID থাকে। পুরো SMS পেস্ট করলেও চলবে।',
     call:'কল',noSup:'সাপোর্ট যোগাযোগ এখনো সেট করা হয়নি।',
     disc:'<b>স্বচ্ছতা:</b> এটি #N-এর ম্যানুয়াল ট্রান্সফার পেজ। আপনি মার্চেন্টের Personal ওয়ালেট নম্বরে Send Money করবেন এবং TrxID দিয়ে যাচাই হবে। এটি bKash, Nagad, Rocket বা Upay-এর অফিসিয়াল গেটওয়ে নয়। অ্যাপের পিন/OTP কাউকে দেবেন না।',
     foot:'© #N · সব লেনদেন TrxID দিয়ে যাচাই করা হয়',
     verifying:'পেমেন্ট যাচাই করা হচ্ছে...',p1:'সার্ভারে সংযোগ',p2:'ট্রানজেকশন খোঁজা হচ্ছে',p3:'পরিমাণ মেলানো হচ্ছে',offline:'ইন্টারনেট সংযোগ নেই',
     t1:'*DIAL* ডায়াল করে আপনার <b>*CH*</b> মেনুতে যান।',t1app:'আপনার <b>*CH*</b> অ্যাপ খুলুন।',t2:'"Send Money" -এ ক্লিক করুন।',t3:'উপরের কার্ডের নম্বর ও পরিমাণ বসান।',t4:'নিশ্চিত করতে আপনার পিন লিখুন।',t5:'SMS-এর TrxID নিচে বসিয়ে VERIFY চাপুন।',
     badAmt:'দয়া করে সঠিক এমাউন্ট ইনপুট দিন।',badTitle:'অমান্য অ্যামাউন্ট!',minMsg:'সর্বনিম্ন ২০ টাকা বা এর বেশি ডিপোজিট করতে হবে। ২০ টাকার কম এমাউন্ট গ্রহণযোগ্য নয়।',
     maxMsg:'সর্বোচ্চ #M টাকা পর্যন্ত একবারে ডিপোজিট করা যাবে।',chLimit:'এই মাধ্যমে #A থেকে #B টাকার মধ্যে পাঠাতে হবে।',ok:'ঠিক আছে',retry:'পুনরায় চেষ্টা করুন',
     needTrx:'দয়া করে ট্রানজেকশন আইডি (TrxID) দিন।',badTrxFmt:'ট্রানজেকশন আইডির ফরম্যাট সঠিক নয়।',trxHint:'৬–২০ অক্ষর (A–Z, 0–9) হতে হবে।',
     wait:' সেকেন্ড পর আবার চেষ্টা করুন।',usedT:'আইডি ব্যবহৃত হয়েছে!',usedD:'এই ট্রানজেকশন আইডি দিয়ে ইতিমধ্যে পেমেন্ট যাচাই করা হয়েছে।',
     okT:'পেমেন্ট সফল হয়েছে!',okD:'আপনার পেমেন্ট সফলভাবে ভেরিফাই হয়েছে।',failT:'ট্রানজেকশন পাওয়া যায়নি!',
     failD:'আপনার ট্রানজেকশন আইডিটি সঠিক নয় অথবা আমাদের সিস্টেমে খুঁজে পাওয়া যায়নি। দয়া করে সঠিক TrxID দিয়ে আবার চেষ্টা করুন।',
     netD:'নেটওয়ার্ক বা এপিআই সংযোগে সমস্যা হয়েছে। ট্রানজেকশনটি যাচাই করা সম্ভব হয়নি, দয়া করে সঠিক তথ্য দিয়ে পুনরায় চেষ্টা করুন।',
     lockD:' অনেকবার ভুল হয়েছে, কিছুক্ষণ অপেক্ষা করুন।',cancelQ:'পেমেন্ট বাতিল করতে চান?',cancelled:'পেমেন্ট বাতিল করা হয়েছে',expired:'সেশন শেষ হয়েছে। আবার শুরু করুন।',oneMin:'সেশনের আর ১ মিনিট বাকি!',
     copied:'কপি হয়েছে',copyFail:'কপি করা সম্ভব হয়নি।',pasteFail:'Paste করা যায়নি, ম্যানুয়ালি লিখুন।',
     rMethod:'মাধ্যম',rAmt:'পরিমাণ',rOrder:'অর্ডার',rTime:'সময়',backMerchant:'মার্চেন্টে ফিরুন',
     termsT:'শর্তাবলী',terms1:'১. নির্দিষ্ট নম্বরে ঠিক ততটাকাই পাঠাতে হবে যা অর্ডারে দেখানো আছে।',terms2:'২. ভুল নম্বর বা ভুল পরিমাণে পাঠানো টাকার দায় ব্যবহারকারীর।',terms3:'৩. একই TrxID একবারের বেশি ব্যবহার করা যাবে না।',terms4:'৪. অ্যাপের পিন বা OTP কখনো কাউকে জানাবেন না।'},
    en:{verified:'Verified merchant',order:'Order ID',payable:'Payable',l1:'Amount',l2:'Method',l3:'Verify',enterAmt:'How much to deposit?',enterSub:'Just enter the amount, we will set up the rest.',amtLbl:'Deposit amount',amtNote:'Minimum ৳20',next:'Continue',
     finePre:'By continuing you',readTerms:'accept the terms',selMethod:'Choose payment method',methSub:'Pick the wallet you will send money from.',rec:'Recommended',sendPers:'Personal · Send Money',
     tabApp:'Via app',tabUssd:'Via USSD',showQr:'Show number QR',scanCap:'Receiver number',s3:'RECEIVER NUMBER',s4:'AMOUNT TO SEND',
     smsT:'Smart paste: confirmation SMS',smsPh:'Paste the full SMS you received after sending money. The TrxID is picked up automatically.',
     smsFound:'TrxID found: ',smsAmt:' · SMS amount ৳#A vs order ৳#B — please double-check.',smsNone:'No TrxID found in the SMS, type it manually.',
     enterTrx:'Enter Transaction ID',trxPh:'Transaction ID',faq:'FAQ',
     q1:'How long does verification take?',a1:'Usually a few seconds after you tap VERIFY with your TrxID.',
     q2:'Sent to the wrong number?',a2:'Double-check the number and amount first. Copy buttons and QR reduce mistakes.',
     q3:'Where do I find the TrxID?',a3:'It is in the confirmation SMS or your wallet app history. You can also paste the whole SMS.',
     call:'Call',noSup:'Support contact is not configured yet.',
     disc:'<b>Transparency:</b> This is #N\'s manual transfer page. You will Send Money to the merchant\'s Personal wallet number and the payment is verified by TrxID. It is not an official gateway of bKash, Nagad, Rocket or Upay. Never share your app PIN or OTP.',
     foot:'© #N · Every transaction is verified by TrxID',
     verifying:'Verifying payment...',p1:'Connecting to server',p2:'Searching transaction',p3:'Matching amount',offline:'No internet connection',
     t1:'Dial *DIAL* to open your <b>*CH*</b> menu.',t1app:'Open your <b>*CH*</b> app.',t2:'Tap "Send Money".',t3:'Enter the number and amount from the card above.',t4:'Enter your PIN to confirm.',t5:'Put the TrxID from the SMS below and tap VERIFY.',
     badAmt:'Please enter a valid amount.',badTitle:'Invalid amount!',minMsg:'Minimum deposit is ৳20. Smaller amounts are not accepted.',
     maxMsg:'Maximum deposit per transaction is ৳#M.',chLimit:'This method accepts ৳#A to ৳#B.',ok:'OK',retry:'Try again',
     needTrx:'Please enter the Transaction ID (TrxID).',badTrxFmt:'Transaction ID format is invalid.',trxHint:'Must be 6–20 characters (A–Z, 0–9).',
     wait:'s before trying again.',usedT:'ID already used!',usedD:'This transaction ID has already been verified.',
     okT:'Payment successful!',okD:'Your payment has been verified successfully.',failT:'Transaction not found!',
     failD:'The transaction ID is incorrect or was not found in our system. Please try again with the correct TrxID.',
     netD:'Network or API connection problem. We could not verify the transaction. Please try again.',
     lockD:' Too many failed attempts, please wait a moment.',cancelQ:'Cancel this payment?',cancelled:'Payment cancelled',expired:'Session expired. Please start again.',oneMin:'Only 1 minute left in this session!',
     copied:'Copied',copyFail:'Could not copy.',pasteFail:'Could not paste, type it manually.',
     rMethod:'Method',rAmt:'Amount',rOrder:'Order',rTime:'Time',backMerchant:'Back to merchant',
     termsT:'Terms',terms1:'1. Send exactly the amount shown in your order to the given number.',terms2:'2. Money sent to a wrong number or amount is the sender\'s responsibility.',terms3:'3. A TrxID can be used only once.',terms4:'4. Never share your app PIN or OTP with anyone.'}
    };

    let lang='bn',storedAmount=0,payableAmount=0,chIdx=-1,selCh=null,selectedChannelName="",selectedAdminNum="",isMinAmountError=false;
    let tabMode='app',timer=null,expiresAt=0,warned=false,attempts=0,lockedUntil=0,verifying=false,lastSuccess=false,lastReceipt=null,retTarget='';
    const $=id=>document.getElementById(id);
    const t=k=>(L[lang][k]!==undefined?L[lang][k]:k);
    const bn=n=>lang==='bn'?String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]):String(n);
    const money=n=>'৳'+Number(n).toFixed(2);
    const N=()=>BRAND.plain;
    const fmtNum=s=>String(s).replace(/^(\d{5})(\d+)$/,'$1 $2');
    const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
    const sess={get(){try{return JSON.parse(sessionStorage.getItem('gw_state')||'null')}catch(e){return null}},set(v){try{sessionStorage.setItem('gw_state',JSON.stringify(v))}catch(e){}},del(){try{sessionStorage.removeItem('gw_state')}catch(e){}}};

    /* ---------- Brand / i18n / theme ---------- */
    function applyBrand(){
      const r=document.documentElement.style;r.setProperty('--pri',BRAND.primary);r.setProperty('--mc',BRAND.primary);r.setProperty('--mc2',BRAND.dark);
      $('brandLogo').src=BRAND.logo;$('brandName').textContent=BRAND.name;document.title=BRAND.plain+' — Payment';
    }
    function applyLang(){
      document.documentElement.lang=lang;
      document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
      document.querySelectorAll('[data-p]').forEach(e=>e.placeholder=t(e.dataset.p));
      $('langBtn').textContent=lang==='bn'?'EN':'বাং';
      ['disc1','disc2','disc3'].forEach(i=>$(i).innerHTML=t('disc').replace(/#N/g,N()));
      $('footTxt').textContent=t('foot').replace('#N',N());
      buildChannels();if($('screenStageThree').style.display==='block')renderSteps();
    }
    function toggleLang(){lang=lang==='bn'?'en':'bn';store.set('gw_lang',lang);applyLang()}
    function toggleMode(){
      const light=document.documentElement.getAttribute('data-mode')==='light';
      document.documentElement.setAttribute('data-mode',light?'dark':'light');
      $('modeBtn').innerHTML=light?'<i class="fa-solid fa-sun"></i>':'<i class="fa-solid fa-moon"></i>';store.set('gw_mode',light?'dark':'light');
      const tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content=light?'#070A12':'#EEF2F9';
    }
    function toast(m){const x=$('toast');x.textContent=m;x.classList.add('show');clearTimeout(toast._t);toast._t=setTimeout(()=>x.classList.remove('show'),2300)}
    function setWalletTheme(c){const r=document.documentElement.style;r.setProperty('--mc',c.color);r.setProperty('--mc2',c.dark)}
    function resetTheme(){const r=document.documentElement.style;r.setProperty('--mc',BRAND.primary);r.setProperty('--mc2',BRAND.dark)}
    function setStep(n){
      [1,2,3].forEach(i=>{const s=$('sp'+i);s.classList.toggle('on',i<=n);s.classList.toggle('done',i<n);s.querySelector('b').innerHTML=i<n?'<i class="fa-solid fa-check"></i>':i});
      $('ln1').classList.toggle('on',n>1);$('ln2').classList.toggle('on',n>2);
    }
    const OKSVG='<svg class="okc" viewBox="0 0 80 80"><circle cx="40" cy="40" r="36"/><path d="M24 41 l11 11 l21 -23"/></svg>';
    function showModal({ok,title,desc,btn,receipt}){
      $('modalIconDiv').style.color=ok?'var(--ok)':'var(--err)';
      $('modalIconDiv').innerHTML=ok?OKSVG:'<i class="fa-solid fa-circle-xmark"></i>';
      $('errorModalTitle').innerText=title;$('errorModalDesc').innerText=desc;
      $('errorModalBtn').innerText=btn;$('errorModalBtn').style.background=ok?'var(--ok)':'var(--err)';
      const r=$('receipt');
      if(receipt){r.innerHTML=receipt.map(x=>`<div><span>${x[0]}</span><b>${x[1]}</b></div>`).join('');r.style.display='block';lastReceipt=receipt}
      else r.style.display='none';
      $('rcBtns').style.display=receipt?'flex':'none';
      $('retBtn').style.display=(receipt&&retTarget)?'flex':'none';
      $('errorModalOverlay').style.display='flex';
      if(ok)confetti();
    }
    function confetti(){
      if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
      const c=$('conf'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
      const cols=['#10B981','#3B82F6','#F59E0B','#E2136E','#06B6D4','#8C349B'];
      const ps=Array.from({length:90},()=>({x:c.width/2,y:c.height/2.4,vx:(Math.random()-.5)*14,vy:Math.random()*-13-3,s:Math.random()*7+4,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:cols[Math.random()*cols.length|0]}));
      let f=0;(function a(){x.clearRect(0,0,c.width,c.height);ps.forEach(p=>{p.vy+=.34;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()});if(++f<130)requestAnimationFrame(a);else x.clearRect(0,0,c.width,c.height)})();
    }

    /* ---------- Amount / channels ---------- */
    function buildChips(){$('chips').innerHTML=CONFIG.QUICK_AMOUNTS.map(a=>`<button type="button" class="chip" data-a="${a}" onclick="pickAmount(${a})">৳${a}</button>`).join('')}
    function pickAmount(a){$('globalInputAmount').value=a;syncChips();syncTop()}
    function bump(d){const v=Math.max(0,(parseFloat($('globalInputAmount').value)||0)+d);$('globalInputAmount').value=v||'';syncChips();syncTop()}
    function syncChips(){const v=parseFloat($('globalInputAmount').value);document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',Number(c.dataset.a)===v))}
    function syncTop(){$('topAmt').innerText=money(parseFloat($('globalInputAmount').value)||0)}
    function calc(a,ch){const p=ch?ch.fee:0,fee=Math.round(a*p)/100;return{fee,total:a+fee}}
    function buildChannels(){
      $('channelGrid').innerHTML=CONFIG.CHANNELS.map((c,i)=>`<button class="meth" style="--mcol:${c.color};--mdk:${c.dark}" onclick="pickChannel(${i})">${c.badge?`<span class="badge">${t(c.badge)}</span>`:''}<div class="lg"><img src="${c.logo}" alt="${c.name}"></div><div class="tx"><b>${c.name}</b><small>Personal · Send Money</small></div><span class="rad"></span></button>`).join('');
    }
    function pickChannel(i){
      const c=CONFIG.CHANNELS[i];
      if(storedAmount<c.min||storedAmount>c.max){toast(t('chLimit').replace('#A',c.min).replace('#B',c.max));return}
      chIdx=i;selCh=c;payableAmount=calc(storedAmount,c).total;
      selectPaymentChannel(c.name,c.num,c.color,c.dark,c.logo);
    }

    /* ---------- Flow (original logic preserved) ---------- */
    function proceedToChannelSelection(){
      storedAmount=parseFloat($('globalInputAmount').value);
      if(isNaN(storedAmount)||storedAmount<=0){toast(t('badAmt'));return}
      if(storedAmount<CONFIG.MIN_AMOUNT){isMinAmountError=true;showModal({ok:false,title:t('badTitle'),desc:t('minMsg'),btn:t('ok')});return}
      if(storedAmount>CONFIG.MAX_AMOUNT){isMinAmountError=true;showModal({ok:false,title:t('badTitle'),desc:t('maxMsg').replace('#M',CONFIG.MAX_AMOUNT),btn:t('ok')});return}
      isMinAmountError=false;payableAmount=calc(storedAmount,null).total;
      $('bottomPayDisplayBtn').innerText='Pay '+money(payableAmount);$('topAmt').innerText=money(payableAmount);
      showStage(2);startSession(CONFIG.SESSION_SECONDS);persist(2);
    }
    function showStage(n){
      $('screenStageOne').style.display=n===1?'block':'none';
      $('screenStageTwo').style.display=n===2?'block':'none';
      $('screenStageThree').style.display=n===3?'block':'none';
      setStep(n);window.scrollTo({top:0,behavior:'smooth'});
    }
    function selectPaymentChannel(title,num,color,dark,logo){
      selectedChannelName=title;selectedAdminNum=num;setWalletTheme(selCh);
      $('wbName').innerText=title;$('activeDisplayAmtText').innerText=money(payableAmount);$('topAmt').innerText=money(payableAmount);$('activeChannelLogoImg').src=logo;
      $('dynamicAdminNumber').innerText=fmtNum(num);$('dynamicExactAmount').innerText=money(payableAmount);
      $('qrBox').style.display='none';$('smsIn').value='';$('smsMsg').textContent='';
      renderSteps();showStage(3);persist(3);
    }
    function setTab(m){tabMode=m;$('tApp').classList.toggle('on',m==='app');$('tUssd').classList.toggle('on',m==='ussd');renderSteps()}
    function renderSteps(){
      if(!selCh)return;
      const first=(tabMode==='ussd'?t('t1').replace('*DIAL*',selCh.ussd):t('t1app')).replace('*CH*',selCh.name.toUpperCase());
      $('stepsBox').innerHTML=[first,t('t2'),t('t3'),t('t4'),t('t5')].map((s,i)=>`<div class="tli"><i>${i+1}</i><span>${s}</span></div>`).join('');
    }
    async function toggleQR(){
      const b=$('qrBox');if(b.style.display==='block'){b.style.display='none';return}
      await loadQrScript();
      const c=$('qrCode');c.innerHTML='';
      try{new QRCode(c,{text:selectedAdminNum,width:150,height:150})}catch(e){c.textContent=selectedAdminNum}
      $('qrCap').textContent=t('scanCap')+': '+selectedAdminNum;b.style.display='block';
    }

    /* ---------- Copy / paste / SMS ---------- */
    function copyText(text,btn){
      const done=()=>{toast(t('copied')+': '+text);if(btn){const o=btn.textContent;btn.textContent='✓';btn.classList.add('done');setTimeout(()=>{btn.textContent=o;btn.classList.remove('done')},1400)}};
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done).catch(()=>fallbackCopy(text,done));
      else fallbackCopy(text,done);
    }
    function fallbackCopy(text,done){
      const ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(ta);ta.focus();ta.select();
      try{document.execCommand('copy')?done():toast(t('copyFail'))}catch(e){toast(t('copyFail'))}
      document.body.removeChild(ta);
    }
    function copyNum(btn){copyText(selectedAdminNum,btn)}
    function copyAmt(btn){copyText(payableAmount.toFixed(2),btn)}
    function contact(k){
      const v=CONFIG.SUPPORT[k];if(!v){toast(t('noSup'));return}
      const url=k==='whatsapp'?'https://wa.me/'+v.replace(/\D/g,'')+'?text='+encodeURIComponent('Order '+$('orderId').innerText):k==='telegram'?'https://t.me/'+v.replace('@',''):'tel:'+v;
      window.open(url,'_blank','noopener');
    }
    async function pasteTrx(){try{const x=await navigator.clipboard.readText();$('userTransactionCode').value=x.trim();validateTrx()}catch(e){toast(t('pasteFail'))}}
    function validateTrx(){
      const el=$('userTransactionCode');el.value=el.value.toUpperCase().replace(/\s/g,'');
      const ok=/^[A-Z0-9]{6,20}$/.test(el.value);
      el.classList.toggle('bad',!!el.value&&!ok);$('trxHint').innerText=(el.value&&!ok)?t('trxHint'):'';
      return ok;
    }
    function parseSms(){
      const s=$('smsIn').value,m=$('smsMsg');if(!s.trim()){m.textContent='';return}
      const id=(s.match(/(?:TrxID|Trx\s?ID|TxnID|Txn\s?ID|Transaction\s?ID|Ref(?:erence)?)\s*[:#-]?\s*([A-Za-z0-9]{6,20})/i)||[])[1];
      if(!id){m.className='smsmsg no';m.textContent=t('smsNone');return}
      $('userTransactionCode').value=id;validateTrx();
      let txt=t('smsFound')+id;m.className='smsmsg ok';
      const am=s.match(/(?:Tk|BDT|৳)\s*([\d,]+(?:\.\d+)?)/i);
      if(am){const a=parseFloat(am[1].replace(/,/g,''));if(Math.abs(a-payableAmount)>0.009){txt+=t('smsAmt').replace('#A',a.toFixed(2)).replace('#B',payableAmount.toFixed(2));m.className='smsmsg no'}}
      m.textContent=txt;
    }

    /* ---------- Session ring (persisted) ---------- */
    function persist(stage){sess.set({a:storedAmount,c:chIdx,st:stage,exp:expiresAt,o:$('orderId').innerText})}
    function startSession(seconds){
      clearInterval(timer);expiresAt=Date.now()+seconds*1000;warned=false;
      const C=113.1,tick=()=>{
        const left=Math.max(0,Math.round((expiresAt-Date.now())/1000));
        $('timerTxt').innerText=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');
        $('ringPg').style.strokeDashoffset=C*(1-left/CONFIG.SESSION_SECONDS);$('ringBox').classList.toggle('low',left<=60);
        if(left<=60&&left>0&&!warned){warned=true;toast(t('oneMin'));if(navigator.vibrate)navigator.vibrate(200)}
        if(left<=0){stopSession();resetEntireGateway();toast(t('expired'))}
      };
      tick();timer=setInterval(tick,1000);
    }
    function stopSession(){clearInterval(timer);timer=null;$('ringBox').classList.remove('low');$('timerTxt').innerText='--:--';$('ringPg').style.strokeDashoffset=0}
    function restoreSession(){
      const s=sess.get();if(!s||!s.exp||s.exp<=Date.now()||!s.a)return false;
      storedAmount=s.a;$('globalInputAmount').value=s.a;$('orderId').innerText=s.o||$('orderId').innerText;
      payableAmount=calc(storedAmount,null).total;$('topAmt').innerText=money(payableAmount);
      if(s.st===3&&CONFIG.CHANNELS[s.c]){const c=CONFIG.CHANNELS[s.c];chIdx=s.c;selCh=c;payableAmount=calc(storedAmount,c).total;selectPaymentChannel(c.name,c.num,c.color,c.dark,c.logo)}
      else{$('bottomPayDisplayBtn').innerText='Pay '+money(payableAmount);showStage(2)}
      startSession(Math.round((s.exp-Date.now())/1000));expiresAt=s.exp;return true;
    }
    function openTerms(){$('termsOverlay').style.display='flex'}function closeTerms(){$('termsOverlay').style.display='none'}

    /* ---------- Verify (original logic preserved) ---------- */
    const usedIds=()=>store.get('gw_used',[]);
    function saveSuccess(id){const u=usedIds();u.push(id);store.set('gw_used',u.slice(-300))}
    function callVerify(trx){
      if(CONFIG.PROXY_URL)return fetch(CONFIG.PROXY_URL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({trx_id:trx,amount:payableAmount,channel:selectedChannelName,order:$('orderId').innerText})});
      return fetch(CONFIG.API_VERIFY,{method:'POST',mode:'cors',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...CONFIG.CREDENTIALS,trx_id:trx,amount:payableAmount})});
    }
    function runProgress(){
      ['p1','p2','p3'].forEach(i=>$(i).classList.remove('on'));
      const step=CONFIG.MIN_LOADING_MS/3.2,ts=['p1','p2','p3'].map((id,i)=>setTimeout(()=>$(id).classList.add('on'),i*step));
      return()=>ts.forEach(clearTimeout);
    }
    async function executeFinalVerification(){
      if(verifying)return;
      const trx=$('userTransactionCode').value.trim();
      if(!trx){toast(t('needTrx'));return}
      if(!validateTrx()){toast(t('badTrxFmt'));return}
      if(!navigator.onLine){toast(t('offline'));return}
      const now=Date.now();
      if(now<lockedUntil){toast(bn(Math.ceil((lockedUntil-now)/1000))+t('wait'));return}
      if(usedIds().includes(trx)){showModal({ok:false,title:t('usedT'),desc:t('usedD'),btn:t('retry')});return}
      verifying=true;$('verifyBtn').disabled=true;$('loadingOverlay').style.display='flex';
      const stopProg=runProgress();
      const minLoadingTime=new Promise(r=>setTimeout(r,CONFIG.MIN_LOADING_MS));
      let success=false,failDesc=t('failD');
      try{
        const [res]=await Promise.all([callVerify(trx),minLoadingTime]);
        const d=await res.json();
        success=!!(d&&(d.status===true||d.success===true||d.code===200));
      }catch(err){await minLoadingTime;console.warn('API Fetch Blocked:',err);failDesc=t('netD')}
      stopProg();$('loadingOverlay').style.display='none';verifying=false;$('verifyBtn').disabled=false;isMinAmountError=false;
      if(success){
        lastSuccess=true;attempts=0;saveSuccess(trx);stopSession();sess.del();if(navigator.vibrate)navigator.vibrate([80,40,120]);
        showModal({ok:true,title:t('okT'),desc:t('okD'),btn:t('ok'),receipt:[[t('rOrder'),$('orderId').innerText],[t('rMethod'),selectedChannelName],[t('rAmt'),money(payableAmount)],['TrxID',trx],[t('rTime'),new Date().toLocaleString()]]});
      }else{
        lastSuccess=false;attempts++;
        if(attempts>=CONFIG.MAX_ATTEMPTS){lockedUntil=Date.now()+CONFIG.LOCK_SECONDS*1000;attempts=0;failDesc+=t('lockD')}
        showModal({ok:false,title:t('failT'),desc:failDesc,btn:t('retry')});
      }
    }
    function handleRetryOrRedirect(){$('errorModalOverlay').style.display='none';if(lastSuccess){lastSuccess=false;resetEntireGateway()}}
    async function shareReceipt(){
      const txt=lastReceipt?N()+'\n'+lastReceipt.map(x=>x[0]+': '+x[1]).join('\n'):'';
      if(navigator.share){try{await navigator.share({title:'Payment Receipt',text:txt})}catch(e){}}else copyText(txt);
    }

    /* ---------- Return URL (শুধু অনুমোদিত হোস্ট) ---------- */
    function resolveReturn(raw){
      if(!raw)return'';
      try{const u=new URL(raw,location.href);
        if(u.protocol!=='https:'&&u.protocol!=='http:')return'';
        if(u.host===location.host||CONFIG.ALLOWED_RETURN_HOSTS.includes(u.hostname))return u.href}catch(e){}
      return'';
    }
    function goReturn(){if(!retTarget)return;const u=new URL(retTarget);u.searchParams.set('order',$('orderId').innerText);u.searchParams.set('status','success');location.href=u.href}

    /* ---------- Navigation ---------- */
    function newOrder(){$('orderId').innerText=BRAND.prefix+'-'+Date.now().toString(36).toUpperCase().slice(-6)}
    function cancelPayment(){if(confirm(t('cancelQ'))){resetEntireGateway();toast(t('cancelled'))}}
    function goBackToChannelOrReset(){
      if($('screenStageThree').style.display==='block'){selCh=null;chIdx=-1;payableAmount=calc(storedAmount,null).total;resetTheme();$('topAmt').innerText=money(payableAmount);showStage(2);persist(2)}
      else if($('screenStageTwo').style.display==='block'){showStage(1);stopSession();sess.del();syncTop()}
      else resetEntireGateway();
    }
    function resetEntireGateway(){
      stopSession();sess.del();$('errorModalOverlay').style.display='none';
      ['globalInputAmount','userTransactionCode','smsIn'].forEach(i=>$(i).value='');
      $('trxHint').innerText='';$('smsMsg').textContent='';
      selCh=null;chIdx=-1;isMinAmountError=false;syncChips();syncTop();newOrder();resetTheme();showStage(1);
    }

    /* Expose inline handlers on window for full compatibility */
    Object.assign(window, {
      goBackToChannelOrReset, toggleLang, toggleMode, cancelPayment,
      bump, syncChips, syncTop, pickAmount, proceedToChannelSelection,
      openTerms, closeTerms, pickChannel, copyNum, copyAmt, setTab,
      toggleQR, parseSms, pasteTrx, executeFinalVerification, contact,
      handleRetryOrRedirect, goReturn, shareReceipt
    });

    /* ---------- Init ---------- */
    lang=store.get('gw_lang','bn');
    if(store.get('gw_mode','dark')==='light'){
      document.documentElement.setAttribute('data-mode','light');
      $('modeBtn').innerHTML='<i class="fa-solid fa-moon"></i>';
      const tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content='#EEF2F9';
    }
    applyBrand();buildChips();newOrder();applyLang();
    const q=new URLSearchParams(location.search);
    if(/^[A-Za-z0-9_-]{3,24}$/.test(q.get('order')||''))$('orderId').innerText=q.get('order');
    const qa=parseFloat(q.get('amount'));if(qa>0){$('globalInputAmount').value=qa;syncChips();syncTop()}
    retTarget=resolveReturn(q.get('return')||CONFIG.RETURN_URL);
    restoreSession();
    $('userTransactionCode').addEventListener('input',validateTrx);
    $('userTransactionCode').addEventListener('keydown',e=>{if(e.key==='Enter')executeFinalVerification()});
    $('globalInputAmount').addEventListener('keydown',e=>{if(e.key==='Enter')proceedToChannelSelection()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeTerms();if($('errorModalOverlay').style.display==='flex')handleRetryOrRedirect()}});
    const off=()=>{const b=$('offBar');b.textContent=t('offline');b.style.display=navigator.onLine?'none':'block'};
    window.addEventListener('online',off);window.addEventListener('offline',off);off();
  }

  mountStylesAndDom();
  initGatewayLogic();
})();
