// Единый источник данных для RU и EN версий резюме.
// Чтобы добавить конкретные метрики/цифры после утверждения структуры,
// достаточно отредактировать строки в массивах bullets/about ниже — верстка подстроится автоматически.

window.RESUME_CONTENT = {
  ru: {
    meta: {
      title: "Никита Быков — Senior Data Analyst",
      description: "Никита Быков — Senior Data Analyst. Продуктовая и BI-аналитика, прогнозирование и витрины данных."
    },
    ui: {
      printLabel: "Скачать PDF",
      nav: [
        { id: "about", label: "Обо мне" },
        { id: "experience", label: "Опыт" },
        { id: "projects", label: "Проекты" },
        { id: "skills", label: "Навыки" },
        { id: "education", label: "Образование" }
      ]
    },
    header: {
      name: "Никита Быков",
      role: "Senior Data Analyst",
      tagline: "Продуктовая и BI-аналитика, прогнозирование и витрины данных — от постановки задачи до бизнес-решений.",
      printSummary:
        "Аналитик данных с опытом в стриминге, электронной коммерции и спортивной аналитике. Специализируюсь на экономике продукта, прогнозировании, аналитических витринах и BI-системах от постановки задачи до бизнес-решений.",
      contacts: [
        { key: "github", label: "GitHub", text: "github.com/n-bykoff", href: "https://github.com/n-bykoff" },
        { key: "linkedin", label: "LinkedIn", text: "linkedin.com/in/n-bykoff", href: "https://www.linkedin.com/in/n-bykoff/" },
        { key: "telegram", label: "Telegram", text: "@n_bykoff", href: "https://t.me/n_bykoff" },
        { key: "email", label: "Email", text: "nvbykoff@gmail.com", href: "mailto:nvbykoff@gmail.com" }
      ]
    },
    sections: {
      about: "Обо мне",
      experience: "Опыт работы",
      projects: "Проекты и консалтинг",
      skills: "Навыки и стек",
      education: "Образование и языки"
    },
    about: [
      [
        { text: "Аналитик данных с опытом в стриминге, электронной коммерции и спортивной аналитике. Занимаюсь задачами на стыке экономики продукта, прогнозирования и инженерии данных — от формулировки методологии и сборки витрин до регулярных отчётов и BI-систем." }
      ],
      [
        { text: "Сейчас отвечаю за аналитику контента в " },
        { text: "Okko", highlight: true },
        { text: ". До этого занимался B2B-аналитикой в " },
        { text: "Яндекс Маркете", highlight: true },
        { text: " и качеством логистики в " },
        { text: "Ozon Global", highlight: true },
        { text: ", пройдя путь от стажёра до аналитика." }
      ],
      [
        { text: "Вне основной работы развиваю BI-экосистему " },
        { text: "ФК «Динамо» Москва", highlight: true },
        { text: " (Yandex DataLens, PostgreSQL, Airflow), делаю собственную платформу для сквоша — " },
        { text: "Сквош Субботник", href: "https://squashsubbotnik.ru" },
        { text: " и собираю аналитические и CV-инструменты для спорта." }
      ]
    ],
    experience: [
      {
        company: "Okko",
        role: "Senior Data Analyst",
        period: "Янв 2025 — н.в.",
        context: "Команда аналитики контента",
        badge: "",
        bullets: [
          "Спроектировал и довёл до регулярного использования систему оценки эффективности инвестиций в контент: разработал методологию, единые витрины и многоступенчатую связку каталога с финансовым учётом (включая LLM-мэтчинг с контрольной валидацией).",
          "Проводил экономическую оценку партнёрских и премиальных подписок: раскладывал вклад в привлечение и удержание, выявлял пересечения прав и зоны неэффективных затрат для поддержки решений по условиям контрактов.",
          "Разрабатывал модели долгосрочного и оперативного прогнозирования смотрения и аудитории (иерархические байесовские модели, градиентный бустинг CatBoost и прозрачные бейзлайны для ML-команды).",
          "Перевёл ключевую регулярную отчётность с разрозненных legacy-скриптов на документированные витрины ClickHouse и Apache Airflow, кратно ускорил тяжёлые расчёты и устранил скрытые расхождения в данных.",
          "Проводил продуктовые и аудиторные исследования: оценивал кросс-промо кампании в спортивных трансляциях, влияние обложек на конверсию в просмотр, сегментацию аудитории и гало-эффект франшиз."
        ],
        stack: ["SQL", "ClickHouse", "Python", "Apache Airflow", "Apache Superset", "A/B Testing", "CatBoost"]
      },
      {
        company: "Яндекс Маркет",
        role: "Product Analyst",
        period: "Май 2024 — дек 2024",
        context: "Команда аналитики B2B",
        badge: "",
        bullets: [
          "Анализ и внедрение улучшений в партнёрский API и интеграции с внешними торговыми площадками.",
          "Управление показателями качества продавцов, мониторинг продуктовых метрик и проведение A/B-экспериментов."
        ],
        stack: ["SQL", "ClickHouse", "A/B Testing", "Yandex DataLens"]
      },
      {
        company: "Ozon (Ozon Global)",
        role: "Аналитик",
        period: "Апр 2021 — май 2024",
        context: "Отдел качества Ozon Global · Стажёр-аналитик данных → Аналитик данных → Аналитик",
        badge: "",
        bullets: [
          "Разработка и внедрение процессов обеспечения качества и контроля ключевых логистических метрик.",
          "Оптимизация логистических процессов и оценка продуктовых изменений с помощью A/B-тестирования.",
          "Анализ логистических показателей и продаж продавцов, разработка регулярных дашбордов и отчётности."
        ],
        stack: ["Python", "SQL", "Vertica", "PostgreSQL", "Tableau", "A/B Testing"]
      },
      {
        company: "Dastocks",
        role: "Python Developer & Data Engineer",
        period: "Янв 2021 — авг 2021",
        context: "Финансовые данные",
        badge: "",
        bullets: [
          "Разработка скрапинга и парсинга данных Комиссии по ценным бумагам и биржам США (SEC).",
          "Проектирование реляционной базы данных в PostgreSQL для хранения и последующего анализа собранных данных."
        ],
        stack: ["Python", "Selenium", "PostgreSQL"]
      }
    ],
    projects: [
      {
        title: "ФК «Динамо» Москва",
        period: "Мар 2026 — н.в.",
        badge: "Консалтинг",
        role: "BI-аналитик / разработчик BI",
        linkText: "",
        href: "",
        bullets: [
          "Разработка и развитие экосистемы дашбордов в Yandex DataLens: KPI клуба в сравнении с ведущими клубами лиги, билетная аналитика и прогнозирование посещаемости, скаутинг, послематчевые и медицинские отчёты, продажи и CRM.",
          "Разработка с нуля веб-платформы для селекционной службы (React, FastAPI, PostgreSQL, Docker): поиск и сравнение игроков на данных Wyscout, SkillCorner, VAEP и Transfermarkt, профили игроков, воронка кандидатов, шортлисты и отчёты скаутов.",
          "Проектирование аналитических витрин в PostgreSQL поверх спортивного озера данных и зеркал CRM и интернет-магазина, оркестрация обновлений в Apache Airflow.",
          "Автоматизация сборки, резервного копирования и переноса дашбордов на self-hosted DataLens через Python и API; создание единой дизайн-системы кастомных JS/SVG-виджетов."
        ],
        stack: ["Yandex DataLens", "PostgreSQL", "Apache Airflow", "Python", "FastAPI", "React", "SQL"]
      },
      {
        title: "Сквош Субботник",
        period: "2023 — н.в.",
        role: "Product & Full-stack",
        linkText: "squashsubbotnik.ru",
        href: "https://squashsubbotnik.ru",
        description:
          "Платформа для сквоша: бэкенд (FastAPI, PostgreSQL, Redis), веб-приложение и админ-панель (React), турнирный движок, рейтинговая и прогнозная модель матчей, аналитика посещаемости и удержания.",
        stack: ["FastAPI", "React", "PostgreSQL", "Redis"]
      },
      {
        title: "Racket Vision",
        period: "Pet-проект",
        role: "Computer Vision",
        linkText: "",
        href: "",
        description:
          "Инструмент компьютерного зрения для анализа видео сквош-матчей: трекинг мяча, игроков и типов ударов, веб-интерфейс для разбора игровых эпизодов.",
        stack: ["Python", "Computer Vision", "Web UI"]
      },
      {
        title: "Digital Scouting",
        period: "Сен 2022 — дек 2022",
        badge: "Проектная работа",
        role: "Data Analyst · Футбольная аналитика",
        linkText: "",
        href: "",
        description:
          "Исследование корреляции между зарплатами футболистов и уровнем их игры на данных спортивной статистики.",
        stack: ["Python", "SQL", "Google API"]
      },
      {
        title: "FPL Analytics",
        period: "Pet-проект",
        role: "Sports Analytics",
        linkText: "",
        href: "",
        description:
          "Модель ожидаемых очков и оптимизатор состава для Fantasy Premier League на данных официального API и исторической статистики.",
        stack: ["Python", "PostgreSQL", "Optimization"]
      }
    ],
    skills: [
      {
        group: "Данные и SQL",
        items: ["SQL", "ClickHouse", "PostgreSQL", "Vertica", "Моделирование витрин"]
      },
      {
        group: "Аналитика и ML",
        items: ["Python", "pandas / NumPy / SciPy", "A/B Testing", "Прогнозирование", "CatBoost", "LLM-пайплайны"]
      },
      {
        group: "BI и оркестрация",
        items: ["Yandex DataLens", "Apache Superset", "Tableau", "Apache Airflow"]
      },
      {
        group: "Разработка",
        items: ["FastAPI", "React", "JavaScript", "Git", "Docker"]
      }
    ],
    education: {
      items: [
        {
          period: "2017 — 2021",
          school: "МФТИ (НИУ)",
          degree: "Физтех-школа аэрофизики и космических технологий (ФАКТ), бакалавриат"
        },
        {
          period: "2018 — 2019",
          school: "Технотрек (Mail.Ru)",
          degree: "Курс «Fullstack-разработчик»"
        },
        {
          period: "Курсы",
          school: "Karpov.Courses",
          degree: "Инженер машинного обучения · Симулятор A/B-тестов"
        }
      ],
      languagesLabel: "Языки",
      languagesValue: "Русский — родной · Английский — B1 (Intermediate)"
    }
  },
  en: {
    meta: {
      title: "Nikita Bykov — Senior Data Analyst",
      description: "Nikita Bykov — Senior Data Analyst. Product & BI analytics, forecasting, and analytical data marts."
    },
    ui: {
      printLabel: "Save PDF",
      nav: [
        { id: "about", label: "About" },
        { id: "experience", label: "Experience" },
        { id: "projects", label: "Projects" },
        { id: "skills", label: "Skills" },
        { id: "education", label: "Education" }
      ]
    },
    header: {
      name: "Nikita Bykov",
      role: "Senior Data Analyst",
      tagline: "Product & BI analytics, forecasting, and analytical data marts — turning data into business decisions.",
      printSummary:
        "Data Analyst with experience across streaming, e-commerce, and sports analytics. Focused on product economics, forecasting, analytical data marts, and BI systems from scoping to business decisions.",
      contacts: [
        { key: "github", label: "GitHub", text: "github.com/n-bykoff", href: "https://github.com/n-bykoff" },
        { key: "linkedin", label: "LinkedIn", text: "linkedin.com/in/n-bykoff", href: "https://www.linkedin.com/in/n-bykoff/" },
        { key: "telegram", label: "Telegram", text: "@n_bykoff", href: "https://t.me/n_bykoff" },
        { key: "email", label: "Email", text: "nvbykoff@gmail.com", href: "mailto:nvbykoff@gmail.com" }
      ]
    },
    sections: {
      about: "About",
      experience: "Experience",
      projects: "Projects & Consulting",
      skills: "Skills & Stack",
      education: "Education & Languages"
    },
    about: [
      [
        { text: "Data Analyst with experience across streaming, e-commerce, and sports analytics. Focused on the intersection of product economics, forecasting, and data engineering — from methodology design and data mart architecture to production BI systems." }
      ],
      [
        { text: "Currently leading content analytics initiatives at " },
        { text: "Okko", highlight: true },
        { text: ". Previously worked on B2B product analytics at " },
        { text: "Yandex Market", highlight: true },
        { text: " and logistics quality at " },
        { text: "Ozon Global", highlight: true },
        { text: ", growing from intern to analyst." }
      ],
      [
        { text: "Outside my main role, I build a club-wide BI ecosystem for " },
        { text: "FC Dynamo Moscow", highlight: true },
        { text: " (Yandex DataLens, PostgreSQL, Airflow), develop my own squash platform — " },
        { text: "Squash Subbotnik", href: "https://squashsubbotnik.ru" },
        { text: ", and work on sports analytics and computer vision side projects." }
      ]
    ],
    experience: [
      {
        company: "Okko",
        role: "Senior Data Analyst",
        period: "Jan 2025 — Present",
        context: "Content Analytics Team",
        badge: "",
        bullets: [
          "Designed and scaled an end-to-end content investment efficiency framework: built the methodology, unified analytical marts, and multi-stage catalog-to-accounting matching (combining deterministic rules and validated LLM resolution).",
          "Evaluated partner and premium subscription economics: quantified acquisition and retention contribution, uncovered rights overlaps and cost inefficiencies to support contract renewal decisions.",
          "Built long-term and in-flight viewership and audience forecasting models (hierarchical Bayesian models, CatBoost gradient boosting, and transparent statistical baselines for the ML team).",
          "Migrated core recurring content reporting from legacy scripts to documented ClickHouse and Apache Airflow data marts, significantly accelerated heavy analytical queries, and resolved silent pipeline data discrepancies.",
          "Conducted product and audience research: evaluated cross-promo campaigns in live sports broadcasts, cover art impact on view conversion, viewing segmentation, and franchise halo effects."
        ],
        stack: ["SQL", "ClickHouse", "Python", "Apache Airflow", "Apache Superset", "A/B Testing", "CatBoost"]
      },
      {
        company: "Yandex Market",
        role: "Product Analyst",
        period: "May 2024 — Dec 2024",
        context: "B2B Analytics Team",
        badge: "",
        bullets: [
          "Analyzed and drove improvements across partner APIs and integrations with external marketplaces.",
          "Managed seller quality KPIs, monitored core product metrics, and ran A/B experiments."
        ],
        stack: ["SQL", "ClickHouse", "A/B Testing", "Yandex DataLens"]
      },
      {
        company: "Ozon (Ozon Global)",
        role: "Analyst",
        period: "Apr 2021 — May 2024",
        context: "Ozon Global Quality Dept · Data Analyst Intern → Data Analyst → Analyst",
        badge: "",
        bullets: [
          "Designed and implemented quality assurance workflows and monitoring for core logistics metrics.",
          "Optimized logistics operations and evaluated product changes through A/B testing.",
          "Analyzed logistics performance and seller sales metrics, building recurring dashboards and management reporting."
        ],
        stack: ["Python", "SQL", "Vertica", "PostgreSQL", "Tableau", "A/B Testing"]
      },
      {
        company: "Dastocks",
        role: "Python Developer & Data Engineer",
        period: "Jan 2021 — Aug 2021",
        context: "Financial Data",
        badge: "",
        bullets: [
          "Built web scraping and parsing pipelines for U.S. Securities and Exchange Commission (SEC) filings.",
          "Designed a relational PostgreSQL schema for storing and downstream querying of extracted financial records."
        ],
        stack: ["Python", "Selenium", "PostgreSQL"]
      }
    ],
    projects: [
      {
        title: "FC Dynamo Moscow",
        period: "Mar 2026 — Present",
        badge: "Consulting",
        role: "BI Analyst & BI Developer",
        linkText: "",
        href: "",
        bullets: [
          "Designed and delivered an ecosystem of Yandex DataLens dashboards: club KPIs benchmarked against leading league peers, ticketing analytics and attendance forecasting, scouting, post-match and medical reports, merchandise sales, and CRM.",
          "Built an end-to-end web platform for the scouting department (React, FastAPI, PostgreSQL, Docker): player search and comparison on Wyscout, SkillCorner, VAEP, and Transfermarkt data, player profiles, candidate pipelines, shortlists, and scout reports.",
          "Architected PostgreSQL analytical marts on top of the sports data lake and federated CRM/e-commerce mirrors, orchestrated via Apache Airflow.",
          "Automated dashboard provisioning, backups, and migration to self-hosted DataLens via Python and APIs; established a shared design system for custom JS/SVG widgets."
        ],
        stack: ["Yandex DataLens", "PostgreSQL", "Apache Airflow", "Python", "FastAPI", "React", "SQL"]
      },
      {
        title: "Squash Subbotnik",
        period: "2023 — Present",
        role: "Product & Full-stack",
        linkText: "squashsubbotnik.ru",
        href: "https://squashsubbotnik.ru",
        description:
          "Squash platform: backend (FastAPI, PostgreSQL, Redis), web app and admin panel (React), tournament engine, rating and match outcome forecasting model, plus club attendance and retention analytics.",
        stack: ["FastAPI", "React", "PostgreSQL", "Redis"]
      },
      {
        title: "Racket Vision",
        period: "Side Project",
        role: "Computer Vision",
        linkText: "",
        href: "",
        description:
          "Computer vision tool for squash match video analysis: ball, player, and stroke-type tracking paired with a web interface for reviewing match episodes.",
        stack: ["Python", "Computer Vision", "Web UI"]
      },
      {
        title: "Digital Scouting",
        period: "Sep 2022 — Dec 2022",
        badge: "Project",
        role: "Data Analyst · Football Analytics",
        linkText: "",
        href: "",
        description:
          "Investigated the correlation between football players' salaries and on-pitch performance using sports statistics datasets.",
        stack: ["Python", "SQL", "Google API"]
      },
      {
        title: "FPL Analytics",
        period: "Side Project",
        role: "Sports Analytics",
        linkText: "",
        href: "",
        description:
          "Expected points model and squad optimizer for Fantasy Premier League powered by official API feeds and historical match statistics.",
        stack: ["Python", "PostgreSQL", "Optimization"]
      }
    ],
    skills: [
      {
        group: "Data & SQL",
        items: ["SQL", "ClickHouse", "PostgreSQL", "Vertica", "Data Modeling"]
      },
      {
        group: "Analytics & ML",
        items: ["Python", "pandas / NumPy / SciPy", "A/B Testing", "Forecasting", "CatBoost", "LLM Workflows"]
      },
      {
        group: "BI & Orchestration",
        items: ["Yandex DataLens", "Apache Superset", "Tableau", "Apache Airflow"]
      },
      {
        group: "Engineering",
        items: ["FastAPI", "React", "JavaScript", "Git", "Docker"]
      }
    ],
    education: {
      items: [
        {
          period: "2017 — 2021",
          school: "MIPT (Moscow Institute of Physics and Technology)",
          degree: "Phystech School of Aerospace Technology, B.Sc."
        },
        {
          period: "2018 — 2019",
          school: "Technotrack (Mail.Ru)",
          degree: "Full-stack Developer program"
        },
        {
          period: "Courses",
          school: "Karpov.Courses",
          degree: "Machine Learning Engineer · A/B Testing Simulator"
        }
      ],
      languagesLabel: "Languages",
      languagesValue: "Russian — Native · English — B1 (Intermediate)"
    }
  }
};
