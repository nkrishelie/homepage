import { SiteContent } from '../types';

export const content: SiteContent = {
  personal: {
    name: "Николай Казимиров",
    logoText: "N.K. ⊬ ⊥",
    degree: "Ph.D.",
    headline: "Математическая логика и основания математики",
    tagline: "Научная экспертиза, фундаментальная логика и строгие математические модели.",
    email: "ngoogstein@gmail.com"
  },
  // Новая секция с переводами интерфейса
  ui: {
    headers: {
      services: "Услуги",
      projects: "Цифровые проекты",
      books: "Книги",
      lectures: "Избранные лекции",
      materials: "Материалы",
      about: "Обо мне",
      interests: "Научные интересы",
      contacts: "Контакты"
    },
    buttons: {
      details: "Подробнее",
      watchAll: "Смотреть все лекции на YouTube",
      viewProject: "Открыть проект"
    },
    footer: {
      rights: "Все права защищены."
    }
  },
  navigation: [
    { label: "Услуги", href: "#services" },
    { label: "Проекты", href: "#projects" },
    { label: "Книги", href: "#books" },
    { label: "Лекции", href: "#lectures" },
    { label: "Материалы", href: "#materials", id: "materials" },
    { label: "Обо мне", href: "#about" },
  ],
  services: [
    {
      id: "consulting",
      title: "Научный консалтинг",
      targetAudience: "IT-специалисты, Аналитики, R&D",
      description: "Экспертиза математических моделей и поиск логических ошибок в архитектуре сложных систем.",
      details: [
        "Анализ формальных постановок задач",
        "Помощь в чтении научных статей (Papers review)",
        "Консультации по мат. логике и теории моделей",
        "Устранение пробелов в фундаментальной базе"
      ],
      cta: "Обсудить задачу",
      iconName: "Brain"
    },
    {
      id: "school",
      title: "Индивидуальное наставничество",
      targetAudience: "Персональное обучение",
      description: "Работа над культурой математического мышления. Мы не натаскиваем на тесты, а выстраиваем фундамент для решения нестандартных исследовательских задач.",
      details: [
        "Математическая логика, теория множеств, теория моделей",
        "Линейная алгебра, теория групп, теория вероятностей",
        "Подготовка к ШАД (Математический трек)"
      ],
      cta: "Обсудить задачи",
      iconName: "GraduationCap"
    }
  ],
  projects: [
    {
      id: "nexus",
      title: "Nexus Math",
      description: "Интерактивная 3D-карта оснований математики. Визуализация связей между аксиоматическими системами, теоремами и определениями в виде графа.",
      link: "https://nexus.mathem.at/",
      techStack: "WebGL / 3D Graph",
      vpnRequired: true
    },
    {
      id: "arxiv",
      title: "ArXiv Universe",
      description: "3D-визуализация научного ландшафта на основе данных arXiv.org. Научные дисциплины представлены как планеты-гиганты, а отдельные статьи — как их спутники.",
      link: "https://arxiv.mathem.at/",
      techStack: "Data Viz / Big Data",
      vpnRequired: true
    },
    {
      id: "model-ai",
      title: "Теоретико-модельный ИИ-агент",
      description: "Онлайн-стенд ИИ-агента, строящего внутреннюю первопорядковую теорию незнакомой среды по данным малоразмерного двоичного датчика на примере девяти математических вселенных: выявление предикатов, операций и вычисление аксиом.",
      link: "https://model-ai.mathem.at/",
      techStack: "Model Theory / AI Agent",
      vpnRequired: true
    }
  ],
  books: [
    {
      id: "springer",
      title: "Математика как иностранный",
      role: "Автор",
      year: "2026",
      description: "Архитектура математической мысли. Фундаментальное исследование математики как языковой системы: от синтаксиса формул до семантики формальных теорий. Английское издание уже вышло в [Springer](https://link.springer.com/book/9783032307200) — август 2026. Русское издание готовится к печати.",
      coverImage: "/litres_cover.png",
      link: "/Materials/maglish_index.html",
      type: "Монография",
      promo: {
        code: "SPRAUT",
        text: "Скидка 20% на английское издание по коду",
        note: "Код действует только на link.springer.com — на Amazon, Barnes & Noble и в других магазинах он не сработает. Только для частных покупателей, не суммируется с другими скидками. В странах с законом о фиксированной цене на книги (Германия, Австрия и др.) скидка не действует; возможен региональный НДС.",
        copyLabel: "копировать",
        copiedLabel: "скопировано",
        termsLabel: "Полные условия Springer (англ.)",
        terms: "Please note that promotional coupons are only valid for English-language Springer, Apress, and Palgrave Macmillan books & eBooks and are redeemable on link.springer.com only. Titles affected by fixed book price laws, forthcoming titles and titles temporarily not available on Springer Nature Link are excluded from promotions, as are reference works, handbooks, encyclopedias, subscriptions, or bulk purchases. The currency in which your order will be invoiced depends on the billing address associated with the payment method used, not necessarily your home currency. Regional VAT/tax may apply. Promotional prices may change due to exchange rates. Promotions are valid for individual customers only. Booksellers, book distributors, and institutions such as libraries and corporations please visit springernature.com/contact-us. Promotions do not work in combination with other discounts or gift cards."
      }
    },
    {
      id: "savvateev",
      title: "Введение в настоящую математику",
      role: "Соавтор",
      year: "2022",
      description: "Совместно с А.В. Савватеевым. Пособие по мотивам курса «100 уроков математики».",
      coverImage: "/savvateev.png",
      link: "/100_final.pdf",
      type: "Бестселлер"
    },
    {
      id: "archetypes",
      title: "Архетипы математики",
      role: "Автор",
      year: "2019",
      description: "Монография: общие методы, приемы, конструкции, идеи математики и ее оснований. (М.: Юстицинформ).",
      coverImage: "/archetypes.png",
      link: "/book",
      type: "Монография"
    },
//    {
//      id: "calculus",
//      title: "Математический анализ",
//      role: "Составитель/лектор",
//      year: "2002",
//      description: "Конспект лекций для первого курса специальности «физика».",
//      coverImage: "/calculus-cover.png",
//      link: "/mathan.pdf",
//      type: "Конспект"
//    },
    {
      id: "phd-thesis",
      title: "Леса Гальтона — Ватсона и случайные подстановки",
      role: "PhD Thesis",
      year: "2003",
      description: "Автореферат диссертации на соискание ученой степени кандидата физико-математических наук.",
      coverImage: "/thesis-cover.png",
      link: "/kdar.pdf",
      type: "Автореферат диссертации"
    },
  ],
  lectures: [
    {
      id: "game",
      title: "Игра Эренфойхта-Фраиссе",
      thumbnail: "https://img.youtube.com/vi/FN_Sw4pKmZk/maxresdefault.jpg",
      duration: "Лекция",
      platform: "YouTube",
      link: "https://youtu.be/FN_Sw4pKmZk"
    },
    {
      id: "cantor",
      title: "Теорема Кантора-Бернштейна",
      thumbnail: "https://img.youtube.com/vi/2S-ofA4SRcY/maxresdefault.jpg",
      duration: "Лекция",
      platform: "YouTube",
      link: "https://youtu.be/2S-ofA4SRcY"
    },
    {
      id: "godel",
      title: "Вторая теорема Гёделя о неполноте",
      thumbnail: "https://img.youtube.com/vi/KhaYjR2sCEY/maxresdefault.jpg",
      duration: "Лекция",
      platform: "YouTube",
      link: "https://www.youtube.com/watch?v=KhaYjR2sCEY"
    }
  ],
  about: {
    bio: "Кандидат физико-математических наук. Окончил матфак ПетрГУ и аспирантуру КарНЦ РАН. Опыт изучения немецкого языка в TU Graz (Austria) вдохновил меня на написание книги «Math as a Foreign Language» (Springer, вышла). Специализируюсь на основаниях математики, теории моделей и популяризации науки. Открыт к отдельным академическим и консалтинговым проектам.",
    interests: [
      "Математическая логика",
      "Теория множеств",
      "Теория моделей",
      "Теория доказательств",
      "Основания математики",
      "Computer Science"
    ],
    socials: [
      { label: "Telegram", href: "https://t.me/mathreisender" },
      { label: "Telegram-канал", href: "https://t.me/mathreisender_geschwaetz" },
      { label: "YouTube", href: "https://www.youtube.com/@reisedurchdiemathe" },
      { label: "Email", href: "mailto:ngoogstein@gmail.com" },
      // Добавляем новые пункты для баланса:
      { label: "LinkedIn", href: "https://www.linkedin.com/in/nikolai-kazimirov/" },
      { label: "GitHub", href: "https://github.com/nkrishelie" }, // Если есть
      { label: "ORCID", href: "https://orcid.org/0000-0002-1784-2293" },
      { label: "Новости", href: "/news.html" }
    ]
  },
  // Добавить в конец объекта content, перед закрывающей скобкой };
  portfolio: {
    header: {
      title: "Николай Казимиров",
      subtitle: "Data Scientist / Product Owner / Head of Content",
      back: "Вернуться на главную",
      download: "Скачать резюме"
    },
    summary: {
      title: "Обо мне",
      text: "Руководитель направления аналитики данных с более чем 7-летним опытом проектирования и внедрения end-to-end аналитических экосистем на Google Cloud Platform (GCP). Строю масштабируемые BI-решения, автоматизирую ETL-процессы и помогаю принимать продуктовые решения на основе дашбордов в Looker Studio и DataLens. Кандидат физико-математических наук, специализируюсь на прикладных статистических методах и математической логике и умею соединять строгие модели с бизнес-результатом. Открыт к релокации и оформлению Blue Card."
    },
    experience: {
      title: "Опыт работы",
      items: [
        {
          role: "Руководитель отдела аналитики и контента",
          company: "Softline (цифровые решения и сервисы, 5000+ сотрудников), Москва",
          period: "Март 2014 – Наст. время",
          description: [
            "Запустил корпоративную AI-платформу (Open WebUI, LiteLLM, Dify, OpenRouter), переведя разрозненное использование личных аккаунтов ChatGPT в централизованное решение с ролями доступа, учетом затрат на пользователя и RAG-интеграцией с внутренней документацией.",
            "Организовал внедрение BI-платформы на базе Google Cloud Platform (GCP), что позволило сократить долю ручных ETL-процедур (включая веб-скрейпинг) на 50–70%.",
            "Сконструировал и поддерживаю более 70 дашбордов в Looker Studio и DataLens для мониторинга ключевых eCommerce-метрик.",
            "Разработал и внедрил систему алертов для раннего обнаружения проблем в корзине интернет-магазинов.",
            "Руководил кросс-функциональной командой ~20 человек (контент-менеджеры и аналитики), выстраивая процессы под бизнес-цели.",
            "Развивал внутреннюю систему управления ценами и ассортиментом (MCF), автоматизировав матчинг и ценообразование по всем витринам.",
            "Построил и внедрил дашборды с прогнозами продаж ключевых витрин на Python с использованием моделей Хольта–Уинтерса."
          ]
        },
        {
          role: "Ведущий категорийный менеджер",
          company: "Utinet (маркетплейс, 500+ сотрудников), Москва",
          period: "Июнь 2011 – Ноябрь 2013",
          description: [
            "Разработал и внедрил более 100 категорий компьютерной техники с детальными спецификациями, сформировав ассортимент свыше 100 000 позиций.",
            "Спроектировал и запустил сотни поисковых метрик по техническим характеристикам, что значительно повысило релевантность поиска и увеличило конверсию в 2–3 раза."
          ]
        },
        {
          role: "Content Engineer",
          company: "it4profit",
          period: "Мар 2004 – Июн 2011",
          description: [
            "Техническая работа с контентом: Управление базами данных товаров и спецификациями.",
            "Автоматизация: Настройка процессов обработки и импорта данных.",
            "Переход из академии в IT-сектор."
          ]
        },
      ]
    },
    skills: {
      title: "Навыки и технологии",
      stack: [
        "Python (Pandas, NumPy, Scikit-learn)",
        "Google BigQuery / SQL",
        "ClickHouse / Redshift", 
        "Looker Studio / DataLens",
        "ETL / Web Scraping (BeautifulSoup)",
        "Statistical Modelling",
        "Team Leadership"
      ]
    },
    languages: {
      title: "Владение языками",
      items: [
        { language: "Русский", level: "Родной" },
        { language: "English", level: "Fluent (Свободный)" },
        { language: "Deutsch", level: "B1/B2 (TU Graz)" }, // Важно для Австрии!
      ]
    },
    certs: {
      title: "Сертификаты и курсы",
      items: [
        { title: "Google Cloud Data Engineering Specialization", issuer: "Coursera / Google Cloud", year: "2023", url: "https://www.coursera.org/account/accomplishments/professional-cert/DGXKMB8HYXT6" },
        { title: "Building Batch Data Pipelines on Google Cloud", issuer: "Coursera", year: "2023", url: "https://www.coursera.org/account/accomplishments/verify/SLK3DSJBCSKZ" },
        { title: "Analyzing and Visualizing Data in Looker", issuer: "Coursera / Google Cloud", year: "2023", url: "https://www.coursera.org/account/accomplishments/verify/KMVE5LPZAJ3P" },
        { title: "Data Scientist with Python", issuer: "DataCamp", year: "2023", url: "https://www.datacamp.com/statement-of-accomplishment/track/821d7d61d9fe513b92eedc295d00da14db13a624" },
        { title: "Data Analyst", issuer: "DataCamp", year: "2023", url: "https://www.datacamp.com/statement-of-accomplishment/track/a0c70a9453e60b9a639132b3acc2276b2524dc03" },
        { title: "Introduction to Tableau", issuer: "DataCamp", year: "2022" }
      ]
    }
  },
  // В src/data/content.ts внутри объекта content:

  bookPage: {
    title: "Архетипы математики",
    subtitle: "Монография",
    description: "В книге на примере изучения логики, теории множеств, алгебры, геометрии, анализа и теории графов рассматриваются общие характерные приемы и методы конструирования математических объектов — так называемые архетипы. Материал представлен как на наивном, так и на строгом уровне. Особое внимание уделено аксиоме выбора, теореме Гудстейна и Великой Теореме Ферма для n=3, 4.",
    authorBio: "Николай И. Казимиров — кандидат физико-математических наук, специалист по основаниям математики, теории моделей и прикладным статистическим методам. Окончил математический факультет ПетрГУ и аспирантуру Института прикладных математических исследований КарНЦ РАН. Помимо академической работы, развивает аналитические экосистемы на Google Cloud Platform и популяризирует математику через книги и лекции.",
    mentorship: {
      title: "Индивидуальные занятия",
      text: "Работаю индивидуально с теми, кто хочет понять математику глубже — не как набор формул, а как язык мышления. Среди учеников — программисты, философы, исследователи из смежных областей."
    },
    downloadButton: "Скачать книгу (PDF)",
    back: "Вернуться на главную",
    ui: {
      tabDescription: "Описание",
      tabSections: "Разделы"
    },
    stats: {
      pages: "612 страниц",
      images: "83 схемы",
      sources: "126 источников",
      archetypes: "34 архетипа"
    },
    chapters: [
      {
        id: "1",
        title: "Глава 1. Множества и мультимножества",
        description: "Речь идет о формальном языке математики – теории множеств. Сначала мы оперируем «наивным» понятием множества, вводим грамматику языка, затем подробно рассматриваем аксиоматику теории множеств (ZFC).",
        sections: [
          "1. Наследственно-конечные множества",
          "2. Аксиоматика Цермело-Френкеля",
          "3. Основные инструменты",
          "4. Универсумы и мультимножества"
        ],
        icon: "/emptyset.png"
      },
      {
        id: "2",
        title: "Глава 2. Числа",
        description: "Глава посвящена «линейным» числам, т. е. числам, упорядоченным отношением линейного порядка. Начиная от натуральных чисел и ординалов, мы продвигаемся через рациональные и действительные к сюрреальным числам.",
        sections: [
          "1. Арифметика порядковых чисел",
          "2. Кардинальная арифметика",
          "3. Немного теории чисел",
          "4. Числовые структуры"
        ],
        icon: "/Aleph.png"
      },
      {
        id: "3",
        title: "Глава 3. Дальнейшие обобщения чисел",
        description: "Рассматриваем ряд алгебраических конструкций и на их основе изучаем некоторые числовые структуры, которые на первый взгляд трудно отнести к числам (например, многочлены и матрицы).",
        sections: [
          "1. Окно в общую алгебру",
          "2. Матричное представление чисел",
          "3. Гауссовы целые числа",
          "4. Целые числа Эйзенштейна",
          "5. Линейные пространства и операторы",
          "6. Экскурс в геометрию",
          "7. Многочлены",
          "8. Группы: завершающий аккорд",
          "9. Числовые архетипы"
        ],
        icon: "/Zi.png"
      },
      {
        id: "4",
        title: "Глава 4. Матлогика. Исчисления I",
        description: "Посвящена основаниям математики и связанным с ними исчислениям. По сути, все это — набор методов работы с числами и их символикой, набор алгоритмов и задач, посвященных проблемам разрешимости.",
        sections: [
          "1. Исчисления высказываний и предикатов",
          "2. Аксиома выбора: полезная и странная",
          "3. Вычислимость и доказуемость"
        ],
        icon: "/ModusPonens.png"
      },
      {
        id: "5",
        title: "Глава 5. Анализ. Исчисления II",
        description: "Пространства и отображения. Преобразования пространств. Конечные разности и вариации. Вероятности. Несколько слов об общей картине.",
        sections: [
          "1. Пространства и отображения",
          "2. Преобразования пространств",
          "3. Конечные разности и вариации",
          "4. Вероятности",
          "5. Несколько слов об общей картине"
        ],
        icon: "/Integral.png"
      },
      {
        id: "6",
        title: "Глава 6. Графы",
        description: "Подходы к определению. Обычные графы. Вероятности на графах (Случайные графы).",
        sections: [
          "1. Подходы к определению",
          "2. Обычные графы",
          "3. Вероятности на графах"
        ],
        icon: "/Graph.png"
      }
    ]
  },
  materials: {
    sectionTitle: "Материалы для работы над понятийным аппаратом",
    sectionIntro:
      "Подборка текстовых материалов и контрольных вопросов по основаниям и смежным темам: страницы открываются отдельно; тесты — через Google Forms.",
    menuOverview: "К обзору на странице",
    linkOpensNewTabHint: "Откроется в новой вкладке",
    practiceTestsHeading: "Тесты (Google Forms)",
    practiceTests: [
      {
        title: "Основания математики, часть 1",
        url: "https://docs.google.com/forms/d/e/1FAIpQLSfeSoL7Zm0Z6wDoyqMAIundY0SsmOrz8HXin74AWFpnjjF4lA/viewform?usp=dialog",
      },
      {
        title: "Основания математики, часть 2",
        url: "https://docs.google.com/forms/d/e/1FAIpQLSeBjYS3UzkJ_D8oXrf6AMFAkUanAlM5jmrClWYze1MnMrZGSg/viewform?usp=dialog",
      },
    ],
  },
};
