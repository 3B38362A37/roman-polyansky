(() => {
  const i18n = {
    en: {
      "nav.flow": "Workflow",
      "nav.games": "Projects",
      "nav.exp": "Experience",
      "nav.contact": "Contact",
      "nav.cv": "Download CV",
      "hero.badge1": "10 YRS GAMEDEV & IT",
      "hero.badge2": "TEAM LEAD (24 PPL)",
      "hero.badge3": "8 GOOGLE PLAY + 2 VR",
      "hero.role": "Lead Game Designer & Senior Product / Project Manager",
      "hero.desc": "Hands-on designer and product leader known for extreme ownership, structured documentation (GDDs, master dossiers, release standards), high visual/UI polish, and building accountable, burnout-free teams.",
      "hero.btnCv": "Download CV (PDF)",
      "hero.btnEmail": "Copy Email",
      "ctrl.avail": "AVAILABILITY",
      "ctrl.focus": "FILTER FOCUS",
      "ctrl.all": "All",
      "ctrl.gd": "Design",
      "ctrl.pm": "Management",
      "ctrl.scale": "TEAM & SCOPE INSPECTOR",
      "wf.note": "CLICK A STEP TO INSPECT",
      "st.1": "Ownership",
      "st.2": "Documents",
      "st.3": "Visuals & UX",
      "st.4": "Teams & Goals",
      "st.cur": "Current Step",
      "el.1t": "Personal Responsibility",
      "el.1d": "End-to-end accountability for milestones, Google Play / D-U-N-S compliance, monetization SDKs, and final product quality.",
      "el.2t": "Documents & Specs",
      "el.2d": "Clear GDDs, analytics & monetization architecture, DoR/DoD criteria, and unified release-package workflows.",
      "el.3t": "Visual & UI Polish",
      "el.3d": "High visual bar across HUD hierarchy, art direction, store trailers, and multi-aspect mobile device testing.",
      "el.4t": "Teams & Vertical Slices",
      "el.4d": "1-on-1 culture, burnout prevention, Scrum from zero, AI/LLM pipelines (-30% time), and fast testable MVPs.",
      "games.note": "CLICK ANY CARD FOR DETAILS & SCREENSHOTS",
      "pf.all": "All Projects (10+)",
      "pf.mobile": "Mobile & Strategy (8)",
      "pf.vr": "VR Shooters (2)",
      "pf.client": "Custom & Client",
      "mp.genre": "Panoramik Games - Tactical Card RPG",
      "mp.desc": "Turn-based grid strategy & RPG hero battles. Worked on hero abilities, combat formulas, FTUE funnels, and balance economy.",
      "abc.genre": "Panoramik Games - Auto-Battler RPG",
      "abc.desc": "Fast-paced auto-chess battles with hero synergies, abilities, equipment progression, and competitive PvP balancing.",
      "cl.genre": "ITICGames / UCA - Tactical Puzzle",
      "cl.desc": "Tactical city intersection & traffic light management puzzle balancing car flow, speed curves, and escalating level pressure.",
      "sl.genre": "ITICGames / UCA - Adventure Action",
      "sl.desc": "Story-driven adventure across eras where four heroes recover a stolen time machine. Directed multi-team mobile production.",
      "bo.genre": "ITICGames / UCA - City Economy Sim",
      "bo.desc": "City-builder & financial literacy simulation: manage budgets, infrastructure, taxes, ecology, and citizen happiness.",
      "kn.genre": "Another World VR - Tactical Shooter",
      "kn.desc": "Free-roam multiplayer VR tactical shooter. Worked on arena combat flow, weapon feel, enemy/match pacing, and playtest tuning.",
      "sh.genre": "Another World VR - Arena Shooter",
      "sh.desc": "Fast-paced free-roam PvP/PvE VR shooter across portal arenas. Designed arena level flow, combat readability, and live playtests.",
      "clt.title": "Custom & Client Projects",
      "clt.sub": "Contract GameDev, VR & IT Delivery",
      "clt.desc": "Delivered commissioned games and interactive software under NDA and B2B contracts - including the VR Satobato medieval knight combat Vertical Slice, turnkey mobile prototypes, GDD/economy architecture, and cross-functional team setup.",
      "ma2.genre": "Tactical Mech Auto-Battler",
      "ma2.desc": "7x5 spatial inventory combat, energy/heat trade-offs, 15-battle expeditions, and hybrid IAA/IAP monetization.",
      "kh.genre": "Roguelite Deckbuilder",
      "kh.desc": "Card combo auto-combat with timed parry skill checks, companion buffs, and village rebuilding meta loop.",
      "oz.genre": "Tactical Squad Survival",
      "oz.desc": "5x7 unit merge tactics, roguelite buff drafting between waves, and escalating campaign difficulty balance.",
      "games.view": "View More",
      "games.demo": "Web Demo",
      "games.site": "Official Page",
      "tbl.role": "Role & Studio",
      "tbl.date": "Period",
      "tbl.scope": "Scope & Ownership",
      "tbl.res": "Key Outcome",
      "t.q1": "Core loops, economy, master dossiers, release standards & monetization",
      "t.u1": "4 teams (20-24 people), Scrum from zero, RICE scoring, Jira",
      "t.v1": "Distributed teams, 1-on-1s, scope control & GenAI/LLM pipelines",
      "t.p1": "Hero abilities, combat math, F2P balance & FTUE analysis",
      "t.e1": "VR free-roam shooter & 3-level top-down action combat + AI",
      "alert.title": "Open to Lead / Senior Game Designer, Producer & PM roles",
      "alert.desc": "Available for full-time on-site/hybrid teams in Tashkent or remote international roles. Download the 1-page CV or message directly.",
      "modal.loop": "Core Loop",
      "modal.focus": "Design & Ownership"
    },
    ru: {
      "nav.flow": "Процесс",
      "nav.games": "Проекты",
      "nav.exp": "Опыт",
      "nav.contact": "Контакты",
      "nav.cv": "Скачать CV",
      "hero.badge1": "10 ЛЕТ В ГЕЙМДЕВЕ И IT",
      "hero.badge2": "ЛИД КОМАНД (24 ЧЕЛ)",
      "hero.badge3": "8 GOOGLE PLAY + 2 VR",
      "hero.role": "Lead Game Designer & Senior Product / Project Manager",
      "hero.desc": "Геймдизайнер-практик и продакт-лид с фокусом на личную ответственность, системную документацию (GDD, мастер-досье, стандарты релизов), высокую планку визуала/UX и управление командами без выгорания.",
      "hero.btnCv": "Скачать CV (PDF)",
      "hero.btnEmail": "Скопировать Email",
      "ctrl.avail": "ОТКРЫТ К РОЛЯМ",
      "ctrl.focus": "ФИЛЬТР ФОКУСА",
      "ctrl.all": "Все",
      "ctrl.gd": "Геймдизайн",
      "ctrl.pm": "Управление",
      "ctrl.scale": "МАСШТАБ КОМАНД И ЗАДАЧ",
      "wf.note": "НАЖМИТЕ НА ШАГ ДЛЯ ДЕТАЛЕЙ",
      "st.1": "Ответственность",
      "st.2": "Документы",
      "st.3": "Визуал и UX",
      "st.4": "Команды и цели",
      "st.cur": "Текущий шаг",
      "el.1t": "Личная ответственность",
      "el.1d": "Полный контроль за майлстоуны, комплаенс Google Play / D-U-N-S, монетизацию и качество итогового продукта.",
      "el.2t": "Документы и спеки",
      "el.2d": "Четкие GDD, архитектура аналитики и монетизации, критерии DoR/DoD и единые стандарты релизных пакетов.",
      "el.3t": "Визуал и полиш UI",
      "el.3d": "Требовательность к иерархии HUD, арт-направлению, трейлерам и проверке на реальных мобильных экранах.",
      "el.4t": "Команды и срезы",
      "el.4d": "1-on-1 культура, защита от выгорания, Scrum с нуля, AI/LLM пайплайны (-30% времени) и быстрые MVP.",
      "games.note": "НАЖМИТЕ НА КАРТОЧКУ ДЛЯ ДЕТАЛЕЙ И СКРИНШОТОВ",
      "pf.all": "Все проекты (10+)",
      "pf.mobile": "Мобильные (8)",
      "pf.vr": "VR-шутеры (2)",
      "pf.client": "Заказные проекты",
      "mp.genre": "Panoramik Games - Тактическая карточная RPG",
      "mp.desc": "Пошаговая стратегия и бои на сетке. Проектировал способности героев, боевую математику, воронки FTUE и баланс экономики.",
      "abc.genre": "Panoramik Games - Автобатлер RPG",
      "abc.desc": "Динамичный автобатлер с синергиями героев, способностями, прокачкой экипировки и балансом PvP-матчей.",
      "cl.genre": "ITICGames / UCA - Тактическая головоломка",
      "cl.desc": "Управление светофорами и трафиком на перекрестках с балансом потоков машин и нарастающей сложности уровней.",
      "sl.genre": "ITICGames / UCA - Приключенческий экшен",
      "sl.desc": "Сюжетная мобильная игра о путешествии четырех героев сквозь эпохи. Руководил продакшном в составе портфеля UCA.",
      "bo.genre": "ITICGames / UCA - Градостроительный сим",
      "bo.desc": "Симулятор города и финансовой грамотности: управление бюджетом, инфраструктурой, налогами и балансом показателей.",
      "kn.genre": "Another World VR - Тактический шутер",
      "kn.desc": "Мультиплеерный Free-Roam VR-шутер. Работал над боевой системой, балансом оружия, темпом матчей и плейтестами.",
      "sh.genre": "Another World VR - Арена-шутер",
      "sh.desc": "Быстрый Free-Roam PvP/PvE VR-шутер на портальных аренах. Проектировал левел-флоу, читаемость боя и живые плейтесты.",
      "clt.title": "Заказные и клиентские проекты",
      "clt.sub": "Контрактный GameDev, VR и IT-деливери",
      "clt.desc": "Реализация заказных игр и интерактивных продуктов по B2B-контрактам и NDA: от вертикального среза VR-боевки в VR Satobato до прототипов, GDD/экономики и постановки команд под ключ.",
      "ma2.genre": "Тактический мех-автобатлер",
      "ma2.desc": "Инвентарь 7x5, баланс энергии и нагрева, 15-боевые экспедиции и гибридная монетизация IAA/IAP.",
      "kh.genre": "Рогалик-декбилдер",
      "kh.desc": "Карточный автобой с таймингом парирования, баффами питомца и мета-прокачкой деревни.",
      "oz.genre": "Тактический сурвайвал",
      "oz.desc": "Мердж героев 5x7, выбор баффов между волнами и баланс нарастающей сложности кампании.",
      "games.view": "Подробнее",
      "games.demo": "Веб-демо",
      "games.site": "Страница игры",
      "tbl.role": "Роль и студия",
      "tbl.date": "Период",
      "tbl.scope": "Зона ответственности",
      "tbl.res": "Результат",
      "t.q1": "Кор-лупы, экономика, мастер-досье, стандарты релизов и монетизация",
      "t.u1": "4 команды (20-24 чел), Scrum с нуля, RICE-скоринг, Jira",
      "t.v1": "Распределенные команды, 1-on-1, защита скоупа и GenAI/LLM стек",
      "t.p1": "Способности героев, боевая математика, баланс F2P и воронки FTUE",
      "t.e1": "Free-Roam VR-шутер и 3-уровневый топ-даун экшен + AI",
      "alert.title": "Открыт к позициям Lead / Senior Game Designer, Producer и PM",
      "alert.desc": "Готов к работе в офисе/гибриде в Ташкенте или удаленно в международных командах. Скачайте 1-страничное CV или напишите напрямую.",
      "modal.loop": "Основной цикл (Core Loop)",
      "modal.focus": "Геймдизайн и ответственность"
    }
  };

  const scaleData = {
    1: {
      badge: { en: "Solo Prototype", ru: "Соло-прототип" },
      text: {
        en: "Rapid browser/Unity Vertical Slices to prove core mechanics & game feel before investing production budget.",
        ru: "Быстрые браузерные и Unity-прототипы для проверки кор-механики до запуска большого продакшна."
      }
    },
    2: {
      badge: { en: "Squad (6-8 ppl)", ru: "Команда (6-8 чел)" },
      text: {
        en: "Panoramik Games & Qaymaq Games: tight collaboration with Dev, Art, QA, delivering features and live Google Play builds.",
        ru: "Panoramik Games и Qaymaq Games: плотная связка с Dev, Art и QA, выпуск фич и живых сборок в Google Play."
      }
    },
    3: {
      badge: { en: "Studio (12+ ppl)", ru: "Студия (12+ чел)" },
      text: {
        en: "VR Satobato Games: distributed devs, artists & designers guided from raw concept to investor-validated Vertical Slice.",
        ru: "VR Satobato Games: распределенная команда от сырого концепта до вертикального среза для инвесторов."
      }
    },
    4: {
      badge: { en: "Portfolio (24 ppl)", ru: "Портфель (24 чел)" },
      text: {
        en: "UCA: 4 cross-functional teams (20-24 specialists) shipping 5 concurrent games with Scrum & RICE from zero.",
        ru: "UCA: 4 кросс-функциональные команды (20-24 человека), 5 параллельных игр, Scrum и RICE с нуля."
      }
    }
  };

  const stepData = [
    {
      tag: "STEP 01 / 04",
      prog: "12%",
      title: { en: "Extreme Personal Ownership", ru: "Личная ответственность за продукт" },
      desc: {
        en: "Accountable for deadlines, D-U-N-S & Google Play compliance, monetization setup, and real product quality without shifting blame.",
        ru: "Лично отвечаю за сроки, верификацию D-U-N-S и Google Play, настройку монетизации и итоговое качество без отговорок."
      }
    },
    {
      tag: "STEP 02 / 04",
      prog: "38%",
      title: { en: "Structured Documentation & Release Standards", ru: "Системная документация и стандарты" },
      desc: {
        en: "Detailed GDDs, technical specs, master project dossiers, DoR/DoD gates, store release-package checklists, and clean Notion / Jira bases.",
        ru: "Внятные GDD, технические спеки, мастер-досье проектов, чеклисты DoR/DoD, стандарты релизных пакетов и порядок в Notion / Jira."
      }
    },
    {
      tag: "STEP 03 / 04",
      prog: "66%",
      title: { en: "Visual Polish & UX Readability", ru: "Планка визуала и читаемость UI" },
      desc: {
        en: "High standards for UI hierarchy, tactile micro-interactions, art direction, store trailers, and testing across real aspect ratios.",
        ru: "Жесткий контроль иерархии UI, тактильного фидбека, арт-дирекшна, трейлеров и проверки на реальных соотношениях сторон."
      }
    },
    {
      tag: "STEP 04 / 04",
      prog: "100%",
      title: { en: "Team Culture & Testable Business Goals", ru: "Команды без выгорания и ясные цели" },
      desc: {
        en: "Regular 1-on-1s, burnout prevention, Scrum/RICE workflows, and Vertical Slice delivery aimed at measurable retention and revenue.",
        ru: "Регулярные 1-on-1, профилактика выгорания, Scrum/RICE и фокус на вертикальных срезах под реальные бизнес-метрики."
      }
    }
  ];

  const games = {
    mightyparty: {
      tag: "GOOGLE PLAY // PANORAMIK GAMES",
      title: "Mighty Party",
      genre: { en: "Tactical Turn-Based Card RPG", ru: "Тактическая карточная RPG" },
      loop: {
        en: "Draft squad of heroes -> Tactical grid placement & ability combos -> Real-time PvP -> Evolve & upgrade economy.",
        ru: "Сбор отряда героев -> Тактическая расстановка на сетке и комбо способностей -> PvP-бои -> Прокачка и эволюция."
      },
      bullets: {
        en: ["Designed hero abilities, combat formulas, and balance economy.", "Analyzed FTUE funnels and improved D1/D7 retention in playtests.", "Collaborated daily with Engineering, Art, and QA on live features."],
        ru: ["Проектировал способности героев, боевые формулы и экономику баланса.", "Анализировал воронки FTUE и обеспечил рост удержания D1/D7 на тестах.", "Работал в плотной связке с Dev, Art и QA над живыми фичами."]
      },
      images: ["assets/games/mightyparty_shot1.webp", "assets/games/mightyparty_shot2.webp", "assets/games/mightyparty_shot3.webp"],
      links: [{ label: { en: "Google Play", ru: "Google Play" }, url: "https://play.google.com/store/apps/details?id=com.panoramik.mightyparty", primary: true }]
    },
    autobrawl: {
      tag: "GOOGLE PLAY // PANORAMIK GAMES",
      title: "Auto Brawl Chess",
      genre: { en: "Auto-Battler & Strategy RPG", ru: "Автобатлер и стратегическая RPG" },
      loop: {
        en: "Draft & merge heroes -> Trigger faction synergies -> Auto-battle rounds -> Upgrade gear & climb leagues.",
        ru: "Драфт и слияние героев -> Активация синергий фракций -> Раунды автобоя -> Прокачка экипировки и лиги."
      },
      bullets: {
        en: ["Worked on auto-battler hero abilities, combat math, and synergy balance.", "Tuned match pacing and progression economy for short mobile sessions."],
        ru: ["Работал над способностями героев, боевой математикой и балансом синергий.", "Настраивал темп матчей и экономику прогрессии под короткие мобильные сессии."]
      },
      images: ["assets/games/autobrawl_shot1.webp", "assets/games/autobrawl_shot2.webp", "assets/games/autobrawl_shot3.webp"],
      links: [{ label: { en: "Google Play", ru: "Google Play" }, url: "https://play.google.com/store/apps/details?id=com.panoramik.autochess", primary: true }]
    },
    crosslight: {
      tag: "GOOGLE PLAY // ITICGAMES & UCA",
      title: "Crosslight",
      genre: { en: "Tactical Traffic Puzzle", ru: "Тактическая головоломка" },
      loop: {
        en: "Control intersection signals -> Balance queue patience -> Avoid collisions -> Unlock denser city districts.",
        ru: "Управление светофорами -> Контроль терпения водителей -> Предотвращение пробок и ДТП -> Новые городские районы."
      },
      bullets: {
        en: ["Directed cross-functional Scrum delivery across dev, art, and QA.", "Prioritized roadmap via RICE scoring and verified level difficulty balance."],
        ru: ["Руководил кросс-функциональной разработкой по Scrum (Dev, Art, QA).", "Вел бэклог по RICE и контролировал баланс сложности уровней."]
      },
      images: ["assets/games/crosslight_shot1.webp", "assets/games/crosslight_shot2.webp", "assets/games/crosslight_shot3.webp"],
      links: [{ label: { en: "Google Play", ru: "Google Play" }, url: "https://play.google.com/store/apps/details?id=com.ITICGames.Crosslight", primary: true }]
    },
    sehrlandiya: {
      tag: "GOOGLE PLAY // ITICGAMES & UCA",
      title: "Sehrlandiya",
      genre: { en: "Story Adventure / Action", ru: "Сюжетное приключение и экшен" },
      loop: {
        en: "Explore era levels -> Solve challenges & defeat enemies -> Recover time-machine fragments -> Advance narrative.",
        ru: "Исследование уровней разных эпох -> Преодоление препятствий и боев -> Сбор частей машины времени -> Развитие сюжета."
      },
      bullets: {
        en: ["Managed full multi-team production pipeline and milestone DoD gates.", "Aligned narrative, art, and gameplay delivery to Google Play release."],
        ru: ["Управлял полным циклом производства и приемкой майлстоунов по DoD.", "Синхронизировал арт, нарратив и разработку до релиза в Google Play."]
      },
      images: ["assets/games/sehrlandiya_shot1.webp", "assets/games/sehrlandiya_shot2.webp", "assets/games/sehrlandiya_shot3.webp"],
      links: [{ label: { en: "Google Play", ru: "Google Play" }, url: "https://play.google.com/store/apps/details?id=com.ITICGame.Sehirlandiya", primary: true }]
    },
    boyota: {
      tag: "GOOGLE PLAY // ITICGAMES & UCA",
      title: "BoyOta",
      genre: { en: "City-Builder & Financial Sim", ru: "Градостроительный и финансовый симулятор" },
      loop: {
        en: "Build housing & businesses -> Manage taxes & utilities -> Balance ecology & happiness -> Grow sustainable city.",
        ru: "Строительство жилья и бизнесов -> Управление налогами и бюджетом -> Баланс экологии и счастья -> Рост города."
      },
      bullets: {
        en: ["Oversaw economy simulation delivery and Scrum sprints within UCA portfolio.", "Ensured clean mobile UI readability and stable release quality."],
        ru: ["Курировал разработку экономической модели и спринты в портфеле UCA.", "Контролировал читаемость мобильного UI и качество финальной сборки."]
      },
      images: ["assets/games/boyota_shot1.webp", "assets/games/boyota_shot2.webp", "assets/games/boyota_shot3.webp"],
      links: [{ label: { en: "Google Play", ru: "Google Play" }, url: "https://play.google.com/store/apps/details?id=com.ITICGames.BoyOta", primary: true }]
    },
    kernel: {
      tag: "VR ARENA // ANOTHER WORLD",
      title: "Kernel: Confrontation",
      genre: { en: "Free-Roam Tactical VR Shooter", ru: "Тактический Free-Roam VR-шутер" },
      loop: {
        en: "Physical squad movement -> Tactical sightlines & cover -> Arcade/Hardcore reload gunplay -> Round victory.",
        ru: "Физическое перемещение по арене -> Тактический контроль позиций -> Реалистичная стрельба и перезарядка -> Победа в раунде."
      },
      bullets: {
        en: ["Designed combat pacing, weapon balance, and tactical arena layouts.", "Ran live arena playtests with real players and iterated gunplay feel."],
        ru: ["Проектировал темп боя, баланс оружия и тактические схемы арен.", "Проводил живые плейтесты на арене с игроками и дорабатывал ощущения от стрельбы."]
      },
      images: ["assets/games/kernel_feat.webp"],
      links: [{ label: { en: "Official Page", ru: "Страница игры" }, url: "https://anotherworldbc.ca/kernel", primary: true }]
    },
    shmooter: {
      tag: "VR ARENA // ANOTHER WORLD",
      title: "Shmooter",
      genre: { en: "Free-Roam Multiplayer VR Shooter", ru: "Мультиплеерный Free-Roam VR-шутер" },
      loop: {
        en: "Traverse portal zones -> Pick up shields & power-ups -> Fast PvP/PvE firefights -> High-energy arena rounds.",
        ru: "Перемещение через порталы -> Подбор щитов и бонусов -> Динамичные PvP/PvE перестрелки -> Быстрые раунды."
      },
      bullets: {
        en: ["Designed arena flow, portal sightlines, and enemy AI / wave pacing.", "Balanced casual accessibility for first-time VR arena guests."],
        ru: ["Проектировал геометрию арен, порталы, поведение AI и темп волн.", "Балансировал порог входа для новых гостей VR-арен."]
      },
      images: ["assets/games/shmooter_feat.webp"],
      links: [{ label: { en: "Official Page", ru: "Страница игры" }, url: "https://anotherworldbc.ca/shmooter", primary: true }]
    },
    ma2: {
      tag: "GOOGLE PLAY // MECH AUTO-BATTLER",
      title: "Modular Arena 2",
      genre: { en: "Tactical Mech Auto-Battler", ru: "Тактический мех-автобатлер" },
      loop: {
        en: "Assemble mech on 7x5 grid -> Balance energy & weapon synergy -> Auto-battle -> Loot & merge -> 15-battle expedition.",
        ru: "Сборка меха в сетке 7x5 -> Баланс энергии и синергий -> Автобой -> Апгрейд деталей -> Экспедиция из 15 боев."
      },
      bullets: {
        en: ["7x5 spatial inventory combat math & 7 mech archetypes.", "Master dossier, release package standard & LevelPlay/AdMob monetization.", "15-battle expedition progression & visual polish."],
        ru: ["Математика инвентаря 7x5 и 7 архетипов мехов.", "Мастер-досье, релизный стандарт и монетизация LevelPlay/AdMob.", "Прогрессия на 15 боев и полиш визуала."]
      },
      images: ["assets/games/ma2_en_01.webp", "assets/games/ma2_en_02.webp", "assets/games/ma2_en_06.webp"],
      links: [
        { label: { en: "Google Play", ru: "Google Play" }, url: "https://play.google.com/store/apps/details?id=com.qaymaqgames.modulararena2", primary: true },
        { label: { en: "Game Page", ru: "Страница игры" }, url: "https://www.qaymaqgames.com/modular-arena-2", primary: false }
      ]
    },
    kh: {
      tag: "GOOGLE PLAY + DEMO // DECKBUILDER",
      title: "The Knight and the Hamster",
      genre: { en: "Action Roguelite Deckbuilder", ru: "Экшен-рогалик декбилдер" },
      loop: {
        en: "Auto-combat + timed parry -> Draft synergy cards -> Boss every 5 waves -> Rebuild village -> Upgrade hero & hamster.",
        ru: "Автобой + тайминг блока -> Драфт синергий -> Босс каждые 5 волн -> Восстановление деревни -> Прокачка героя."
      },
      bullets: {
        en: ["Auto-combat pacing blended with active parry skill checks.", "Card pool synergy & seasonal boss curves.", "Village meta loop + live web playable demo."],
        ru: ["Автобой в связке с активным таймингом парирования.", "Баланс карточек и сезонных боссов.", "Мета восстановления деревни и живое веб-демо."]
      },
      images: ["assets/games/kh2_en_02.webp", "assets/games/kh2_en_01.webp", "assets/games/kh2_en_03.webp"],
      links: [
        { label: { en: "Google Play", ru: "Google Play" }, url: "https://play.google.com/store/apps/details?id=com.knighthamster.game", primary: true },
        { label: { en: "Play Web Demo", ru: "Играть в демо" }, url: "https://www.qaymaqgames.com/knight-hamster/play", primary: false }
      ]
    },
    oz: {
      tag: "GOOGLE PLAY + DEMO // SURVIVAL",
      title: "Outpost Zero",
      genre: { en: "Tactical Squad Survival", ru: "Тактический сурвайвал отряда" },
      loop: {
        en: "Deploy & merge squad on 5x7 grid -> Hold wave -> Draft buff -> Advance campaign map.",
        ru: "Расстановка и мердж на сетке 5x7 -> Оборона волны -> Драфт баффа -> Карта кампании."
      },
      bullets: {
        en: ["5x7 merge economy & positional trade-offs.", "Browser Vertical Slice validation before Google Play ship.", "Multi-aspect UI verification & wave curve tuning."],
        ru: ["Экономика мерджа 5x7 и позиционная тактика.", "Проверка через браузерный срез до релиза в Google Play.", "Проверка UI на разных экранах и баланс волн."]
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
  let curStep = 1;
  let curFocus = "all";

  function renderSlider() {
    const val = document.getElementById("scopeSlider").value;
    const d = scaleData[val];
    document.getElementById("sliderBadge").textContent = d.badge[lang];
    document.getElementById("sliderCaption").textContent = d.text[lang];
  }

  function renderStep(idx) {
    curStep = idx;
    const s = stepData[idx];
    document.getElementById("stepperProg").style.width = s.prog;
    document.getElementById("stepTag").textContent = s.tag;
    document.getElementById("stepTitle").textContent = s.title[lang];
    document.getElementById("stepDesc").textContent = s.desc[lang];
    const pop = document.getElementById("stepPop");
    document.querySelectorAll(".step-node").forEach((n, i) => {
      n.classList.toggle("is-active", i === idx);
      n.classList.toggle("is-done", i < idx);
      if (i === idx) n.appendChild(pop);
    });
  }

  function renderFocus(f) {
    curFocus = f;
    document.querySelectorAll(".neu-radio").forEach((r) => r.classList.toggle("is-active", r.dataset.focus === f));
    document.querySelectorAll(".el-card, .table-row").forEach((el) => {
      el.classList.toggle("is-dim", f !== "all" && el.dataset.cat !== f);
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
    document.querySelectorAll("[data-cv-link]").forEach((a) => {
      a.href = l === "ru" ? "Roman_Polyansky_CV_RU.pdf" : "Roman_Polyansky_CV_EN.pdf";
    });
    renderSlider();
    renderStep(curStep);
  }

  document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
  document.getElementById("scopeSlider").addEventListener("input", renderSlider);
  document.querySelectorAll(".step-node").forEach((n) => n.addEventListener("click", () => renderStep(Number(n.dataset.step))));
  document.querySelectorAll(".neu-radio").forEach((r) => r.addEventListener("click", () => renderFocus(r.dataset.focus)));

  const availToggle = document.getElementById("availToggle");
  availToggle.addEventListener("click", () => {
    const on = availToggle.classList.toggle("is-on");
    availToggle.setAttribute("aria-pressed", on ? "true" : "false");
    document.getElementById("availText").textContent = on ? "ON" : "BUSY";
  });

  applyLang(lang);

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
      a.className = l.primary ? "neu-btn neu-btn-teal btn-sm" : "neu-btn neu-btn-sand btn-sm";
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

  document.querySelectorAll(".p-filter").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.pcat;
      document.querySelectorAll(".p-filter").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.classList.toggle("neu-btn-teal", active);
        b.classList.toggle("neu-btn-sand", !active);
      });
      document.querySelectorAll("#gamesCards .g-card").forEach((card) => {
        card.classList.toggle("is-hidden", cat !== "all" && card.dataset.pcat !== cat);
      });
    });
  });

  document.querySelectorAll(".open-modal").forEach((btn) => btn.addEventListener("click", (e) => {
    e.stopPropagation();
    openModal(btn.dataset.game);
  }));
  document.querySelectorAll(".g-card[data-game]").forEach((card) => card.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;
    openModal(card.dataset.game);
  }));
  document.getElementById("modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });
})();
