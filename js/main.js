(function () {
  "use strict";
  var C = window.AVROK || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Social links (fallback = search) ---------- */
  var q = encodeURIComponent("AVROK Cooling System");
  function setLink(id, url, fallback) {
    var el = document.getElementById(id);
    if (el) el.href = url || fallback;
  }
  setLink("fbLink", C.facebook, "https://www.facebook.com/search/top?q=" + q);
  setLink("igLink", C.instagram, "https://www.instagram.com/explore/search/keyword/?q=" + q);
  setLink("ytLink", C.youtube, "https://www.youtube.com/results?search_query=" + q);
  if (C.googleReview) setLink("gReview", C.googleReview);

  /* ---------- WhatsApp greeting links ---------- */
  var greet = encodeURIComponent("Namaste AVROK Cooling System, mujhe AC service ke baare mein jaankari chahiye.");
  ["heroWa", "fabWa"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.href = "https://wa.me/" + C.whatsappNumber + "?text=" + greet;
  });

  /* ---------- Mobile menu ---------- */
  var burger = $("#burger"), nav = $("#nav");
  function closeNav() { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $$("#nav a").forEach(function (a) { a.addEventListener("click", closeNav); });

  /* ---------- Header shadow on scroll ---------- */
  var header = $(".header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Reveal on scroll ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    $$(".card, .steps li, .why__grid > div, .sec__head").forEach(function (el) { el.classList.add("rv"); io.observe(el); });
  }

  /* ---------- Snow effect (hero) ---------- */
  var snow = $(".snow");
  if (snow && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (var i = 0; i < 22; i++) {
      var s = document.createElement("span");
      s.textContent = "❄";
      s.style.left = Math.random() * 100 + "%";
      s.style.fontSize = (10 + Math.random() * 16) + "px";
      s.style.animationDuration = (8 + Math.random() * 10) + "s";
      s.style.animationDelay = (-Math.random() * 12) + "s";
      s.style.opacity = (0.25 + Math.random() * 0.5).toFixed(2);
      snow.appendChild(s);
    }
  }

  /* ---------- Booking ---------- */
  var form = $("#bookingForm"), err = $("#formErr"), ok = $("#formOk");
  var dateEl = $("#fDate");
  if (dateEl) {
    var t = new Date(); t.setMinutes(t.getMinutes() - t.getTimezoneOffset());
    dateEl.min = t.toISOString().slice(0, 10);
  }

  $$("[data-book]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var v = btn.getAttribute("data-book");
      var isService = btn.getAttribute("data-type") === "service";
      var sel = isService ? $("#fService") : $("#fAcType");
      if (sel) {
        for (var i = 0; i < sel.options.length; i++) {
          if (sel.options[i].text === v) { sel.selectedIndex = i; break; }
        }
      }
      $("#booking").scrollIntoView({ behavior: "smooth" });
      setTimeout(function () { var n = form.elements.name; if (n) n.focus({ preventScroll: true }); }, 600);
    });
  });

  function showErr(msg) { err.textContent = msg; err.hidden = false; ok.hidden = true; }

  function collect() {
    var f = form.elements;
    var d = {
      name: f.name.value.trim(),
      phone: f.phone.value.replace(/\D/g, ""),
      actype: f.actype.value,
      service: f.service.value,
      date: f.date.value,
      slot: f.slot.value,
      address: f.address.value.trim(),
      note: f.note.value.trim()
    };
    if (d.name.length < 2) { showErr("Kripya apna naam likhein."); f.name.focus(); return null; }
    if (!/^[6-9]\d{9}$/.test(d.phone)) { showErr("Sahi 10 digit ka mobile number daalein."); f.phone.focus(); return null; }
    if (!d.actype) { showErr("AC ka type chunein."); f.actype.focus(); return null; }
    if (!d.service) { showErr("Service chunein."); f.service.focus(); return null; }
    if (d.address.length < 6) { showErr("Poora pata likhein."); f.address.focus(); return null; }
    err.hidden = true;
    return d;
  }

  function fmtDate(s) {
    if (!s) return "Jaldi se jaldi";
    var p = s.split("-"); return p[2] + "-" + p[1] + "-" + p[0];
  }

  function buildText(d) {
    return [
      "*Naya Booking – AVROK Cooling System*",
      "",
      "Naam: " + d.name,
      "Mobile: " + d.phone,
      "AC Type: " + d.actype,
      "Service: " + d.service,
      "Tareekh: " + fmtDate(d.date),
      "Time: " + d.slot,
      "Pata: " + d.address,
      d.note ? "Note: " + d.note : ""
    ].filter(Boolean).join("\n");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = collect(); if (!d) return;
    var url = "https://wa.me/" + C.whatsappNumber + "?text=" + encodeURIComponent(buildText(d));
    var a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove();
    ok.hidden = false;
  });

  $("#mailBtn").addEventListener("click", function () {
    var d = collect(); if (!d) return;
    var url = "mailto:" + C.email +
      "?subject=" + encodeURIComponent("AC Service Booking – " + d.name) +
      "&body=" + encodeURIComponent(buildText(d).replace(/\*/g, ""));
    var m=document.createElement("a");m.href=url;document.body.appendChild(m);m.click();m.remove();
  });

  /* ---------- Phone field: digits only ---------- */
  form.elements.phone.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "").slice(0, 10);
  });

  /* ---------- Footer year ---------- */
  var yr = $("#yr"); if (yr) yr.textContent = new Date().getFullYear();
})();

/* ===== UPGRADE ===== */
(function(){
  var $=function(s){return document.querySelector(s)};
  /* 3D emblem layers */
  var rig=$("#rig3d");
  if(rig){
    var ring=document.createElement("div");ring.className="ring";ring.style.transform="translateZ(-60px)";rig.appendChild(ring);
    for(var i=12;i>=0;i--){
      var d=document.createElement("div");d.className="ly";
      d.style.transform="translateZ("+(-i*4)+"px)";
      if(i>0)d.style.filter="brightness("+Math.max(.25,.7-i*.035)+") saturate(1.2) hue-rotate(-8deg)";
      rig.appendChild(d);
    }
    var sw=document.createElement("div");sw.className="sweep";sw.style.transform="translateZ(1px)";sw.innerHTML="<i></i>";rig.appendChild(sw);
  }
  /* pointer tilt */
  var st=$("#stage3d"),tl=$("#tilt");
  if(st&&tl&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    st.addEventListener("pointermove",function(e){
      var r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      tl.style.transform="rotateY("+(x*28)+"deg) rotateX("+(-y*22)+"deg)";
    });
    st.addEventListener("pointerleave",function(){tl.style.transform="none"});
  }
  /* rotating words */
  var rw=$("#rotWord");
  if(rw){
    var words=["AC Installation","AC Repair","Gas Filling","Deep Cleaning","Annual Maintenance"],wi=0,ci=0,del=false;
    (function tick(){
      var w=words[wi];
      if(!del){ci++;if(ci>=w.length){del=true;rw.textContent=w;return setTimeout(tick,1500)}}
      else{ci--;if(ci<=0){del=false;wi=(wi+1)%words.length}}
      rw.textContent=w.slice(0,ci)||" ";
      setTimeout(tick,del?35:70);
    })();
  }
  /* scroll progress + back to top */
  var prog=$("#prog"),tt=$("#totop");
  function sp(){
    var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    if(prog)prog.style.width=(max>0?window.scrollY/max*100:0)+"%";
    if(tt)tt.classList.toggle("show",window.scrollY>600);
  }
  window.addEventListener("scroll",sp,{passive:true});sp();
  /* 3D tilt on cards */
  if(window.matchMedia("(hover:hover)").matches){
    document.querySelectorAll(".card.cat,.card.svc").forEach(function(c){
      c.addEventListener("pointermove",function(e){
        var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        c.style.transform="perspective(800px) rotateY("+(x*7)+"deg) rotateX("+(-y*7)+"deg) translateY(-6px)";
      });
      c.addEventListener("pointerleave",function(){c.style.transform=""});
    });
  }
  /* video: play when visible */
  var v=$("#promo");
  if(v&&"IntersectionObserver" in window){
    new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause();
    })},{threshold:.5}).observe(v);
  }
})();
