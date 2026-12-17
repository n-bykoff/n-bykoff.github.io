// Единый источник данных для RU и EN версий резюме.
// После правок запустите `node build.mjs`, чтобы обновить статические index.html и en/index.html.

window.RESUME_CONTENT = {
  ru: {
    meta: {
      title: "Никита Быков — Senior Data Analyst",
      description: "Никита Быков — Senior Data Analyst. Аналитика продукта, прогнозирование, BI-системы и внутренние веб-инструменты."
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
      tagline: "Аналитика продукта, прогнозирование, BI-системы и внутренние веб-инструменты",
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
        { text: "Аналитик данных с физтех-базой (" },
        { text: "МФТИ", highlight: true },
        { text: ") и опытом в стриминге, электронной коммерции и спортивной аналитике. Не ограничиваюсь SQL-исследованиями — довожу аналитику до продакшн-витрин (ClickHouse, PostgreSQL, Airflow), BI-систем и полноценных веб-инструментов (FastAPI, React) без зависимости от команды разработки." }
      ],
      [
        { text: "Сейчас отвечаю за аналитику контента в " },
        { text: "Okko", highlight: true },
        { text: ". До этого работал с B2B-продуктом в " },
        { text: "Яндекс Маркете", highlight: true },
        { text: " и качеством логистики в " },
        { text: "Ozon Global", highlight: true },
        { text: ", где вырос от стажёра до аналитика." }
      ],
      [
        { text: "Вне основной работы веду проектный BI-консалтинг для " },
        { text: "ФК «Динамо» Москва", highlight: true },
        { text: " (дашборды и скаутинг-платформа), развиваю собственную платформу для сквоша — " },
        { text: "Сквош Субботник", href: "https://squashsubbotnik.ru" },
        { text: " и делаю CV-инструменты для анализа матчей." }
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
          "Спроектировал и перевёл в регулярный процесс систему оценки эффективности инвестиций в контент: разработал единую методологию, аналитические витрины и связку каталога с финансовым учётом на когорте 16 000+ тайтлов.",
          "Проводил экономическую оценку партнёрских и премиальных подписок: раскладывал вклад в привлечение и удержание, выявил пересечения прав (до двух третей смотрения по одному из контрактов) и зоны неэффективных затрат; исследовал кросс-промо в спортивных трансляциях, влияние обложек и гало-эффект франшиз.",
          "Разрабатывал модели долгосрочного (до 5 лет) и оперативного прогнозирования смотрения и аудитории: иерархическая байесовская модель снизила MAPE на 33% и подняла покрытие интервалов с 39% до 74%, а прозрачный статистический бейзлайн на 360+ тайтлах стал ориентиром для ML-команды (CatBoost).",
          "Перевёл ключевую регулярную отчётность с legacy-скриптов на документированные витрины ClickHouse и Apache Airflow, ускорил тяжёлый расчёт витрины смотрения почти в 10 раз (с 54 до 5,5 мин) и устранил скрытые расхождения в источниках.",
          "Разработал внутренний веб-инструмент Superset Migrator (REST API Apache Superset, проверка совместимости типов ClickHouse через sqlglot, dry-run SQL и откат снапшотов), который кратно ускорил массовые правки и миграции дашбордов для BI-команды."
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
          "Исследовал воронку онбординга селлеров (регистрация, заполнение профиля и карточек товаров): выявлял узкие места на шагах воронки и оценивал влияние продуктовых изменений на доходимость и заполняемость карточек.",
          "Оценивал востребованность партнёрских API-инструментов среди продавцов и эффективность загрузки карточек с других маркетплейсов, формировал рекомендации по развитию интеграций.",
          "Анализировал показатели качества продавцов, мониторил ключевые B2B-метрики и оценивал продуктовые доработки через A/B-эксперименты."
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
          "Проанализировал и оптимизировал настройки логистики в кабинете продавца — совместная работа с продуктом позволила сократить средние сроки доставки Ozon Global на 7 дней.",
          "Построил систему регулярной отчётности по качеству и логистике продавцов в Tableau, разработал сегментацию селлеров для контроля ключевых метрик.",
          "Создал внутренние аналитические инструменты для операционистов команды качества и оценивал внедрение логистических и продуктовых изменений через A/B-тестирование."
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
          "Разработал пайплайны скрапинга и парсинга финансовой отчётности Комиссии по ценным бумагам и биржам США (SEC).",
          "Спроектировал реляционную базу данных в PostgreSQL для хранения и аналитической обработки собранных данных."
        ],
        stack: ["Python", "Selenium", "PostgreSQL"]
      }
    ],
    projects: [
      {
        title: "ФК «Динамо» Москва",
        period: "Мар 2026 — н.в.",
        badge: "Проектный консалтинг",
        role: "BI-аналитик / разработчик BI · Вне основной работы",
        linkText: "",
        href: "",
        bullets: [
          "Разработал и развиваю экосистему из 15+ дашбордов в Yandex DataLens: KPI клуба в сравнении с топ-6 РПЛ, билетная аналитика и прогнозирование посещаемости, скаутинг, послематчевые и медицинские отчёты, продажи и CRM.",
          "Спроектировал и разработал с нуля веб-платформу для селекционной службы (React, FastAPI, PostgreSQL, Docker): поиск и сравнение игроков на данных Wyscout, SkillCorner, VAEP и Transfermarkt, профили игроков, воронка кандидатов, шортлисты и отчёты скаутов.",
          "Построил аналитические витрины в PostgreSQL поверх спортивного озера данных и зеркал CRM/интернет-магазина с оркестрацией обновлений в Apache Airflow.",
          "Автоматизировал сборку, резервное копирование и перенос дашбордов на self-hosted DataLens через Python и API; создал единую дизайн-систему кастомных JS/SVG-виджетов."
        ],
        stack: ["Yandex DataLens", "PostgreSQL", "Apache Airflow", "Python", "FastAPI", "React", "SQL"]
      },
      {
        title: "Сквош Субботник",
        period: "Pet-продукт",
        badge: "",
        role: "Product & Full-stack",
        linkText: "squashsubbotnik.ru",
        href: "https://squashsubbotnik.ru",
        description:
          "Платформа для сквоша: бэкенд (FastAPI, PostgreSQL, Redis), веб-приложение и админ-панель (React), турнирный движок, аналитика посещаемости и удержания, а также рейтинговая и прогнозная модель (точность прогноза матчей 82% против 60% у базового посева на турнире с 345 участниками).",
        stack: ["FastAPI", "React", "PostgreSQL", "Redis"]
      },
      {
        title: "Racket Vision",
        period: "Pet-проект",
        badge: "",
        role: "Computer Vision",
        linkText: "",
        href: "",
        description:
          "Инструмент компьютерного зрения для анализа видео сквош-матчей: трекинг мяча, игроков и типов ударов, веб-интерфейс для разбора игровых эпизодов.",
        stack: ["Python", "Computer Vision", "Web UI"]
      }
    ],
    skills: [
      {
        group: "Данные и SQL",
        items: ["SQL", "ClickHouse", "PostgreSQL", "Vertica", "Моделирование витрин"]
      },
      {
        group: "Аналитика и ML",
        items: ["Python", "pandas / NumPy / SciPy", "A/B Testing", "Прогнозирование", "Байесовское моделирование", "CatBoost", "LLM-пайплайны"]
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
      description: "Nikita Bykov — Senior Data Analyst. Product & BI analytics, forecasting, data marts, and internal web tools."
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
      tagline: "Product & BI analytics, forecasting, data marts, and internal web tools",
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
        { text: "Data Analyst with a physics & math background (" },
        { text: "MIPT", highlight: true },
        { text: ") and experience across streaming, e-commerce, and sports analytics. Beyond ad-hoc SQL, I take analytics all the way to production data marts (ClickHouse, PostgreSQL, Airflow), BI ecosystems, and internal web apps (FastAPI, React) without depending on engineering teams." }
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
        { text: "Outside my main role, I provide part-time BI consulting for " },
        { text: "FC Dynamo Moscow", highlight: true },
        { text: " (dashboards and a scouting web platform), build my own squash platform — " },
        { text: "Squash Subbotnik", href: "https://squashsubbotnik.ru" },
        { text: ", and develop computer vision tools for match analysis." }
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
          "Designed and scaled a recurring content investment efficiency framework: built unified analytical methodology, data marts, and automated catalog-to-accounting linkage across 16,000+ titles.",
          "Evaluated partner and premium subscription economics: quantified acquisition and retention contribution, uncovered rights overlaps (up to two-thirds of viewing on a key contract) and cost inefficiencies; ran product studies on sports cross-promo, cover art impact, and franchise halo effects.",
          "Built long-term (up to 5-year) and in-flight viewership and audience forecasting models: a hierarchical Bayesian model reduced MAPE by 33% and raised interval coverage from 39% to 74%, while a transparent statistical baseline across 360+ titles set the benchmark for the ML team (CatBoost).",
          "Migrated core recurring reporting from legacy scripts to documented ClickHouse and Apache Airflow marts, accelerating heavy viewing mart computations nearly 10x (54 min to 5.5 min) and resolving silent data discrepancies.",
          "Built an internal web tool, Superset Migrator (Apache Superset REST API, ClickHouse type checks via sqlglot, SQL dry-run, and one-click snapshot rollback), dramatically speeding up bulk dashboard edits and dataset migrations for the BI team."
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
          "Analyzed the seller onboarding funnel (registration, profile setup, and catalog listing): identified drop-off bottlenecks and measured the impact of product changes on completion and listing quality.",
          "Evaluated seller adoption of partner API tools and cross-marketplace catalog import flows, driving product improvements for external integrations.",
          "Monitored seller quality KPIs and core B2B metrics, evaluating feature rollouts through A/B experiments."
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
          "Analyzed and helped optimize seller logistics settings, reducing average Ozon Global delivery times by 7 days.",
          "Built recurring seller quality and logistics reporting in Tableau and designed seller segmentation to prioritize quality operations.",
          "Developed internal analytical tools for quality operations specialists and evaluated logistics and product changes via A/B testing."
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
        badge: "Part-time Consulting",
        role: "BI Analyst & BI Developer · Part-time",
        linkText: "",
        href: "",
        bullets: [
          "Built and maintain an ecosystem of 15+ Yandex DataLens dashboards: club KPIs benchmarked against top-6 league peers, ticketing analytics and attendance forecasting, scouting, post-match and medical reports, merchandise sales, and CRM.",
          "Designed and built an end-to-end web platform for the scouting department (React, FastAPI, PostgreSQL, Docker): player search and comparison on Wyscout, SkillCorner, VAEP, and Transfermarkt data, player profiles, candidate pipelines, shortlists, and scout reports.",
          "Architected PostgreSQL analytical marts on top of the sports data lake and federated CRM/e-commerce mirrors, orchestrated via Apache Airflow.",
          "Automated dashboard provisioning, backups, and migration to self-hosted DataLens via Python and APIs; established a shared design system for custom JS/SVG widgets."
        ],
        stack: ["Yandex DataLens", "PostgreSQL", "Apache Airflow", "Python", "FastAPI", "React", "SQL"]
      },
      {
        title: "Squash Subbotnik",
        period: "Own Product",
        badge: "",
        role: "Product & Full-stack",
        linkText: "squashsubbotnik.ru",
        href: "https://squashsubbotnik.ru",
        description:
          "Squash platform: backend (FastAPI, PostgreSQL, Redis), web app and admin panel (React), tournament engine, club attendance and retention analytics, plus a rating and match forecasting model (82% match prediction accuracy vs 60% baseline seeding in a 345-player tournament).",
        stack: ["FastAPI", "React", "PostgreSQL", "Redis"]
      },
      {
        title: "Racket Vision",
        period: "Side Project",
        badge: "",
        role: "Computer Vision",
        linkText: "",
        href: "",
        description:
          "Computer vision tool for squash match video analysis: ball, player, and stroke-type tracking paired with a web interface for reviewing match episodes.",
        stack: ["Python", "Computer Vision", "Web UI"]
      }
    ],
    skills: [
      {
        group: "Data & SQL",
        items: ["SQL", "ClickHouse", "PostgreSQL", "Vertica", "Data Modeling"]
      },
      {
        group: "Analytics & ML",
        items: ["Python", "pandas / NumPy / SciPy", "A/B Testing", "Forecasting", "Bayesian Modeling", "CatBoost", "LLM Workflows"]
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
      languagesValue: "Russian (Native) · English"
    }
  }
};
