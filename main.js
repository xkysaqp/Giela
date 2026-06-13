// Footer email copy system

document.addEventListener("DOMContentLoaded", () => {
  const footerEmail = document.getElementById("footerEmail");
  const footerAlert = document.getElementById("footerAlert");

  if (footerEmail && footerAlert) {
    footerEmail.addEventListener("click", () => {
      navigator.clipboard.writeText(footerEmail.innerText).then(() => {
        footerAlert.style.opacity = "0.8";

        setTimeout(() => {
          footerAlert.style.opacity = "0";
        }, 2000);
      });
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const emailText = document.getElementById("copyEmail");
  const alertBox = document.getElementById("copyAlert");

  if (emailText && copyAlert) {
    emailText.addEventListener("click", () => {
      navigator.clipboard.writeText(emailText.innerText).then(() => {
        copyAlert.style.opacity = "0.8";

        setTimeout(() => {
          footerAlert.style.opacity = "0";
        }, 2000);
      });
    });
  }
});

const canvas = document.getElementById("snow");
if (canvas) {
  const ctx = canvas.getContext("2d");

let w = canvas.width = window.innerWidth;
let h = canvas.height = window.innerHeight;

let particles = [];

for (let i = 0; i < 80; i++) {
  particles.push({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2,
    d: Math.random() * 1
  });
}

function drawSnow() {
  ctx.clearRect(0, 0, w, h);

// ctx.fillStyle = "rgba(255,255,255,0.4)"; //
  ctx.fillStyle = "rgba(255, 0, 0, 0.4)";
  ctx.beginPath();

  for (let p of particles) {
    ctx.moveTo(p.x, p.y);
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, true);
  }

  ctx.fill();
  moveSnow();
}

function moveSnow() {
  for (let p of particles) {
    p.y += p.d;
    if (p.y > h) {
      p.y = 0;
      p.x = Math.random() * w;
    }
  }
}

setInterval(drawSnow, 30);

window.addEventListener("resize", () => {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
});
}

// Hamburger menu toggle (mobile)

document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }
});

document.addEventListener("click", (e) => {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  if (!hamburger || !navMenu) return;

  // se o menu estiver aberto
  if (navMenu.classList.contains("active")) {

    // se clicou fora do menu e fora do botão
    if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
      navMenu.classList.remove("active");
    }
  }
});

// ============================
// Custom Cursor System
// ============================

document.addEventListener("DOMContentLoaded", () => {

  const cursor = document.getElementById("customCursor");

  // Only run if cursor exists (desktop)
  if (!cursor) return;

  // Follow mouse
  document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  });

  // Glow on hover links/buttons
  document.querySelectorAll("a, button").forEach((el) => {

    el.addEventListener("mouseenter", () => {
      cursor.classList.add("active");
    });

    el.addEventListener("mouseleave", () => {
      cursor.classList.remove("active");
    });

  });

  // Click animation
  document.addEventListener("mousedown", () => {
    cursor.classList.add("click");
  });

  document.addEventListener("mouseup", () => {
    cursor.classList.remove("click");
  });

});


// ===== ARCHIVES JSON VIEWER (FINAL) =====
(function(){
  const ready = (fn)=> (document.readyState === "loading")
    ? document.addEventListener("DOMContentLoaded", fn)
    : fn();

  const toastEl = ()=> document.getElementById("toast");
  const showToast = (msg)=>{
    const t = toastEl();
    if(!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(()=>t.classList.remove("show"), 1600);
  };

  const copyToClipboard = async (text)=>{
    try{
      if(navigator.clipboard?.writeText){
        await navigator.clipboard.writeText(text);
        return true;
      }
    }catch(_){}
    try{
      const ta=document.createElement("textarea");
      ta.value=text;
      ta.style.position="fixed";
      ta.style.opacity="0";
      document.body.appendChild(ta);
      ta.select();
      const ok=document.execCommand("copy");
      ta.remove();
      return ok;
    }catch(_){ return false; }
  };

  const canShare = ()=> typeof navigator !== "undefined" && typeof navigator.share === "function";
  const isMobile = ()=> window.matchMedia && window.matchMedia("(max-width: 768px)").matches;

  ready(async ()=>{
    const gallery = document.getElementById("gallery");
    if(!gallery) return;

    const lightbox = document.getElementById("lightbox");
    const lbImg = document.getElementById("lbImg");
    const lbVideo = document.getElementById("lbVideo");
    const lbClose = document.getElementById("lbClose");
    const lbPrev = document.getElementById("lbPrev");
    const lbNext = document.getElementById("lbNext");
    const lbCounter = document.getElementById("lbCounter");
    const lbDownload = document.getElementById("lbDownload");
    const lbShare = document.getElementById("lbShare");
    const lbLoader = document.getElementById("lbLoader");

    let items = [];
    let idx = 0;
    let currentURL = "";

    const setMode = (mode)=>{
      lbImg.classList.remove("show");
      lbVideo.classList.remove("show");
      if(mode === "image") lbImg.classList.add("show");
      if(mode === "video") lbVideo.classList.add("show");
    };

    const loaderOn = ()=> lbLoader && lbLoader.classList.add("show");
    const loaderOff = ()=> lbLoader && lbLoader.classList.remove("show");

    const openAt = (i)=>{
      if(!items.length) return;
      idx = (i + items.length) % items.length;
      const el = items[idx];
      const type = el.dataset.type || "image";

      // reset
      loaderOn();
      lbVideo.pause();
      lbVideo.removeAttribute("src");
      lbVideo.load();
      lbImg.src = "";

      if(type === "video"){
        setMode("video");
        const src = el.dataset.src || "";
        currentURL = src;

        // poster from background-image if any
        try{
          const bg = el.style.backgroundImage || "";
          if(bg.startsWith("url(")){
            const poster = bg.slice(5,-2);
            if(poster) lbVideo.setAttribute("poster", poster);
          }
        }catch(_){}

        // load
        lbVideo.onerror = ()=>{ loaderOff(); showToast("video indisponível"); };
        lbVideo.onloadeddata = loaderOff;
        lbVideo.oncanplay = loaderOff;
        lbVideo.src = src;
        lbVideo.load();
        // autoplay may be blocked; user can press play
        requestAnimationFrame(()=> lbVideo.play().catch(()=>{}));
      } else {
        setMode("image");

        // show thumb instantly, preload full in background
        const thumb = el.getAttribute("src") || el.dataset.full || "";
        const full  = el.dataset.full || thumb;
        currentURL = full;

        lbImg.src = thumb;

        const pre = new Image();
        pre.onload = async ()=>{
          lbImg.src = full;
          try{ if(lbImg.decode) await lbImg.decode(); }catch(_){}
          loaderOff();
        };
        pre.onerror = loaderOff;
        pre.src = full;

        // safety
        clearTimeout(openAt._t);
        openAt._t = setTimeout(loaderOff, 3000);
      }

      if(lbCounter) lbCounter.textContent = `${idx+1} / ${items.length}`;
      if(lbShare) lbShare.textContent = (isMobile() && canShare() && window.isSecureContext) ? "share" : "copy";

      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden","false");
      document.body.style.overflow = "hidden";
    };

    const close = ()=>{
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden","true");
      document.body.style.overflow = "";
      loaderOff();
      lbImg.src = "";
      lbVideo.pause();
      lbVideo.removeAttribute("src");
      lbVideo.load();
    };

    const prev = ()=> openAt(idx-1);
    const next = ()=> openAt(idx+1);

    // Single open handler: pointerup capture (prevents double-event mess)
    const openFromEvent = (e)=>{
      const t = e.target?.closest?.(".thumb");
      if(!t || !gallery.contains(t)) return;
      e.preventDefault();
      items = Array.from(gallery.querySelectorAll(".thumb"));
      openAt(items.indexOf(t));
    };
    document.addEventListener("pointerup", openFromEvent, true);

    // overlay close/outside click
    lightbox.addEventListener("click", (e)=>{ if(e.target === lightbox) close(); });
    lbClose?.addEventListener("click", close);
    lbPrev?.addEventListener("click", prev);
    lbNext?.addEventListener("click", next);

    document.addEventListener("keydown", (e)=>{
      if(!lightbox.classList.contains("open")) return;
      if(e.key === "Escape") close();
      if(e.key === "ArrowLeft") prev();
      if(e.key === "ArrowRight") next();
    });

    // download button
    lbDownload?.addEventListener("click", async ()=>{
      if(!currentURL) return;
      try{
        const res = await fetch(currentURL, { mode:"cors" });
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "archive";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(()=>URL.revokeObjectURL(url), 2500);
        showToast("download");
      }catch(_){
        window.open(currentURL, "_blank", "noopener,noreferrer");
        showToast("download");
      }
    });

    // share/copy button
    lbShare?.addEventListener("click", async ()=>{
      if(!currentURL) return;

      if(isMobile() && canShare() && window.isSecureContext){
        try{ await navigator.share({ title:"archive lilgiela33", url: currentURL }); return; }catch(_){}
      }

      const ok = await copyToClipboard(currentURL);
      showToast(ok ? "copiado" : "copie o link");
      if(!ok){
        try{ window.prompt("Copie o link:", currentURL); }catch(_){}
      }
    });

    // Build gallery from JSON
    const build = (arr)=>{
      gallery.innerHTML = "";
      arr.forEach((item, n)=>{
        if(!item) return;

        if(item.type === "video"){
          if(!item.thumb || !item.src) return;
          const d = document.createElement("div");
          d.className = "thumb video";
          d.dataset.type = "video";
          d.dataset.src = item.src;
          d.style.backgroundImage = `url('${item.thumb}')`;
          d.title = item.title || "";

          const icon = document.createElement("span");
          icon.className = "play-icon";
          icon.textContent = "▶";
          d.appendChild(icon);
          gallery.appendChild(d);
        } else {
          if(!item.thumb) return;
          const img = document.createElement("img");
          img.className = "thumb thumb-img";
          img.loading = "lazy";
          img.alt = item.title || `archive ${n+1}`;
          img.src = item.thumb;
          img.dataset.type = "image";
          img.dataset.full = item.full || item.thumb;
          gallery.appendChild(img);
        }
      });

      items = Array.from(gallery.querySelectorAll(".thumb"));
      if(lbCounter) lbCounter.textContent = items.length ? `1 / ${items.length}` : "0 / 0";
    };

    try{
      const res = await fetch("archives.json", { cache:"no-store" });
      const data = await res.json();
      build(Array.isArray(data) ? data : []);
    }catch(err){
      console.warn("archives.json error", err);
      showToast("error");
    }
  });
})();
