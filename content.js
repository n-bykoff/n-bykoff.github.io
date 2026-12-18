// Единый источник данных для RU и EN версий резюме.
// После правок запустите `node build.mjs`, чтобы обновить статические index.html и en/index.html.

window.RESUME_CONTENT = {
  ru: {
    meta: {
      title: "Никита Быков — Senior Data Analyst",
      description: "Никита Быков — Senior Data Analyst. Продуктовая аналитика, прогнозирование, экономика контента и Analytics Engineering."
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
      tagline: "Продуктовая аналитика · Прогнозирование · Analytics Engineering",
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
        { text: "Senior Data Analyst с опытом более 5 лет в стриминге и электронной коммерции, выпускник " },
        { text: "МФТИ", highlight: true },
        { text: ". Специализируюсь на продуктовой аналитике, оценке экономической эффективности, A/B-тестировании и прогнозировании." }
      ],
      [
        { text: "Создаю аналитические решения полного цикла — от методологии и прогнозных моделей до витрин данных (ClickHouse, PostgreSQL, Airflow), BI-платформ и внутренних веб-инструментов (FastAPI, React). Сейчас отвечаю за аналитику контента в " },
        { text: "Okko", highlight: true },
        { text: ", ранее развивал B2B-аналитику в " },
        { text: "Яндекс Маркете", highlight: true },
        { text: " и аналитику качества логистики в " },
        { text: "Ozon Global", highlight: true },
        { text: ", где вырос от стажёра до аналитика." }
      ],
      [
        { text: "Вне основной работы консультирую по аналитике и BI " },
        { text: "ФК «Динамо» Москва", highlight: true },
        { text: " (дашборды и скаутинг-платформа), развиваю собственный продукт — " },
        { text: "Сквош Субботник", href: "https://squashsubbotnik.ru" },
        { text: " и делаю CV-инструменты для видеоанализа матчей." }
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
          "Отвечаю за методологию ключевых контентных метрик: ROI инвестиций в контент, привлечение и удержание пользователей. Готовлю регулярную аналитическую отчётность для CEO и генерального продюсера.",
          "Разработал и внедрил систему оценки эффективности контентных инвестиций на когорте 16 000+ тайтлов, объединив аналитические витрины, каталог и данные финансового учёта.",
          "Совместно с ML-командой выстроил прогнозирование привлечения, удержания и смотрения на горизонтах 1, 2 и 5 лет для оценки контентных контрактов и премьер (медианный MAPE ~3,5% при аппроксимации кривых привлечения и удержания по каталогу, ≤3% ошибка удержания на уровне портфеля в месячном контроле) и подготовил статистический бенчмарк для ML-команды.",
          "Проводил экономическую оценку партнёрских и премиальных подписок: раскладывал вклад в привлечение и удержание, выявил пересечения прав (до двух третей смотрения по одному из контрактов) и зоны неэффективных затрат; исследовал кросс-промо в спортивных трансляциях, влияние обложек и гало-эффект франшиз.",
          "Разработал внутренний веб-инструмент Superset Migrator (REST API Apache Superset, проверка совместимости типов ClickHouse через sqlglot, dry-run SQL и откат снапшотов), сократив массовые правки и миграции дашбордов с часов ручной работы до минут.",
          "Перевёл регулярную отчётность по контенту с legacy-скриптов на документированные витрины ClickHouse, оптимизировал ресурсоёмкие запросы смотрения (ускорение расчёта с ~1 часа до нескольких минут) и устранил расхождения в источниках."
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
          "Исследовал воронку онбординга селлеров и выявил ключевые узкие места: внедрённые по итогам анализа продуктовые доработки повысили конверсию в заполнение профиля продавца на 7%, а заполняемость карточек товаров — на 15%.",
          "Оценивал востребованность партнёрских API-инструментов среди продавцов и эффективность загрузки карточек с других маркетплейсов, формировал рекомендации по развитию интеграций.",
          "Анализировал показатели качества продавцов, мониторил ключевые B2B-метрики и оценивал продуктовые доработки через A/B-эксперименты; менторил junior-аналитика."
        ],
        stack: ["SQL", "ClickHouse", "A/B Testing", "Yandex DataLens"]
      },
      {
        company: "Ozon (Ozon Global)",
        role: "Analyst",
        period: "Апр 2021 — май 2024",
        context: "Отдел качества Ozon Global · Стажёр-аналитик данных → Аналитик",
        badge: "",
        bullets: [
          "Проанализировал и оптимизировал настройки логистики в кабинете продавца — совместная работа с продуктом позволила сократить средние сроки доставки Ozon Global на 7 дней.",
          "Построил систему регулярной отчётности по качеству и логистике продавцов в Tableau, разработал сегментацию селлеров для контроля ключевых метрик.",
          "Создал внутренние аналитические инструменты для операционистов команды качества, оценивал внедрение логистических и продуктовых изменений через A/B-тестирование и менторил 2 стажёров и junior-аналитиков."
        ],
        stack: ["Python", "SQL", "Vertica", "PostgreSQL", "Tableau", "A/B Testing"]
      },
      {
        company: "Dastocks",
        role: "Python Developer & Data Engineer",
        period: "Янв 2021 — авг 2021",
        context: "Финансовые данные",
        badge: "Проектная работа",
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
        role: "Analytics & BI Consultant · Вне основной работы",
        linkText: "",
        href: "",
        bullets: [
          "Разработал и развиваю BI-платформу из 15+ дашбордов в Yandex DataLens для большинства спортивных и бизнес-направлений клуба — главной команды, медицинского штаба, аналитиков академии, селекционного отдела, коммерции и билетного департамента (KPI-дашборд, билетная аналитика и прогноз посещаемости, скаутинг, послематчевые и медицинские отчёты, продажи и CRM).",
          "Спроектировал и разработал с нуля веб-платформу для селекционной службы (React, FastAPI, PostgreSQL, Docker): поиск и сравнение игроков на данных Wyscout, SkillCorner, VAEP и Transfermarkt, профили игроков, воронка кандидатов, шортлисты и отчёты скаутов.",
          "Построил аналитические витрины в PostgreSQL поверх спортивного озера данных и зеркал CRM/интернет-магазина с оркестрацией обновлений в Apache Airflow.",
          "Автоматизировал сборку, резервное копирование и перенос дашбордов на self-hosted DataLens через Python и API; создал единую дизайн-систему кастомных JS/SVG-виджетов."
        ],
        stack: ["Yandex DataLens", "PostgreSQL", "Apache Airflow", "Python", "FastAPI", "React", "SQL"]
      },
      {
        title: "Сквош Субботник",
        period: "Собственный продукт",
        badge: "",
        role: "Co-founder & Product Developer",
        linkText: "squashsubbotnik.ru",
        href: "https://squashsubbotnik.ru",
        extraLinks: [
          { label: "Рейтинг игроков", href: "https://squashsubbotnik.ru/rating" }
        ],
        bullets: [
          "Масштаб продукта: 2 100+ игроков, 1 100+ проведённых событий, 70 000+ матчей и 134 000+ геймов в 14 сквош-клубах из 8 городов.",
          "Спроектировал и разработал платформу end-to-end (FastAPI, PostgreSQL, Redis, React): клиентское веб-приложение, админ-панель, турнирный движок, аналитику посещаемости и удержания.",
          "Участвовал в разработке рейтинговой системы и модели прогнозирования матчей: точность 82% (255 из 311 матчей) против 60% у базового посева на крупнейшем ежегодном сквош-турнире в России (345 участников)."
        ],
        stack: ["FastAPI", "React", "PostgreSQL", "Redis"]
      },
      {
        title: "Racket Vision",
        period: "Pet-проект",
        badge: "",
        role: "Computer Vision",
        linkText: "",
        href: "",
        videoSrc: "assets/racket-vision-demo.mp4",
        videoLabel: "Смотреть демо",
        videoTitle: "Racket Vision — демо",
        bullets: [
          "Разработал гибридный CV-пайплайн анализа видео сквош-матчей (Python, C++17, 5-кадровая CNN на 75 000+ обучающих примерах): повысил точность детекции мяча с 83,2% до 98,2% на 1 774 контрольных кадрах и довёл F1 детекции моментов удара до 91,7% (±200 мс).",
          "Реализовал трекинг игроков, классификацию типов ударов, геометрию корта, тепловые карты T-зоны и веб-интерфейс для разметки и покадрового разбора матчей."
        ],
        stack: ["Python", "C++17", "PyTorch", "Computer Vision", "Web UI"]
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
      description: "Nikita Bykov — Senior Data Analyst. Product analytics, forecasting, content investment evaluation, and analytics engineering."
    },
    ui: {
      printLabel: "Download CV",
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
      tagline: "Product Analytics · Forecasting · Analytics Engineering",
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
      skills: "Technical Skills",
      education: "Education"
    },
    about: [
      [
        { text: "Senior Data Analyst with 5+ years of experience across streaming and e-commerce, and a bachelor's degree from " },
        { text: "MIPT", highlight: true },
        { text: ". I specialize in product analytics, investment evaluation, experimentation, and forecasting." }
      ],
      [
        { text: "I build end-to-end analytics solutions — from methodology and forecasting models to production data marts (ClickHouse, PostgreSQL, Airflow), BI platforms, and internal web tools (FastAPI, React). At " },
        { text: "Okko", highlight: true },
        { text: ", I focus on content investment analytics and audience forecasting; previously worked on seller-facing products at " },
        { text: "Yandex Market", highlight: true },
        { text: " and cross-border logistics at " },
        { text: "Ozon Global", highlight: true },
        { text: " (promoted from intern)." }
      ],
      [
        { text: "Alongside my primary role, I provide analytics and BI consulting for " },
        { text: "FC Dynamo Moscow", highlight: true },
        { text: " (BI platform and scouting web app), run my independent product " },
        { text: "Squash Subbotnik", href: "https://squashsubbotnik.ru" },
        { text: ", and build computer vision tools for match analysis." }
      ]
    ],
    experience: [
      {
        company: "Okko",
        role: "Senior Data Analyst",
        period: "Jan 2025 — Present",
        context: "Content Analytics Team · Streaming Platform",
        badge: "",
        bullets: [
          "Own the analytical methodology for core content metrics — content ROI, user acquisition, and content-driven retention — and deliver recurring executive reporting for the CEO and Chief Producer.",
          "Designed and operationalized a content investment evaluation framework across 16,000+ titles, uniting analytical data marts with the integration of catalog and financial data.",
          "Partnered with the ML team to build forecasting for user acquisition, retention, and viewership across 1-, 2-, and 5-year contract horizons (median MAPE of approximately 3.5% on catalog acquisition/retention curve fits; ≤3% portfolio-level retention forecast error on monthly actuals) and established a statistical benchmark for the ML team.",
          "Evaluated partner and premium subscription economics: quantified acquisition and retention contribution, uncovered rights overlap (up to two-thirds of viewing on a key contract) and spending inefficiencies; ran product studies on cross-promotion during sports broadcasts, cover art impact, and franchise halo effects.",
          "Built an internal web tool, Superset Migrator (Apache Superset REST API, ClickHouse type checks via sqlglot, SQL dry-run, and one-click snapshot rollback), cutting bulk dashboard edits and dataset migrations from hours of manual work to minutes.",
          "Migrated recurring content reporting from legacy scripts to documented ClickHouse data marts, optimized resource-intensive viewership queries (cutting runtime from ~1 hour to a few minutes), and resolved data source discrepancies."
        ],
        stack: ["SQL", "ClickHouse", "Python", "Apache Airflow", "Apache Superset", "A/B Testing", "CatBoost"]
      },
      {
        company: "Yandex Market",
        role: "Product Analyst",
        period: "May 2024 — Dec 2024",
        context: "B2B Analytics Team · E-commerce Marketplace",
        badge: "",
        bullets: [
          "Analyzed the seller onboarding funnel and pinpointed drop-off bottlenecks: product changes driven by the analysis lifted seller profile completion rate by 7% and product listing completeness by 15%.",
          "Evaluated seller adoption of partner API tools and cross-marketplace catalog import flows, driving product improvements for external integrations.",
          "Monitored seller quality KPIs and core B2B metrics, evaluating feature rollouts through A/B experiments; mentored a junior analyst."
        ],
        stack: ["SQL", "ClickHouse", "A/B Testing", "Yandex DataLens"]
      },
      {
        company: "Ozon (Ozon Global)",
        role: "Data Analyst",
        period: "Apr 2021 — May 2024",
        context: "Cross-border E-commerce · Promoted from Data Analyst Intern",
        badge: "",
        bullets: [
          "Reduced average Ozon Global cross-border delivery times by 7 days by partnering with Product to optimize seller logistics settings.",
          "Built recurring seller quality and logistics reporting in Tableau and designed seller segmentation to prioritize quality operations.",
          "Developed internal analytical tools for quality operations specialists, evaluated logistics and product changes via A/B testing, and mentored two early-career analysts."
        ],
        stack: ["Python", "SQL", "Vertica", "PostgreSQL", "Tableau", "A/B Testing"]
      },
      {
        company: "Dastocks",
        role: "Python Developer & Data Engineer",
        period: "Jan 2021 — Aug 2021",
        context: "Financial Data",
        badge: "Project-based",
        bullets: [
          "Built web scraping and parsing pipelines for U.S. Securities and Exchange Commission (SEC) filings.",
          "Designed a relational PostgreSQL schema for storing and analytical querying of extracted financial records."
        ],
        stack: ["Python", "Selenium", "PostgreSQL"]
      }
    ],
    projects: [
      {
        title: "FC Dynamo Moscow",
        period: "Mar 2026 — Present",
        badge: "Part-time Consulting",
        role: "Analytics & BI Consultant · Part-time",
        linkText: "",
        href: "",
        bullets: [
          "Built and maintain a BI platform of 15+ Yandex DataLens dashboards serving most sporting and commercial departments — first team, medical staff, academy analysts, scouting, commercial, and ticketing teams (KPI dashboard, ticketing and attendance forecasting, scouting, post-match and medical reports, merchandise sales, and CRM).",
          "Designed and built an end-to-end web platform for the scouting department (React, FastAPI, PostgreSQL, Docker): player search and comparison on Wyscout, SkillCorner, VAEP, and Transfermarkt data, player profiles, candidate pipelines, shortlists, and scout reports.",
          "Architected PostgreSQL analytical marts on top of the sports data lake and replicated CRM and e-commerce data, orchestrated via Apache Airflow.",
          "Automated dashboard provisioning, backups, and migration to self-hosted DataLens via Python and APIs; established a shared design system for custom JS/SVG widgets."
        ],
        stack: ["Yandex DataLens", "PostgreSQL", "Apache Airflow", "Python", "FastAPI", "React", "SQL"]
      },
      {
        title: "Squash Subbotnik",
        period: "Independent Product",
        badge: "",
        role: "Co-founder & Product Developer",
        linkText: "squashsubbotnik.ru",
        href: "https://squashsubbotnik.ru",
        extraLinks: [
          { label: "Player Rating", href: "https://squashsubbotnik.ru/rating" }
        ],
        bullets: [
          "Product scale: platform serving 2,100+ players, 1,100+ completed events, 70,000+ matches, and 134,000+ games across 14 squash clubs in 8 cities.",
          "Architected and built the full-stack platform (FastAPI, PostgreSQL, Redis, React): player web app, admin panel, tournament engine, plus attendance and retention analytics.",
          "Co-developed the player rating system and match-prediction model: 82% accuracy (255/311 matches) vs 60% baseline seeding at Russia's largest annual squash tournament (345 players)."
        ],
        stack: ["FastAPI", "React", "PostgreSQL", "Redis"]
      },
      {
        title: "Racket Vision",
        period: "Side Project",
        badge: "",
        role: "Computer Vision",
        linkText: "",
        href: "",
        videoSrc: "assets/racket-vision-demo.mp4",
        videoLabel: "Watch demo",
        videoTitle: "Racket Vision — Demo",
        bullets: [
          "Built a hybrid CV pipeline for squash match video analysis (Python, C++17, 5-frame CNN trained on 75,000+ samples): lifted ball detection hit rate from 83.2% to 98.2% on 1,774 held-out frames and reached 91.7% F1 on shot-contact detection (±200 ms).",
          "Implemented player tracking, stroke classification, court geometry, T-zone heatmaps, and a web UI for annotation and frame-by-frame match review."
        ],
        stack: ["Python", "C++17", "PyTorch", "Computer Vision", "Web UI"]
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
