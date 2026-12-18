(function () {
  const cats = window.CATEGORIES;
  const projects = window.PROJECTS;
  const tabsEl = document.getElementById("tabs");
  const barEl = document.getElementById("catbar");
  const sectionsEl = document.getElementById("sections");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let activeCat = cats[0].id;

  /* ---------- tabs (big ones under "about") + compact bar that follows you while scrolling ---------- */
  cats.forEach((c) => {
    const b = document.createElement("button");
    b.className = "tab";
    b.type = "button";
    b.dataset.cat = c.id;
    b.innerHTML = `<span class="tab__num">${c.num}</span><span class="tab__label">${c.label}</span>`;
    b.addEventListener("click", () => goToCategory(c.id));
    tabsEl.appendChild(b);

    const pill = document.createElement("button");
    pill.className = "pill";
    pill.type = "button";
    pill.dataset.cat = c.id;
    pill.innerHTML = `<span>${c.num}</span> ${c.label}`;
    pill.addEventListener("click", () => goToCategory(c.id));
    barEl.appendChild(pill);
  });

  // mark a category as the current one (big tab grows, pill fills)
  function selectCategory(id) {
    if (id === activeCat && tabsEl.querySelector("[aria-current]")) return;
    activeCat = id;
    document.querySelectorAll(".tab, .pill").forEach((t) => {
      const on = t.dataset.cat === id;
      if (on) t.setAttribute("aria-current", "true");
      else t.removeAttribute("aria-current");
      if (on && t.classList.contains("pill") && barEl.classList.contains("is-visible")) {
        barEl.scrollTo({ left: t.offsetLeft - barEl.clientWidth / 2 + t.offsetWidth / 2, behavior: "smooth" });
      }
    });
  }

  function goToCategory(id) {
    selectCategory(id);
    document.getElementById("cat-" + id).scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    history.replaceState(null, "", "#work/" + id);
  }

  /* ---------- all categories, one after another ---------- */
  cats.forEach((c) => {
    const sec = document.createElement("section");
    sec.className = "cat";
    sec.id = "cat-" + c.id;
    sec.dataset.cat = c.id;
    sec.innerHTML = `<h2 class="cat__title reveal"><span class="cat__num">${c.num}</span>${c.label}</h2><div class="grid"></div>`;
    const grid = sec.querySelector(".grid");
    projects
      .filter((p) => p.category === c.id)
      .forEach((p, i) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "card reveal";
        card.style.transitionDelay = (i % 3) * 80 + "ms";
        card.innerHTML = `
          <div class="card__media"><img src="${p.cover}" alt="${p.title}" loading="lazy"></div>
          <h3 class="card__title">${p.title}</h3>
          <p class="card__tag">${p.tag}</p>`;
        card.addEventListener("click", () => openModal(projects.indexOf(p)));
        if (!reduceMotion) addTilt(card.querySelector(".card__media"));
        grid.appendChild(card);
      });
    sectionsEl.appendChild(sec);
  });

  // highlight the category you're scrolling through
  const spy = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.isIntersecting && selectCategory(en.target.dataset.cat)),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  document.querySelectorAll(".cat").forEach((el) => spy.observe(el));

  // show the compact bar once the big tabs are scrolled past, while still inside the work section
  let tabsVisible = true, workVisible = false;
  const updateBar = () => barEl.classList.toggle("is-visible", !tabsVisible && workVisible);
  new IntersectionObserver(([en]) => {
    tabsVisible = en.isIntersecting || en.boundingClientRect.top > 0;
    updateBar();
  }).observe(tabsEl);
  new IntersectionObserver(([en]) => {
    workVisible = en.isIntersecting;
    updateBar();
  }, { rootMargin: "-120px 0px -40% 0px" }).observe(sectionsEl);
  selectCategory(activeCat);

  function addTilt(el) {
    el.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });
    el.addEventListener("pointerleave", () => (el.style.transform = ""));
  }

  /* ---------- modal ---------- */
  const modal = document.getElementById("modal");
  const img = document.getElementById("modal-img");
  const dots = document.getElementById("dots");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  let current = null; // project index in PROJECTS
  let imgIndex = 0;
  let lastFocus = null;

  function openModal(index) {
    current = index;
    imgIndex = 0;
    const p = projects[index];
    const cat = cats.find((c) => c.id === p.category);
    document.getElementById("modal-cat").textContent = `${cat.num} · ${cat.label}`;
    document.getElementById("modal-title").textContent = p.title;
    document.getElementById("modal-blocks").innerHTML = p.blocks
      .map(
        (b) => `<div class="block">
          ${b.title && b.title !== p.title ? `<h4>${b.title}</h4>` : ""}
          ${b.meta ? `<p class="meta">${b.meta}</p>` : ""}
          ${b.text.map((t) => `<p>${t}</p>`).join("")}
        </div>`
      )
      .join("");
    if (!modal.classList.contains("is-open")) {
      lastFocus = document.activeElement;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      modal.querySelector(".modal__close").focus({ preventScroll: true });
    }
    buildSlides(index, 0);
    modal.querySelector(".modal__info").scrollTop = 0;
    history.replaceState(null, "", "#project/" + slug(p.title));
  }

  function closeModal() {
    modal.classList.remove("is-open", "is-zoomed");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    history.replaceState(null, "", "#work/" + activeCat);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  /*
   * Slides: every image is one slide, except panoramas ({ src, panorama: true }),
   * which are shown at full height and cut into as many panels as needed.
   */
  let slides = [];
  const pano = document.getElementById("modal-pano");
  const sizeCache = {};

  function imageSize(src) {
    if (sizeCache[src]) return Promise.resolve(sizeCache[src]);
    return new Promise((res) => {
      const im = new Image();
      im.onload = () => res((sizeCache[src] = { w: im.naturalWidth, h: im.naturalHeight }));
      im.onerror = () => res({ w: 1, h: 1 });
      im.src = src;
    });
  }

  async function buildSlides(index, startAt) {
    const items = projects[index].images.map((it) => (typeof it === "string" ? { src: it } : it));
    const g = img.getBoundingClientRect(); // the image box inside the gallery
    const box = { w: g.width - 56, h: g.height - 72 }; // minus the image padding
    const out = [];
    for (const it of items) {
      if (!it.panorama) { out.push({ src: it.src }); continue; }
      const { w, h } = await imageSize(it.src);
      const parts = Math.max(1, Math.ceil((w / h) / (box.w / box.h) - 0.15));
      for (let k = 0; k < parts; k++) out.push({ src: it.src, part: k, parts });
    }
    if (index !== current) return; // user moved on while loading
    slides = out;
    const multi = slides.length > 1;
    prevBtn.hidden = nextBtn.hidden = !multi;
    dots.innerHTML = multi
      ? slides.map((_, i) => `<button type="button" aria-label="image ${i + 1}" data-i="${i}"></button>`).join("")
      : "";
    showImage(Math.min(startAt, slides.length - 1), true);
  }

  function showImage(i, instant) {
    if (!slides.length) return;
    imgIndex = (i + slides.length) % slides.length;
    const s = slides[imgIndex];
    const isPano = s.parts !== undefined;
    const label = `${projects[current].title} – image ${imgIndex + 1}`;
    const samePicture = isPano && pano.dataset.src === s.src && !pano.hidden;
    const apply = () => {
      img.hidden = isPano;
      pano.hidden = !isPano;
      if (isPano) {
        pano.style.backgroundImage = `url("${s.src}")`;
        pano.dataset.src = s.src;
        pano.setAttribute("aria-label", label);
        pano.style.backgroundPositionX = s.parts > 1 ? (s.part / (s.parts - 1)) * 100 + "%" : "50%";
      } else {
        img.src = s.src;
        img.alt = label;
      }
      img.classList.remove("is-swapping");
      pano.classList.remove("is-swapping");
    };
    if (instant || reduceMotion || samePicture) apply(); // panels of one panorama glide instead of fading
    else {
      img.classList.add("is-swapping");
      pano.classList.add("is-swapping");
      setTimeout(apply, 200);
    }
    dots.querySelectorAll("button").forEach((d, n) => d.classList.toggle("is-active", n === imgIndex));
  }

  // panel count depends on the gallery size, so recount when it changes
  let resizeTimer;
  function refit() {
    if (!modal.classList.contains("is-open")) return;
    if (!projects[current].images.some((it) => it.panorama)) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => buildSlides(current, 0), 150);
  }
  window.addEventListener("resize", refit);

  function stepProject(dir) {
    const list = projects;
    const next = (current + dir + list.length) % list.length;
    if (projects[next].category !== activeCat) document.getElementById("cat-" + projects[next].category).scrollIntoView();
    openModal(next);
  }

  const toggleZoom = () => {
    modal.classList.toggle("is-zoomed");
    refit();
  };
  img.addEventListener("click", toggleZoom);
  pano.addEventListener("click", toggleZoom);
  document.getElementById("zoom").addEventListener("click", toggleZoom);
  prevBtn.addEventListener("click", () => showImage(imgIndex - 1));
  nextBtn.addEventListener("click", () => showImage(imgIndex + 1));
  dots.addEventListener("click", (e) => {
    if (e.target.dataset.i) showImage(+e.target.dataset.i);
  });
  document.getElementById("prev-project").addEventListener("click", () => stepProject(-1));
  document.getElementById("next-project").addEventListener("click", () => stepProject(1));
  modal.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", closeModal));

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") modal.classList.contains("is-zoomed") ? toggleZoom() : closeModal();
    if (e.key === "ArrowRight") showImage(imgIndex + 1);
    if (e.key === "ArrowLeft") showImage(imgIndex - 1);
  });

  // swipe between images on touch screens
  let touchX = null;
  const gallery = modal.querySelector(".modal__gallery");
  gallery.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
  gallery.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40 && slides.length > 1) showImage(imgIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  function slug(s) {
    return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  /* ---------- deep links: #work/poster or #project/poster-1-0 ---------- */
  function fromHash() {
    const [kind, id] = location.hash.slice(1).split("/");
    if (kind === "work" && cats.some((c) => c.id === id)) {
      selectCategory(id);
      document.getElementById("cat-" + id).scrollIntoView();
    } else if (kind === "project") {
      const i = projects.findIndex((p) => slug(p.title) === id);
      if (i >= 0) {
        document.getElementById("cat-" + projects[i].category).scrollIntoView();
        openModal(i);
      }
    }
  }
  fromHash();
  window.addEventListener("hashchange", () => location.hash.includes("/") && fromHash());

  /* ---------- scroll reveal ---------- */
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      }),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- copy email ---------- */
  document.querySelectorAll(".copy").forEach((btn) =>
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = "copied!";
        btn.classList.add("is-done");
        setTimeout(() => {
          btn.textContent = "copy";
          btn.classList.remove("is-done");
        }, 1600);
      } catch (_) {
        location.href = "mailto:" + btn.dataset.copy;
      }
    })
  );
})();
