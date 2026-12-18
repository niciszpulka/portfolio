(function () {
  const cats = window.CATEGORIES;
  const projects = window.PROJECTS;
  const tabsEl = document.getElementById("tabs");
  const gridEl = document.getElementById("grid");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let activeCat = cats[0].id;

  /* ---------- tabs ---------- */
  cats.forEach((c) => {
    const b = document.createElement("button");
    b.className = "tab";
    b.type = "button";
    b.setAttribute("role", "tab");
    b.dataset.cat = c.id;
    b.innerHTML = `<span class="tab__num">${c.num}</span><span class="tab__label">${c.label}</span>`;
    b.addEventListener("click", () => selectCategory(c.id, true));
    tabsEl.appendChild(b);
  });

  function selectCategory(id, fromClick) {
    activeCat = id;
    tabsEl.querySelectorAll(".tab").forEach((t) => {
      const on = t.dataset.cat === id;
      t.setAttribute("aria-selected", on);
      if (on && fromClick) t.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    });
    renderGrid();
    if (fromClick) history.replaceState(null, "", "#work/" + id);
  }

  /* ---------- grid ---------- */
  function visibleProjects() {
    return projects.filter((p) => p.category === activeCat);
  }

  function renderGrid() {
    gridEl.innerHTML = "";
    visibleProjects().forEach((p, i) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "card";
      card.style.animationDelay = i * 70 + "ms";
      card.innerHTML = `
        <div class="card__media"><img src="${p.cover}" alt="${p.title}" loading="lazy"></div>
        <h3 class="card__title">${p.title}</h3>
        <p class="card__tag">${p.tag}</p>`;
      card.addEventListener("click", () => openModal(projects.indexOf(p)));
      if (!reduceMotion) addTilt(card.querySelector(".card__media"));
      gridEl.appendChild(card);
    });
  }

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
    const multi = p.images.length > 1;
    prevBtn.hidden = nextBtn.hidden = !multi;
    dots.innerHTML = multi
      ? p.images.map((_, i) => `<button type="button" aria-label="image ${i + 1}" data-i="${i}"></button>`).join("")
      : "";
    showImage(0, true);
    if (!modal.classList.contains("is-open")) {
      lastFocus = document.activeElement;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      modal.querySelector(".modal__close").focus({ preventScroll: true });
    }
    modal.querySelector(".modal__info").scrollTop = 0;
    history.replaceState(null, "", "#project/" + slug(p.title));
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    history.replaceState(null, "", "#work/" + activeCat);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  function showImage(i, instant) {
    const imgs = projects[current].images;
    imgIndex = (i + imgs.length) % imgs.length;
    const apply = () => {
      img.src = imgs[imgIndex];
      img.alt = `${projects[current].title} – image ${imgIndex + 1}`;
      img.classList.remove("is-swapping");
    };
    if (instant || reduceMotion) apply();
    else {
      img.classList.add("is-swapping");
      setTimeout(apply, 200);
    }
    dots.querySelectorAll("button").forEach((d, n) => d.classList.toggle("is-active", n === imgIndex));
  }

  function stepProject(dir) {
    const list = projects;
    const next = (current + dir + list.length) % list.length;
    if (projects[next].category !== activeCat) selectCategory(projects[next].category);
    openModal(next);
  }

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
    if (e.key === "Escape") closeModal();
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
    if (Math.abs(dx) > 40 && projects[current].images.length > 1) showImage(imgIndex + (dx < 0 ? 1 : -1));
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
      document.getElementById("work").scrollIntoView();
    }
    else if (kind === "project") {
      const i = projects.findIndex((p) => slug(p.title) === id);
      if (i >= 0) {
        selectCategory(projects[i].category);
        openModal(i);
        return;
      }
      selectCategory(activeCat);
    } else selectCategory(activeCat);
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
