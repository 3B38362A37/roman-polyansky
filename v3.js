(() => {
  const i18n = {
    en: {
      "nav.games": "Cartridges",
      "nav.skills": "Skill Tree",
      "nav.xp": "XP Log",
      "nav.contact": "Co-Op",
      "nav.cta": "START CHAT",
      "hero.badge": "READY FOR PLAYER ONE - TASHKENT / REMOTE",
      "hero.role": "Lead Game Designer & Product Manager",
      "hero.copy": "6+ years building core loops, F2P economies, combat math, and shipping vertical slices & live Google Play titles with teams up to 24 people.",
      "hero.tg": "Telegram @P01000",
      "hero.email": "Copy Email",
      "mode.loop": "Loop",
      "mode.econ": "Economy",
      "mode.prod": "Delivery",
      "s.exp": "Years Gamedev",
      "s.live": "Google Play Live",
      "s.team": "Max Team Size",
      "s.ai": "AI Prototype Time",
      "games.title": "Shipped Games & Playable Demos",
      "games.inspect": "INSPECT",
      "games.demo": "WEB DEMO",
      "ma2.genre": "Mech Grid Auto-Battler",
      "ma2.desc": "7x5 spatial inventory tactics, energy & heat limits, weapon synergies, and 15-battle expeditions.",
      "kh.genre": "Roguelite Deckbuilder",
      "kh.desc": "Card combo auto-battles with timed parry skill checks, companion buffs, and village meta loop.",
      "oz.genre": "Tactical Squad Survival",
      "oz.desc": "5x7 tactical unit merge defense, wave buff drafting, and escalating enemy pressure curves.",
      "sub.vrTitle": "VR Knight Combat Vertical Slice",
      "sub.vrDesc": "Physics melee loop, ranked system & AI spec pipeline (-30% time).",
      "sub.panoTitle": "Mobile F2P Online (1M+ Users)",
      "sub.panoDesc": "Hero abilities, combat math rebalance & D1/D7 retention uplift.",
      "sub.indieTitle": "VR Free-Roam & Top-Down Action",
      "sub.indieDesc": "AI state machines, 3-level vertical slice & playtest loops.",
      "skills.title": "Character Attributes",
      "f.all": "All",
      "f.gd": "Game Design",
      "f.pm": "Production",
      "f.ai": "AI & Stack",
      "sk.1": "Core & Meta Loop Design",
      "sk.2": "F2P Economy, Balance & RTP Math",
      "sk.3": "Retention (D1/D7/D30) & FTUE Funnels",
      "sk.4": "Vertical Slice Delivery & Scope Control",
      "sk.5": "Scrum / Agile & RICE Prioritization (20+ Team)",
      "sk.6": "GenAI / LLM Asset & Spec Pipelines",
      "sk.7": "Jira, Notion, Figma, Miro, Unity Workflow",
      "sk.8": "GDDs, Feature Specs & Wireframes",
      "xp.title": "Career Progression",
      "exp.qaymaqRole": "Founder & Lead Game Designer - Qaymaq Games",
      "exp.qaymaqDesc": "IT Park resident studio. Shipped 3 games to Google Play, built F2P economy & IAA/IAP monetization.",
      "exp.ucaRole": "Senior PM - Uzbekistan Creative Association",
      "exp.ucaDesc": "Managed 5 parallel games across 4 teams (20-24 people). Built Scrum and RICE scoring from zero.",
      "exp.vrRole": "Product / Project Manager - VR Satobato Games",
      "exp.vrDesc": "Delivered VR knight combat vertical slice and cut prototyping cycle by 30% via GenAI tools.",
      "exp.panoRole": "Game Designer - Panoramik Games Ltd",
      "exp.panoDesc": "Owned combat abilities, F2P balance, and FTUE funnels on a live mobile game (D1/D7 uplift).",
      "exp.earlyRole": "Game Designer - Another World & Indie",
      "exp.earlyDesc": "Shipped VR free-roam shooter MVP and a 3-level top-down action vertical slice.",
      "coop.title": "Ready to Join Your Party",
      "coop.desc": "Senior Game Designer, Lead Game Designer, or Product Manager. Remote or relocation from Tashkent.",
      "modal.loop": "Core Loop",
      "modal.focus": "Design & Product Focus"
    },
    ru: {
      "nav.games": "Игры",
      "nav.skills": "Скиллы",
      "nav.xp": "Опыт",
      "nav.contact": "Контакты",
      "nav.cta": "НАПИСАТЬ",
      "hero.badge": "ГОТОВ К СТАРТУ - ТАШКЕНТ / УДАЛЕНКА",
      "hero.role": "Lead Game Designer & Product Manager",
      "hero.copy": "6+ лет в геймдеве: кор-лупы, F2P-экономика, математика боя, доведение концептов до вертикальных срезов и релизов в Google Play (команды до 24 чел).",
      "hero.tg": "Telegram @P01000",
      "hero.email": "Скопировать Email",
      "mode.loop": "Цикл",
      "mode.econ": "Экономика",
      "mode.prod": "Продакшн",
      "s.exp": "Лет в геймдеве",
      "s.live": "Игр в Google Play",
      "s.team": "Макс. команда",
      "s.ai": "Ускорение (AI)",
      "games.title": "Выпущенные игры и демо",
      "games.inspect": "РАЗБОР",
      "games.demo": "ВЕБ-ДЕМО",
      "ma2.genre": "Тактический мех-автобатлер",
      "ma2.desc": "Инвентарь 7x5, баланс энергии и перегрева, синергия модулей и экспедиции из 15 боев.",
      "kh.genre": "Рогалик-декбилдер",
      "kh.desc": "Карточный автобой с тайминговым парированием, баффами хомяка и восстановлением деревни.",
      "oz.genre": "Тактический сурвайвал",
      "oz.desc": "Мердж героев на сетке 5x7, выбор баффов между волнами и кривая сложности кампании.",
      "sub.vrTitle": "Рыцарский VR-экшен (Vertical Slice)",
      "sub.vrDesc": "Физическая боевка, рейтинговая система и AI-пайплайн (-30% сроков).",
      "sub.panoTitle": "Мобильная F2P онлайн-игра (1M+)",
      "sub.panoDesc": "Способности героев, баланс математики и рост удержания D1/D7.",
      "sub.indieTitle": "VR Free-Roam и Top-Down экшен",
      "sub.indieDesc": "AI противников, вертикальный срез на 3 уровня и плейтесты.",
      "skills.title": "Прокачка и навыки",
      "f.all": "Все",
      "f.gd": "Геймдизайн",
      "f.pm": "Продакшн",
      "f.ai": "AI и стек",
      "sk.1": "Проектирование Core и Meta циклов",
      "sk.2": "F2P-экономика, баланс и математика RTP",
      "sk.3": "Retention (D1/D7/D30) и воронки FTUE",
      "sk.4": "Vertical Slice подход и контроль скоупа",
      "sk.5": "Scrum / Agile и RICE приоритизация (20+ чел)",
      "sk.6": "Пайплайны на базе GenAI / LLM",
      "sk.7": "Jira, Notion, Figma, Miro, пайплайн Unity",
      "sk.8": "GDD, фича-спеки и прототипирование UX",
      "xp.title": "Опыт работы",
      "exp.qaymaqRole": "Founder & Lead Game Designer - Qaymaq Games",
      "exp.qaymaqDesc": "Студия-резидент IT Park. Выпущено 3 игры в Google Play, F2P-экономика и IAA/IAP монетизация.",
      "exp.ucaRole": "Senior PM - Uzbekistan Creative Association",
      "exp.ucaDesc": "5 параллельных игр и 4 команды (20-24 чел). Постановка Scrum и RICE с нуля.",
      "exp.vrRole": "Product / Project Manager - VR Satobato Games",
      "exp.vrDesc": "Сдача вертикального среза VR-боевки и ускорение прототипирования на 30% через GenAI.",
      "exp.panoRole": "Game Designer - Panoramik Games Ltd",
      "exp.panoDesc": "Способности, боевая математика и FTUE в мобильной онлайн-игре (рост D1/D7).",
      "exp.earlyRole": "Game Designer - Another World & Indie",
      "exp.earlyDesc": "Играбельный VR-шутер MVP и 3-уровневый топ-даун экшен.",
      "coop.title": "Готов усилить вашу команду",
      "coop.desc": "Senior Game Designer, Lead Game Designer или Product Manager. Удаленка или релокация из Ташкента.",
      "modal.loop": "Основной цикл (Core Loop)",
      "modal.focus": "Фокус в геймдизайне и продукте"
    }
  };

  const loopModes = {
    loop: {
      en: [
        { k: "01. HOOK", t: "Core Action", d: "Tactile 30-sec decision loop & clarity" },
        { k: "02. DRAFT", t: "Synergy Build", d: "Cards, grids & build variety" },
        { k: "03. META", t: "Long Retention", d: "Town/mech upgrades & seasonal goals" }
      ],
      ru: [
        { k: "01. ХУК", t: "Кор-действие", d: "Читаемый 30-сек цикл и фидбек" },
        { k: "02. БИЛД", t: "Синергии", d: "Карты, сетки и вариативность сборок" },
        { k: "03. МЕТА", t: "Ретеншн", d: "Прокачка базы/мехов и сезонные цели" }
      ]
    },
    econ: {
      en: [
        { k: "01. FAUCET", t: "Reward Pacing", d: "Controlled soft/hard currency flow" },
        { k: "02. SINK", t: "Upgrade Tension", d: "Meaningful wear & merge sinks" },
        { k: "03. MONETIZE", t: "Hybrid IAA/IAP", d: "Non-intrusive rewarded & value packs" }
      ],
      ru: [
        { k: "01. ПРИТОК", t: "Темп наград", d: "Управляемый поток софт/хард валюты" },
        { k: "02. СТОК", t: "Точки трат", d: "Апгрейды, мердж и износ модулей" },
        { k: "03. ВЫРУЧКА", t: "Гибрид IAA/IAP", d: "Нативный Rewarded и ценные офферы" }
      ]
    },
    prod: {
      en: [
        { k: "01. SLICE", t: "Playable MVP", d: "Validate fun before full production" },
        { k: "02. SPRINT", t: "RICE & Scrum", d: "Zero feature creep, clear DoD" },
        { k: "03. AI PIPE", t: "-30% Cycle", d: "LLM specs & automated test loops" }
      ],
      ru: [
        { k: "01. СРЕЗ", t: "Играбельный MVP", d: "Проверка фана до фулл-продакшна" },
        { k: "02. СПРИНТ", t: "RICE и Scrum", d: "Защита от фичекрипа и четкий DoD" },
        { k: "03. AI СТЕК", t: "-30% сроков", d: "LLM-спеки и автотесты баланса" }
      ]
    }
  };

  const games = {
    ma2: {
      tag: "SLOT 01 // MECH AUTO-BATTLER",
      title: "Modular Arena 2",
      genre: { en: "Tactical Mech Auto-Battler", ru: "Тактический мех-автобатлер" },
      loop: {
        en: "Assemble mech on 7x5 grid -> Balance energy & weapon synergy -> Auto-battle -> Loot & merge -> 15-battle expedition.",
        ru: "Сборка меха в сетке 7x5 -> Баланс энергии и синергий -> Автобой -> Апгрейд деталей -> Экспедиция из 15 боев."
      },
      bullets: {
        en: ["Spatial inventory combat math (7x5 grid, heat, energy limits).", "15-battle expedition curve and 7 mech archetypes.", "Hybrid IAA/IAP monetization and analytics."],
        ru: ["Математика пространственного инвентаря (сетка 7x5, перегрев, энергия).", "Кривая прогрессии на 15 боев и 7 архетипов мехов.", "Гибридная монетизация IAA/IAP и аналитика."]
      },
      images: ["assets/games/ma2_en_01.webp", "assets/games/ma2_en_02.webp", "assets/games/ma2_en_06.webp"],
      links: [
        { label: { en: "Google Play", ru: "Google Play" }, url: "https://play.google.com/store/apps/details?id=com.qaymaqgames.modulararena2", primary: true },
        { label: { en: "Game Page", ru: "Страница игры" }, url: "https://www.qaymaqgames.com/modular-arena-2", primary: false }
      ]
    },
    kh: {
      tag: "SLOT 02 // ROGUELITE DECKBUILDER",
      title: "The Knight and the Hamster",
      genre: { en: "Action Roguelite Deckbuilder", ru: "Экшен-рогалик декбилдер" },
      loop: {
        en: "Auto-combat + timed parry -> Draft synergy cards -> Boss every 5 waves -> Rebuild village -> Upgrade hero & hamster.",
        ru: "Автобой + тайминг блока -> Драфт синергий -> Босс каждые 5 волн -> Восстановление деревни -> Прокачка героя."
      },
      bullets: {
        en: ["Auto-battle pacing blended with active parry timing.", "Card pool synergy & seasonal boss balance.", "Village restoration meta driving D7/D30 retention."],
        ru: ["Темп автобоя в связке с активным парированием.", "Баланс пула карт и сезонных боссов.", "Мета восстановления деревни для удержания игроков."]
      },
      images: ["assets/games/kh2_en_02.webp", "assets/games/kh2_en_01.webp", "assets/games/kh2_en_03.webp"],
      links: [
        { label: { en: "Google Play", ru: "Google Play" }, url: "https://play.google.com/store/apps/details?id=com.knighthamster.game", primary: true },
        { label: { en: "Play Web Demo", ru: "Играть в демо" }, url: "https://www.qaymaqgames.com/knight-hamster/play", primary: false }
      ]
    },
    oz: {
      tag: "SLOT 03 // SQUAD SURVIVAL",
      title: "Outpost Zero",
      genre: { en: "Tactical Squad Survival", ru: "Тактический сурвайвал отряда" },
      loop: {
        en: "Deploy & merge units on 5x7 grid -> Hold wave -> Draft combat buff -> Advance campaign map.",
        ru: "Расстановка и мердж на сетке 5x7 -> Оборона волны -> Выбор баффа -> Продвижение по карте."
      },
      bullets: {
        en: ["5x7 merge economy & positional trade-offs.", "Wave escalation curves and roguelite buff pool.", "Validated on playable web demo before release."],
        ru: ["Экономика мерджа 5x7 и позиционные компромиссы.", "Кривые сложности волн и пул баффов.", "Проверка кор-лупа на веб-демо до релиза."]
      },
      images: ["assets/games/oz_01.png", "assets/games/oz_02.png", "assets/games/oz_03.png"],
      links: [
        { label: { en: "Google Play", ru: "Google Play" }, url: "https://play.google.com/store/apps/details?id=com.qaymaqgames.outpostzero", primary: true },
        { label: { en: "Play Web Demo", ru: "Играть в демо" }, url: "https://www.qaymaqgames.com/outpost-zero/play", primary: false }
      ]
    }
  };

  let lang = localStorage.getItem("rp_lang") || "en";
  if (!i18n[lang]) lang = "en";
  let currentMode = "loop";

  function renderLoopMode() {
    const stage = document.getElementById("loopStage");
    stage.innerHTML = "";
    loopModes[currentMode][lang].forEach((n) => {
      const div = document.createElement("div");
      div.className = "loop-node";
      div.innerHTML = `<small>${n.k}</small><strong>${n.t}</strong><span>${n.d}</span>`;
      stage.appendChild(div);
    });
  }

  function applyLang(l) {
    lang = l;
    localStorage.setItem("rp_lang", l);
    document.documentElement.lang = l;
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.lang === l));
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = i18n[l][el.dataset.i18n];
      if (v) el.textContent = v;
    });
    renderLoopMode();
  }

  document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
  document.querySelectorAll(".mode-tab").forEach((t) => t.addEventListener("click", () => {
    currentMode = t.dataset.mode;
    document.querySelectorAll(".mode-tab").forEach((x) => x.classList.toggle("is-active", x === t));
    renderLoopMode();
  }));
  applyLang(lang);

  // Skill filter
  document.querySelectorAll(".f-pill").forEach((p) => {
    p.addEventListener("click", () => {
      document.querySelectorAll(".f-pill").forEach((x) => x.classList.toggle("is-active", x === p));
      const f = p.dataset.filter;
      document.querySelectorAll("#skillBars .sk-card").forEach((card) => {
        card.classList.toggle("is-hidden", f !== "all" && card.dataset.cat !== f);
      });
    });
  });

  // Toast
  const toast = document.getElementById("toast");
  let tt;
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const txt = btn.dataset.copy;
      try { await navigator.clipboard.writeText(txt); } catch {}
      toast.textContent = lang === "ru" ? `Скопировано: ${txt}` : `Copied: ${txt}`;
      toast.classList.add("is-visible");
      clearTimeout(tt);
      tt = setTimeout(() => toast.classList.remove("is-visible"), 2000);
    });
  });

  // Modal
  const modal = document.getElementById("gameModal");
  const modalMainImg = document.getElementById("modalMainImg");
  const modalThumbs = document.getElementById("modalThumbs");

  function openModal(key) {
    const d = games[key];
    if (!d) return;
    document.getElementById("modalTag").textContent = d.tag;
    document.getElementById("modalTitle").textContent = d.title;
    document.getElementById("modalGenre").textContent = d.genre[lang];
    document.getElementById("modalLoop").textContent = d.loop[lang];
    const ul = document.getElementById("modalBullets");
    ul.innerHTML = "";
    d.bullets[lang].forEach((b) => { const li = document.createElement("li"); li.textContent = b; ul.appendChild(li); });
    const links = document.getElementById("modalLinks");
    links.innerHTML = "";
    d.links.forEach((l) => {
      const a = document.createElement("a");
      a.href = l.url; a.target = "_blank"; a.rel = "noopener noreferrer";
      a.className = l.primary ? "arc-btn arc-btn-lime btn-sm" : "arc-btn arc-btn-dark btn-sm";
      a.textContent = l.label[lang];
      links.appendChild(a);
    });
    modalThumbs.innerHTML = "";
    d.images.forEach((src, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `m-thumb ${i === 0 ? "is-active" : ""}`;
      const img = document.createElement("img");
      img.src = src; img.alt = d.title;
      b.appendChild(img);
      b.addEventListener("click", () => {
        modalMainImg.src = src;
        modalThumbs.querySelectorAll(".m-thumb").forEach((t) => t.classList.remove("is-active"));
        b.classList.add("is-active");
      });
      modalThumbs.appendChild(b);
    });
    modalMainImg.src = d.images[0];
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".open-modal").forEach((btn) => btn.addEventListener("click", (e) => {
    e.stopPropagation();
    openModal(btn.dataset.game);
  }));
  document.querySelectorAll(".cart-card").forEach((card) => card.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;
    openModal(card.dataset.game);
  }));
  document.getElementById("modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });
})();
