(() => {
  const ROOT_ID = "ra-hack-widget-root";
  const old = document.getElementById(ROOT_ID);
  if (old) { old.remove(); return; }

  const BASE = (window.RA_HACK_BASE || "").replace(/\/$/, "");
  const logoUrl = BASE + "/assets/ra-hack-logo.jpg";

  const host = document.createElement("div");
  host.id = ROOT_ID;
  host.style.cssText = "all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none;";
  document.documentElement.appendChild(host);
  const shadow = host.attachShadow({mode:"open"});

  shadow.innerHTML = `
    <style>
      *{box-sizing:border-box}
      .float-wrap{position:fixed;left:14px;bottom:86px;display:flex;flex-direction:column;align-items:center;gap:4px;pointer-events:auto;font-family:Arial,sans-serif}
      .float-btn{width:58px;height:58px;border-radius:50%;padding:3px;border:1px solid #ff9a43;background:linear-gradient(145deg,#ffb347,#7d1a18 55%,#210b18);box-shadow:0 0 10px #ff6a28,0 0 25px #b72b16aa;cursor:pointer;display:grid;place-items:center}
      .float-btn img{width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:center}
      .brand-tag{font-size:9px;letter-spacing:1.3px;color:#ffe2b3;background:#130b19eF;border:1px solid #9c542d;border-radius:10px;padding:4px 9px;box-shadow:0 0 9px #ff6b28aa}
      .overlay{position:fixed;inset:0;display:none;align-items:center;justify-content:center;padding:16px;pointer-events:auto;background:rgba(4,2,10,.12);font-family:Arial,sans-serif}
      .overlay.show{display:flex}
      .panel{width:min(470px,94vw);border:2px solid #ffae37;border-radius:23px;padding:18px 17px 17px;background:radial-gradient(ellipse at 50% 0%,#35104d 0%,#160b2c 48%,#090817 100%);box-shadow:0 0 10px #ff9d25,0 0 28px #b44aff88,inset 0 0 25px #6e1c9b55;color:#fff;position:relative}
      .head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:17px}
      .brand{display:flex;align-items:center;gap:10px;min-width:0}
      .brand img{width:48px;height:48px;border-radius:50%;object-fit:cover;border:2px solid #e9a1ff;box-shadow:0 0 12px #a84bff}
      .brand-name{font-size:15px;font-weight:800;letter-spacing:.4px;color:#f5dfff;text-shadow:0 0 9px #a94dff}
      .version{font-size:8px;color:#9d8cae;margin-top:4px;letter-spacing:1px}
      .clock{border:1px solid #20e7d0;border-radius:9px;padding:8px 10px;text-align:center;min-width:105px;background:#071c25;box-shadow:0 0 12px #00cbbb55}
      .clock small{display:block;font-size:7px;color:#4fffe7;letter-spacing:1px;margin-bottom:4px}
      .clock strong{font-size:11px;color:#b6fff5;font-variant-numeric:tabular-nums}
      .prompt{font-size:15px;font-weight:700;margin:8px 0 16px;color:#f7eaff}
      .frames{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
      .frame{height:43px;border-radius:9px;background:linear-gradient(145deg,#221338,#100c20);color:#fff;font-size:12px;font-weight:800;letter-spacing:.4px;border:1.5px solid var(--c);box-shadow:0 0 7px color-mix(in srgb,var(--c) 55%,transparent),inset 0 0 10px #ffffff0a;cursor:pointer}
      .frame:active{transform:scale(.97);background:color-mix(in srgb,var(--c) 28%,#140c22)}
      .cancel{width:100%;height:42px;margin-top:15px;border:1.5px solid #13dce4;border-radius:9px;background:#130d29;color:#ff6b84;font-size:12px;font-weight:800;letter-spacing:1px;box-shadow:0 0 10px #00dbe766;cursor:pointer}
      .signal-view{display:none;text-align:center;padding:14px 4px 6px}
      .signal-view.show{display:block}
      .signal-title{font-size:10px;color:#8efbea;letter-spacing:2px;margin-bottom:15px}
      .scan{height:5px;border-radius:9px;background:#24133a;overflow:hidden;margin:14px 0}
      .scan i{display:block;height:100%;width:0;background:linear-gradient(90deg,#04e5c4,#b44dff,#ffad35);box-shadow:0 0 12px #24f8e2;animation:scan 3.2s linear forwards}
      @keyframes scan{to{width:100%}}
      .scan-text{font-size:10px;color:#b5a7c8;letter-spacing:1px}
      .result{display:none;margin:12px auto 3px;padding:13px;border-radius:12px;background:#090b18;border:1px solid #6d5a83}
      .result.show{display:block}
      .result small{display:block;color:#a99bb9;font-size:9px;letter-spacing:2px;margin-bottom:7px}
      .direction{font-size:29px;font-weight:900;letter-spacing:2px}
      .direction.call{color:#2cff9b;text-shadow:0 0 15px #00df84}
      .direction.put{color:#ff514e;text-shadow:0 0 15px #ff3838}
      .demo-note{font-size:8px;color:#ffca72;letter-spacing:1.3px;margin-top:9px}
      .again{margin-top:13px;border:1px solid #a95cff;border-radius:8px;padding:9px 16px;background:#1b1030;color:#f2d9ff;font-weight:700;cursor:pointer}
      .close-x{position:absolute;right:11px;top:8px;border:0;background:transparent;color:#a997bd;font-size:19px;cursor:pointer}
      @media(max-width:360px){.panel{padding:14px}.frame{height:40px}.brand img{width:42px;height:42px}}
    </style>
    <div class="float-wrap">
      <button class="float-btn" aria-label="Open RA HACK"><img src="${logoUrl}" alt="RA HACK"></button>
      <div class="brand-tag">RA HACK</div>
    </div>
    <div class="overlay">
      <section class="panel">
        <button class="close-x" aria-label="Close">×</button>
        <div class="head">
          <div class="brand"><img src="${logoUrl}" alt=""><div><div class="brand-name">RA HACK</div><div class="version">DEMO VERSION</div></div></div>
          <div class="clock"><small>BD LIVE TIME</small><strong class="time">--:--:--</strong></div>
        </div>
        <div class="select-view">
          <div class="prompt">Trade time select karein</div>
          <div class="frames">
            <button class="frame" style="--c:#20d9ff" data-time="5 SEC">5 SEC</button>
            <button class="frame" style="--c:#db4cff" data-time="15 SEC">15 SEC</button>
            <button class="frame" style="--c:#ff555b" data-time="30 SEC">30 SEC</button>
            <button class="frame" style="--c:#9aff35" data-time="1 MIN">1 MIN</button>
            <button class="frame" style="--c:#25d8ff" data-time="2 MIN">2 MIN</button>
            <button class="frame" style="--c:#ad55ff" data-time="3 MIN">3 MIN</button>
          </div>
          <button class="cancel">CANCEL</button>
        </div>
        <div class="signal-view">
          <div class="signal-title">RA HACK · DEMO SIGNAL</div>
          <div class="scan"><i></i></div>
          <div class="scan-text">GENERATING DEMO RESULT...</div>
          <div class="result"><small>DEMO DIRECTION</small><div class="direction">CALL</div><div class="demo-note">SIMULATED · NOT A REAL MARKET SIGNAL</div><button class="again">BACK TO TIME FRAMES</button></div>
        </div>
      </section>
    </div>
  `;

  const $ = s => shadow.querySelector(s);
  const overlay = $(".overlay"), selectView = $(".select-view"), signalView = $(".signal-view");
  const result = $(".result"), scanText = $(".scan-text"), scan = $(".scan i");
  let timer = null, clockTimer = null;

  function updateClock(){
    $(".time").textContent = new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Dhaka",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date());
  }
  updateClock(); clockTimer = setInterval(updateClock,1000);

  function close(){overlay.classList.remove("show");}
  $(".float-btn").addEventListener("click",()=>overlay.classList.add("show"));
  $(".close-x").addEventListener("click",close);
  $(".cancel").addEventListener("click",close);
  overlay.addEventListener("click",e=>{if(e.target===overlay)close();});

  shadow.querySelectorAll(".frame").forEach(btn=>{
    btn.addEventListener("click",()=>{
      clearTimeout(timer);
      selectView.style.display="none";
      signalView.classList.add("show");
      result.classList.remove("show");
      scanText.textContent="GENERATING DEMO RESULT...";
      scan.style.animation="none"; void scan.offsetWidth; scan.style.animation="scan 3.2s linear forwards";
      const chosen=btn.dataset.time;
      scanText.textContent="SIMULATING "+chosen+" DEMO...";
      timer=setTimeout(()=>{
        const direction=Math.random()<.5?"CALL":"PUT";
        const d=$(".direction"); d.textContent=direction; d.className="direction "+direction.toLowerCase();
        result.classList.add("show"); scanText.textContent="DEMO SIMULATION COMPLETE";
      },3200);
    });
  });
  $(".again").addEventListener("click",()=>{
    clearTimeout(timer); signalView.classList.remove("show"); selectView.style.display="block"; result.classList.remove("show");
  });
  window.addEventListener("pagehide",()=>{clearTimeout(timer);clearInterval(clockTimer);},{once:true});
})();