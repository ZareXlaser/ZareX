/* ŽAREX | temporary New Year's coupon: 1–3 January 2027 */
(() => {
  'use strict';
  const start = Date.parse('2027-01-01T00:00:00+01:00');
  const end = Date.parse('2027-01-04T00:00:00+01:00');
  const key = 'zarex-newyear-voucher-2027-seen';
  const openPeriod = () => Date.now() >= start && Date.now() < end;
  if (!openPeriod() || document.getElementById('zarex-festive-dialog')) return;
  let shown = false;
  try { if (sessionStorage.getItem(key)) return; } catch (_) {}
  const style = document.createElement('style');
  style.textContent = `
  #zarex-festive-dialog{box-sizing:border-box;position:fixed;inset:0;margin:auto;padding:0;width:min(510px,calc(100vw - 28px));max-width:510px;max-height:calc(100dvh - 26px);overflow:auto;border:1px solid #e8c67f;border-radius:26px;background:#0a1c33;color:#fff;box-shadow:0 28px 90px #000b,0 0 42px #cfab5540;isolation:isolate;text-align:center;font-family:'Saira',Arial,sans-serif}
  #zarex-festive-dialog::backdrop{background:rgba(4,11,24,.75);backdrop-filter:blur(4px)}
  #zarex-festive-dialog .znd-inner{position:relative;overflow:hidden;padding:38px 26px 24px;background:radial-gradient(circle at 48% -15%,#315478,transparent 58%),linear-gradient(145deg,#102948,#08172c);border-radius:25px}
  #zarex-festive-dialog .znd-inner:before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 10% 12%,#ffe8a6 0 2px,transparent 4px),radial-gradient(circle at 89% 19%,#ffe0a6 0 1px,transparent 4px),radial-gradient(circle at 16% 73%,#e0c58c77 0 2px,transparent 6px),radial-gradient(circle at 92% 70%,#ffe8a670 0 2px,transparent 5px),radial-gradient(circle at 20% 5%,#f0ca7288 0 5px,transparent 14px),radial-gradient(circle at 95% 3%,#ffe1a966 0 9px,transparent 25px);opacity:.85}
  #zarex-festive-dialog .znd-ornaments{height:68px;width:100%;position:absolute;left:0;top:0;pointer-events:none;opacity:.85}
  #zarex-festive-dialog .znd-close{position:absolute;right:9px;top:9px;width:38px;height:38px;border:1px solid #cfe5ff60;border-radius:50%;background:#10233c;color:#fff;font-size:23px;line-height:1;cursor:pointer;z-index:3;display:grid;place-items:center}
  #zarex-festive-dialog .znd-label{position:relative;display:inline-block;color:#ffdd91;border:1px solid #d5b672;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:1.6px;padding:7px 12px;margin:12px 0 10px}
  #zarex-festive-dialog .znd-title{position:relative;color:#fff;font-size:clamp(28px,6.4vw,39px);line-height:1.12;letter-spacing:-.7px;font-weight:800;margin:8px 0 10px;text-transform:none}
  #zarex-festive-dialog .znd-gift{position:relative;font-size:clamp(17px,4.7vw,22px);font-weight:800;color:#ffdc94;line-height:1.25;margin:0 0 13px}
  #zarex-festive-dialog .znd-text{position:relative;font-size:15px;line-height:1.55;color:#e3efff!important;margin:0 auto 15px;max-width:390px}
  #zarex-festive-dialog .znd-expiry{position:relative;padding:9px 10px;border-top:1px dashed #d1b47190;border-bottom:1px dashed #d1b47190;color:#ffdc94;font-size:14px;font-weight:700;margin:0 0 18px}
  #zarex-festive-dialog .znd-cta{position:relative;display:block;padding:13px 15px;border-radius:12px;background:linear-gradient(135deg,#ffe5a0,#dcae58);color:#142036!important;font-size:17px;font-weight:800;line-height:1.3;text-decoration:none;box-shadow:0 6px 21px #e6bf7330}
  #zarex-festive-dialog .znd-skip{position:relative;margin:10px 0 0;border:none;background:none;color:#b9cde7;font-size:14px;text-decoration:underline;text-underline-offset:3px;padding:8px;cursor:pointer}
  #zarex-festive-dialog :is(a,button):focus-visible{outline:2px solid #fff;outline-offset:3px}
  @media(max-width:420px){#zarex-festive-dialog .znd-inner{padding:27px 19px 16px}#zarex-festive-dialog .znd-label{margin-top:20px}.znd-ornaments{height:56px!important}}
  @media(prefers-reduced-motion:no-preference){#zarex-festive-dialog[open]{animation:znd-reveal .25s ease-out}@keyframes znd-reveal{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:none}}}
  `;
  document.head.append(style);
  const dialog = document.createElement('dialog');
  if (typeof dialog.showModal !== 'function') { style.remove(); return; }
  dialog.id = 'zarex-festive-dialog';
  dialog.setAttribute('aria-labelledby','znd-title');
  dialog.setAttribute('aria-describedby','znd-text');
  dialog.innerHTML = `<div class="znd-inner">
  <svg aria-hidden="true" class="znd-ornaments" viewBox="0 0 510 68" preserveAspectRatio="xMidYMin slice">
    <g fill="none" stroke="#719b85" stroke-width="1.7" stroke-linecap="round">
      <path d="M-5 8Q55 7 125 48M5 6l14 15M20 6l18 26M40 11l20 28M58 19l17 28M78 28l20 20M12 9l21-5M33 15l22-8M57 25l23-9M80 35l23-5M515 8Q455 7 385 48M505 6l-14 15M490 6l-18 26M470 11l-20 28M452 19l-17 28M432 28l-20 20M498 9l-21-5M477 15l-22-8M453 25l-23-9M430 35l-23-5"/>
    </g><g stroke="#d7ae5e" fill="#d7ae5e" opacity=".8"><path d="M73 0v23M440 0v32" fill="none"/><circle cx="73" cy="29" r="7"/><circle cx="440" cy="40" r="8"/><circle cx="110" cy="15" r="2"/><circle cx="400" cy="14" r="2"/></g>
  </svg>
  <button type="button" class="znd-close" aria-label="Zapri akcijo" autofocus>×</button>
  <span class="znd-label">ŽAREX • NOVOLETNO DARILO</span>
  <h2 class="znd-title" id="znd-title">Voskanje obeh pragov</h2>
  <p class="znd-gift">Brez dodatnega plačila.</p>
  <p class="znd-text" id="znd-text">Začnite leto 2027 z dodatno zaščito vozila. Vsakdo, ki odda prijavo, prejme kupon. Brez pogoja nakupa.</p>
  <div class="znd-expiry">Prijave samo do 3. januarja ob 23.59</div>
  <a class="znd-cta" href="novoletni-kupon.html">PREVZEMI SVOJ KUPON</a>
  <button type="button" class="znd-skip">Nadaljuj na spletno stran</button>
  </div>`;
  document.body.append(dialog);
  const close=()=>{if(dialog.open)dialog.close();};
  dialog.querySelector('.znd-close').addEventListener('click',close);
  dialog.querySelector('.znd-skip').addEventListener('click',close);
  dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
  let previousFocus;
  dialog.addEventListener('close',()=>{if(previousFocus&&typeof previousFocus.focus==='function')previousFocus.focus();});
  const show=()=>{if(shown||!openPeriod())return;if(document.visibilityState==='hidden')return;
    if(document.querySelector('dialog[open]'))return;
    try{if(sessionStorage.getItem(key))return;}catch(_){}
    previousFocus=document.activeElement;
    try{dialog.showModal();shown=true;try{sessionStorage.setItem(key,'1')}catch(_){}}catch(_){}
  };
  setTimeout(show,5000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!shown)setTimeout(show,1500)});
  const stop=()=>{if(!openPeriod()){close();dialog.remove();style.remove();clearInterval(timer);}};
  const timer=setInterval(stop,1000);
})();
