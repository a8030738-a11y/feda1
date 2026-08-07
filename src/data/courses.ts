import { Course } from '../types';

export const initialCourses: Course[] = [
  // --- LANGUAGES ---
  {
    id: 'de-general',
    title: {
      fr: 'Allemand Général & Communication (A1 - B2)',
      ar: 'اللغة الألمانية العامة والتواصل (A1 - B2)',
      en: 'General German & Communication (A1 - B2)'
    },
    category: 'languages',
    subcategory: 'Allemand',
    level: {
      fr: 'Tous Niveaux (Débutant à Avancé)',
      ar: 'جميع المستويات (من المبتدئ إلى المتقدم)',
      en: 'All Levels (Beginner to Advanced)'
    },
    duration: {
      fr: '3 à 6 Mois (3h/semaine)',
      ar: '3 إلى 6 أشهر (3 ساعات/أسبوع)',
      en: '3 to 6 Months (3h/week)'
    },
    schedule: {
      fr: 'Matin, Soir ou Samedi',
      ar: 'صباحاً، مساءً أو يوم السبت',
      en: 'Morning, Evening or Saturday'
    },
    image: 'https://images.unsplash.com/photo-1527866512907-a35a62a0f6c5?auto=format&fit=crop&w=800&q=80',
    shortDescription: {
      fr: 'Apprenez la langue allemande pour vos projets d\'études ou de travail en Allemagne. Accent sur la grammaire et la pratique orale.',
      ar: 'تعلم اللغة الألمانية لمشاريع الدراسة أو العمل بالمانيا. تركيز على القواعد والتواصل الشفهي.',
      en: 'Master the German language for work or study abroad. Strong focus on grammar and practical oral communication.'
    },
    fullDescription: {
      fr: 'Cette formation complète en langue allemande est structurée par modules progressifs pour vous permettre d\'acquérir les compétences linguistiques écrites et orales nécessaires pour voyager, étudier ou travailler.',
      ar: 'هذا التكوين الشامل في اللغة الألمانية مقسم إلى وحدات تدريجية تمكنك من اكتساب المهارات اللغوية الكتابية والشفهية للعمل أو الدراسة.',
      en: 'Comprehensive German training designed to guide students from foundational grammar to fluent conversational capabilities.'
    },
    objectives: {
      fr: [
        'Maitriser les bases de la grammaire et du vocabulaire quotidien allemand',
        'Exprimer ses idées avec aisance lors d\'entretiens et de conversations courant',
        'Rédiger des e-mails et lettres de motivation professionnelles en allemand',
        'Développer une prononciation fluide et une bonne compréhension auditive'
      ],
      ar: [
        'إتقان قواعد اللغة المفاهيمية والمفردات اليومية بالألمانية',
        'التعبير عن الأفكار بطلاقة في المقابلات والمحادثات اليومية',
        'كتابة الرسائل الإلكترونية وسير الذاتية باللغة الألمانية',
        'تطوير النطق السليم والفهم السمعي المتكامل'
      ],
      en: [
        'Master German grammar rules and everyday essential vocabulary',
        'Express complex ideas confidently in interviews and meetings',
        'Draft professional emails and motivation letters in German',
        'Develop natural oral fluency and active listening comprehension'
      ]
    },
    modules: {
      fr: [
        'Module 1: Bases grammaticales & vocabulaire de présentation (A1)',
        'Module 2: Structures de phrases & communication du quotidien (A2)',
        'Module 3: Expression orale avancée & rédaction (B1)',
        'Module 4: Allemand professionnel & préparation aux entretiens (B2)'
      ],
      ar: [
        'الوحدة 1: القواعد الأساسية ومفردات التعارف (A1)',
        'الوحدة 2: تركيب الجمل والتواصل اليومي (A2)',
        'الوحدة 3: التعبير الشفهي المتقدم والكتابة (B1)',
        'الوحدة 4: الألمانية المهنية والاستعداد للمقابلات (B2)'
      ],
      en: [
        'Module 1: Basic grammar & intro vocabulary (A1)',
        'Module 2: Sentence structures & daily conversations (A2)',
        'Module 3: Advanced oral expression & writing (B1)',
        'Module 4: Business German & interview preparation (B2)'
      ]
    },
    certificateType: {
      fr: 'Attestation de Formation en Langue Allemande',
      ar: 'شهادة تكوين في اللغة الألمانية',
      en: 'Certificate of Completion in German Language'
    },
    popular: true,
    featured: true
  },
  {
    id: 'fr-business',
    title: {
      fr: 'Français Général & Communication Professionnelle',
      ar: 'اللغة الفرنسية العامة والتواصل المهني',
      en: 'General & Business French Communication'
    },
    category: 'languages',
    subcategory: 'Français',
    level: {
      fr: 'Débutant, Intermédiaire & Avancé',
      ar: 'مبتدئ، متوسط ومتقدم',
      en: 'Beginner, Intermediate & Advanced'
    },
    duration: {
      fr: '3 Mois (4h/semaine)',
      ar: '3 أشهر (4 ساعات/أسبوع)',
      en: '3 Months (4h/week)'
    },
    schedule: {
      fr: 'Cours du Soir ou Samedi/Dimanche',
      ar: 'حُصص مسائية أو نهاية الأسبوع',
      en: 'Evening classes or Weekend'
    },
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    shortDescription: {
      fr: 'Renforcez votre aisance à l\'oral et votre rédaction administrative en français pour booster votre carrière professionnelle.',
      ar: 'عزز طلاقتك الشفهية والكتابية الإدارية بالفرنسية للارتقاء بمسارك المهني.',
      en: 'Improve your spoken and written French fluency for corporate and professional workplace success.'
    },
    fullDescription: {
      fr: 'Un programme intensif axé sur la prise de parole en public, la rédaction de compte-rendus, e-mails et la prise de confiance lors des entretiens d\'embauche.',
      ar: 'برنامج مكثف يركز على التحدث أمام الجمهور، كتابة التقارير، الرسائل الإلكترونية واكتساب الثقة في المقابلات.',
      en: 'Intensive French program focused on public speaking, report writing, professional emails, and job interviews.'
    },
    objectives: {
      fr: [
        'Corriger les fautes de syntaxe et enrichir son vocabulaire professionnel',
        'Prendre la parole avec assurance devant un auditoire ou en réunion',
        'Rédiger des courriels administratifs impeccables et structurés'
      ],
      ar: [
        'تصحيح الأخطاء اللغوية وإغناء الرصيد المعرفي المهني',
        'التحدث بثقة أمام الجمهور وفي الاجتماعات الرسمية',
        'تحرير رسائل ومراسلات إدارية سليمة ومُنظمة'
      ],
      en: [
        'Eliminate syntax mistakes and build business terminology',
        'Speak confidently during meetings and presentations',
        'Draft flawless administrative and commercial emails'
      ]
    },
    modules: {
      fr: [
        'Module 1: Remise à niveau grammaticale et conjugaison',
        'Module 2: Communication orale et mises en situation',
        'Module 3: Écrits professionnels (CV, Lettre de motivation, E-mails)',
        'Module 4: Techniques de présentation & négociation'
      ],
      ar: [
        'الوحدة 1: مراجعة القواعد والتحويل اللغوي',
        'الوحدة 2: التواصل الشفهي والمحاكاة التفاعلية',
        'الوحدة 3: الكتابة المهنية (السيرة الذاتية، الرسائل الإدارية)',
        'الوحدة 4: تقنيات العرض والتفاوض بالفرنسية'
      ],
      en: [
        'Module 1: Grammar refresher & active conjugation',
        'Module 2: Spoken interaction & real-life simulations',
        'Module 3: Business correspondence (Resume, Cover letter, Email)',
        'Module 4: Presentation techniques & business negotiation'
      ]
    },
    certificateType: {
      fr: 'Attestation de Formation en Langue Française',
      ar: 'شهادة تكوين في اللغة الفرنسية',
      en: 'Certificate of Completion in French Language'
    },
    popular: true,
    featured: true
  },
  {
    id: 'en-general',
    title: {
      fr: 'Anglais Général & Business Speaking',
      ar: 'اللغة الإنجليزية العامة وتواصل الأعمال',
      en: 'General & Business English Speaking'
    },
    category: 'languages',
    subcategory: 'Anglais',
    level: {
      fr: 'Tous Niveaux (A1 - C1)',
      ar: 'جميع المستويات (A1 - C1)',
      en: 'All Levels (A1 - C1)'
    },
    duration: {
      fr: '3 Mois (3h/semaine)',
      ar: '3 أشهر (3 ساعات/أسبوع)',
      en: '3 Months (3h/week)'
    },
    schedule: {
      fr: 'Matin, Soir ou Week-end',
      ar: 'صباحاً، مساءً أو نهاية الأسبوع',
      en: 'Morning, Evening or Weekend'
    },
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    shortDescription: {
      fr: 'Développez votre anglais oral et écrit avec des méthodes interactives modernes axées sur la pratique.',
      ar: 'طور لغتك الإنجليزية شفهياً وكتابياً بطرق تفاعلية حديثة تركز على الممارسة التطبيقية.',
      en: 'Develop spoken and written English fluency with interactive and practice-based learning methods.'
    },
    fullDescription: {
      fr: 'Le programme d\'anglais FEDA combine travail de la prononciation, simulations de conversations et préparation au monde du travail international.',
      ar: 'يجمع برنامج الإنجليزية بمركز FEDA بين النطق السليم، محاكاة المحادثات والاستعداد لسوق الشغل الدولي.',
      en: 'FEDA English program combines pronunciation practice, conversational drills, and corporate skills.'
    },
    objectives: {
      fr: [
        'S\'exprimer spontanément sans blocage en anglais',
        'Comprendre des conversations et médias anglophones',
        'Maitriser le vocabulaire du monde des affaires'
      ],
      ar: [
        'التحدث بتلقائية وبدون خوف باللغة الإنجليزية',
        'فهم المحادثات والوسائط باللغة الإنجليزية',
        'إتقان مصطلحات عالم الأعمال والتواصل'
      ],
      en: [
        'Speak spontaneously without language barriers',
        'Comprehend native English speakers and media',
        'Master business English terminology for work'
      ]
    },
    modules: {
      fr: [
        'Module 1: Everyday English & Grammar foundations',
        'Module 2: Conversational fluency & Listening skills',
        'Module 3: Business Communication & Email writing',
        'Module 4: Public speaking & Interview techniques'
      ],
      ar: [
        'الوحدة 1: الإنجليزية اليومية أساسيات القواعد',
        'الوحدة 2: المحادثة الشفهية ومهارات الاستماع',
        'الوحدة 3: التواصل في الأعمال وكتابة الإيميلات',
        'الوحدة 4: التحدث أمام الجمهور وتقنيات المقابلات'
      ],
      en: [
        'Module 1: Everyday English & Grammar foundations',
        'Module 2: Conversational fluency & Listening skills',
        'Module 3: Business Communication & Email writing',
        'Module 4: Public speaking & Interview techniques'
      ]
    },
    certificateType: {
      fr: 'Attestation de Formation en Langue Anglaise',
      ar: 'شهادة تكوين في اللغة الإنجليزية',
      en: 'Certificate of Completion in English Language'
    },
    popular: true,
    featured: true
  },
  {
    id: 'es-general',
    title: {
      fr: 'Espagnol Général & Conversation Pratique',
      ar: 'اللغة الإسبانية العامة والمحادثة التطبيقية',
      en: 'General Spanish & Practical Conversation'
    },
    category: 'languages',
    subcategory: 'Espagnol',
    level: {
      fr: 'Débutant & Intermédiaire',
      ar: 'مبتدئ ومتوسط',
      en: 'Beginner & Intermediate'
    },
    duration: {
      fr: '3 Mois (3h/semaine)',
      ar: '3 أشهر (3 ساعات/أسبوع)',
      en: '3 Months (3h/week)'
    },
    schedule: {
      fr: 'Soirée ou Samedi',
      ar: 'مساءً أو يوم السبت',
      en: 'Evening or Saturday'
    },
    image: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=800&q=80',
    shortDescription: {
      fr: 'Apprenez la langue espagnole rapidement pour vos voyages, échanges commerciaux ou projets personnels.',
      ar: 'تعلم اللغة الإسبانية بسرعة للسفر، المبادلات التجارية أو المشاريع الشخصية.',
      en: 'Learn Spanish quickly for travel, commercial trade, or personal development.'
    },
    fullDescription: {
      fr: 'Apprentissage dynamique de l\'espagnol avec cours oraux, immersion culturelle et mise en pratique immédiate.',
      ar: 'تعلم ديناميكي للإسبانية مع حُصص شفهية، وتطبيق مباشر في محادثات حية.',
      en: 'Dynamic Spanish course emphasizing everyday conversation and real-life scenarios.'
    },
    objectives: {
      fr: [
        'Tenir une conversation fluide en espagnol',
        'Maitriser les formes conjuguées de base',
        'Comprendre les expressions idiomatiques'
      ],
      ar: [
        'إجراء محادثة سلسة باللغة الإسبانية',
        'إتقان تصريف الأفعال الأساسية',
        'فهم التعبيرات اليومية والشائعة'
      ],
      en: [
        'Hold fluent conversations in Spanish',
        'Master essential verbs and syntax',
        'Understand common cultural expressions'
      ]
    },
    modules: {
      fr: [
        'Module 1: Vocabulaire de base & prononciation',
        'Module 2: Dialogue et situations quotidiennes',
        'Module 3: Consolidation grammaticale et lecture'
      ],
      ar: [
        'الوحدة 1: المفردات الأساسية والنطق الصحيح',
        'الوحدة 2: الحوار والمواقف اليومية',
        'الوحدة 3: ترسيخ القواعد والقراءة'
      ],
      en: [
        'Module 1: Core vocabulary & Spanish phonetics',
        'Module 2: Dialogue & daily life scenarios',
        'Module 3: Grammar reinforcement & reading'
      ]
    },
    certificateType: {
      fr: 'Attestation de Formation en Langue Espagnole',
      ar: 'شهادة تكوين في اللغة الإسبانية',
      en: 'Certificate of Completion in Spanish Language'
    }
  },

  // --- PROFESSIONAL TRAINING & IT ---
  {
    id: 'pro-excel-office',
    title: {
      fr: 'Pack Bureautique & Excel Avancé (Microsoft Office)',
      ar: 'دورة المكتبات وإكسيل المتقدم (Microsoft Office)',
      en: 'Office Automation & Advanced Excel Masterclass'
    },
    category: 'professional',
    subcategory: 'Informatique',
    level: {
      fr: 'Tous Niveaux',
      ar: 'جميع المستويات',
      en: 'All Levels'
    },
    duration: {
      fr: '2 Mois (4h/semaine)',
      ar: 'شهرين (4 ساعات/أسبوع)',
      en: '2 Months (4h/week)'
    },
    schedule: {
      fr: 'Semaine (Matin / Soir) ou Samedi',
      ar: 'خلال الأسبوع (صباحاً/مساءً) أو السبت',
      en: 'Weekday or Saturday'
    },
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
    shortDescription: {
      fr: 'Maitrisez Excel, Word et PowerPoint pour gérer vos données, tableaux de bord et présentations professionnelles.',
      ar: 'أتقن إكسيل، وورد وبوربوينت لإدارة البيانات، الجداول التفاعلية والعروض المهنية.',
      en: 'Master Excel, Word, and PowerPoint to build data dashboards, reports, and high-impact presentations.'
    },
    fullDescription: {
      fr: 'Une formation 100% pratique sur ordinateurs individuels. Apprenez les formules avancées Excel (RECHERCHEV, INDEX/MATCH, Tableaux Croisés Dynamiques), la mise en page Word complexe et les présentations percutantes PowerPoint.',
      ar: 'تكوين تطبيقي 100% على حواسيب فردية. تعلم صيغ إكسيل المتقدمة، الجداول المحورية، وتنسيق التقارير الاحترافية.',
      en: 'Fully practical hands-on IT training on dedicated workstations covering advanced formulas, pivot tables, and document design.'
    },
    objectives: {
      fr: [
        'Concevoir des tableaux de bord dynamiques et formules complexes sur Excel',
        'Mettre en page des rapports professionnels et lettres officielles sur Word',
        'Créer des présentations graphiques attrayantes et animées sur PowerPoint'
      ],
      ar: [
        'تصميم لوحات قيادة وجداول تفاعلية باستعمال إكسيل',
        'تنسيق التقارير والرسائل الرسمية باحترافية على وورد',
        'إنشاء عروض تقديمية جذابة ومتحركة على بوربوينت'
      ],
      en: [
        'Build automated Excel spreadsheets with VLOOKUP, Pivot Tables, and charts',
        'Design professional multi-page business reports in Microsoft Word',
        'Create engaging corporate slideshows in Microsoft PowerPoint'
      ]
    },
    modules: {
      fr: [
        'Module 1: Microsoft Word (Mise en page, sommaires automatiques, publipostage)',
        'Module 2: Microsoft Excel Débutant (Calculs, fonctions SI, SOMME, MOYENNE)',
        'Module 3: Excel Avancé (RECHERCHEV, TCD, Graphiques, Filtres avancés)',
        'Module 4: Microsoft PowerPoint (Design, animations et présentations oral)'
      ],
      ar: [
        'الوحدة 1: مايكروسوفت وورد (التنسيق، الفهارس الأوتوماتيكية)',
        'الوحدة 2: مايكروسوفت إكسيل الأساسي (الحسابات والدوال)',
        'الوحدة 3: إكسيل المتقدم (الجداول المحورية، التصفية والدوال المركبة)',
        'الوحدة 4: مايكروسوفت بوربوينت (التصميم، التنشيط والعرض)'
      ],
      en: [
        'Module 1: Microsoft Word (Page layout, styles, automated tables)',
        'Module 2: Excel Fundamentals (Functions, formatting, logic)',
        'Module 3: Advanced Excel (Pivot tables, VLOOKUP, data charts)',
        'Module 4: PowerPoint Masterclass (Slide design & delivery)'
      ]
    },
    certificateType: {
      fr: 'Attestation de Formation en Bureautique & Excel Avancé',
      ar: 'شهادة تكوين في المكتبات وإكسيل المتقدم',
      en: 'Certificate of Completion in Office Automation & Advanced Excel'
    },
    popular: true,
    featured: true
  },
  {
    id: 'pro-digital-skills',
    title: {
      fr: 'Compétences Informatiques & Outils Numériques',
      ar: 'المهارات المعلوماتية والأدوات الرقمية',
      en: 'Digital Skills & Computer Fundamentals'
    },
    category: 'professional',
    subcategory: 'Informatique',
    level: {
      fr: 'Débutant à Intermédiaire',
      ar: 'من المبتدئ إلى المتوسط',
      en: 'Beginner to Intermediate'
    },
    duration: {
      fr: '2 Mois (3h/semaine)',
      ar: 'شهرين (3 ساعات/أسبوع)',
      en: '2 Months (3h/week)'
    },
    schedule: {
      fr: 'Semaine ou Samedi',
      ar: 'خلال الأسبوع أو السبت',
      en: 'Weekday or Saturday'
    },
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    shortDescription: {
      fr: 'Maîtrisez l\'utilisation de l\'ordinateur, la gestion de fichiers, la sécurité en ligne et les outils d\'organisation modernes.',
      ar: 'أتقن استخدام الحاسوب، إدارة الملفات، الأمان الرقمي وأدوات التنظيم الحديثة.',
      en: 'Master computer usage, file management, cyber hygiene, and modern collaborative digital tools.'
    },
    fullDescription: {
      fr: 'Cette formation prépare aux compétences essentielles requises dans tout environnement de travail moderne : systèmes Windows, Cloud, messagerie et recherche Web efficace.',
      ar: 'يعدك هذا التكوين للمهارات الرقمية الضرورية في أي بيئة عمل حديثة: نظام ويندوز، التخزين السحابي والبريد الإلكتروني.',
      en: 'Essential digital literacy for modern workplaces including OS navigation, cloud storage, and email etiquette.'
    },
    objectives: {
      fr: [
        'Naviguer avec sécurité sur Internet et gérer la messagerie professionnelle',
        'Organiser et sécuriser ses documents sur ordinateurs et Cloud',
        'Utiliser des outils de travail collaboratifs en ligne'
      ],
      ar: [
        'التصفح الآمن للإنترنت وإدارة البريد الإلكتروني المهني',
        'تنظيم وحماية المستندات على الحاسوب والسحابة الرقمية',
        'استخدام أدوات العمل الجماعي عبر الإنترنت'
      ],
      en: [
        'Navigate the web safely and handle professional email',
        'Organize and backup files locally and on cloud platforms',
        'Use collaborative cloud tools for remote teamwork'
      ]
    },
    modules: {
      fr: [
        'Module 1: Environnement Windows & Gestion de fichiers',
        'Module 2: Navigation Web & Recherche d\'information efficace',
        'Module 3: Messagerie électronique & Sécurité informatique de base',
        'Module 4: Outils cloud (Google Drive, OneDrive, travail partagé)'
      ],
      ar: [
        'الوحدة 1: نظام ويندوز وإدارة الملفات',
        'الوحدة 2: تصفح الإنترنت والبحث الفعال عن المعلومات',
        'الوحدة 3: البريد الإلكتروني والأمان المعلوماتي الأساسي',
        'الوحدة 4: الأدوات السحابية والعمل المشترك'
      ],
      en: [
        'Module 1: Windows OS & File management basics',
        'Module 2: Web browsing & efficient online research',
        'Module 3: Email protocols & cybersecurity fundamentals',
        'Module 4: Cloud productivity tools (Google Drive, OneDrive)'
      ]
    },
    certificateType: {
      fr: 'Attestation de Formation en Compétences Numériques',
      ar: 'شهادة تكوين في المهارات الرقمية',
      en: 'Certificate of Completion in Digital Skills'
    }
  },
  {
    id: 'pro-soft-skills',
    title: {
      fr: 'Communication Professionnelle, Soft Skills & Techniques de Recherche d\'Emploi',
      ar: 'التواصل المهني، المهارات الذاتية وتقنيات البحث عن شغل',
      en: 'Professional Communication, Soft Skills & Job Search Techniques'
    },
    category: 'professional',
    subcategory: 'Développement Personnel',
    level: {
      fr: 'Tous Niveaux (Étudiants & Chercheurs d\'emploi)',
      ar: 'جميع المستويات (الطلاب والباحثون عن عمل)',
      en: 'All Levels (Students & Job Seekers)'
    },
    duration: {
      fr: '1 Mois (4h/semaine)',
      ar: 'شهر واحد (4 ساعات/أسبوع)',
      en: '1 Month (4h/week)'
    },
    schedule: {
      fr: 'Samedi ou Dimanche',
      ar: 'السبت أو الأحد',
      en: 'Weekend intensive'
    },
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
    shortDescription: {
      fr: 'Rédigez un CV percutant, réussissez vos entretiens d\'embauche et développez votre intelligence relationnelle.',
      ar: 'قم بإعداد سيرة ذاتية ممتازة، واجتز مقابلات التوظيف بنجاح مع تطوير مهارات التواصل.',
      en: 'Craft an outstanding CV, ace your job interviews, and build strong interpersonal communication skills.'
    },
    fullDescription: {
      fr: 'Un atelier pratique condensé pour booster votre employabilité : optimisation de CV, préparation mentale aux entretiens et posture professionnelle.',
      ar: 'ورشة عمل تطبيقية لتعزيز إمكانية التوظيف: تحسين السيرة الذاتية، الاستعداد الذهني للمقابلات والتواصل الفعال.',
      en: 'A career coaching workshop to maximize your job landing chances through resume optimization and mock interviews.'
    },
    objectives: {
      fr: [
        'Concevoir un CV moderne adapté aux attentes des recruteurs',
        'Simuler des entretiens d\'embauche réels en français et en anglais',
        'Développer la confiance en soi et la gestion du stress'
      ],
      ar: [
        'تصميم سيرة ذاتية حديثة تتوافق مع متطلبات المشغلين',
        'محاكاة مقابلات عمل حقيقية باللغتين الفرنسية والإنجليزية',
        'تطوير الثقة بالنفس وإدارة التوتر'
      ],
      en: [
        'Build modern, ATS-friendly resumes and cover letters',
        'Participate in simulated job interviews with constructive feedback',
        'Enhance self-confidence and emotional intelligence in work settings'
      ]
    },
    modules: {
      fr: [
        'Module 1: Rédaction de CV professionnel & profil LinkedIn',
        'Module 2: Simulation d\'entretien d\'embauche & gestuelle',
        'Module 3: Prise de parole en public & aisance relationnelle',
        'Module 4: Gestion du temps, du stress et travail d\'équipe'
      ],
      ar: [
        'الوحدة 1: صياغة السيرة الذاتية وملف لينكدان',
        'الوحدة 2: محاكاة مقابلات التوظيف ولغة الجسد',
        'الوحدة 3: التحدث أمام الجمهور واللباثة في التواصل',
        'الوحدة 4: إدارة الوقت، التوتر والعمل الجماعي'
      ],
      en: [
        'Module 1: Professional CV & LinkedIn optimization',
        'Module 2: Mock interview practice & body language',
        'Module 3: Public speaking & persuasive communication',
        'Module 4: Time management & teamwork ethics'
      ]
    },
    certificateType: {
      fr: 'Attestation de Formation en Développement Professionnel',
      ar: 'شهادة تكوين في التطوير المهني',
      en: 'Certificate of Completion in Professional Development'
    },
    popular: true
  },

  // --- KIDS PROGRAMS ---
  {
    id: 'kids-english-club',
    title: {
      fr: 'Kids English Club (Anglais pour Enfants)',
      ar: 'نادي الإنجليزية للأطفال (English Club)',
      en: 'Kids English Club (Interactive English for Children)'
    },
    category: 'kids',
    subcategory: 'Enfants',
    level: {
      fr: 'Enfants de 6 à 14 ans',
      ar: 'الأطفال من 6 إلى 14 سنة',
      en: 'Kids aged 6 to 14'
    },
    duration: {
      fr: 'Programme Annuel (2h/semaine)',
      ar: 'برنامج سنوي (ساعتان/أسبوع)',
      en: 'Annual Program (2h/week)'
    },
    schedule: {
      fr: 'Mercredi Après-midi ou Samedi',
      ar: 'الأربعاء مساءً أو السبت',
      en: 'Wednesday afternoon or Saturday'
    },
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
    shortDescription: {
      fr: 'Apprentissage ludique de l\'anglais par le jeu, les chansons, le dessin et le théâtre pour développer l\'aisance dès le jeune âge.',
      ar: 'تعلم تفاعلي ممتع للغة الإنجليزية بالألعاب، الأغاني والمسرح لبناء الطلاقة منذ الصغر.',
      en: 'Fun and playful English learning through games, songs, drawing, and drama to build early language fluency.'
    },
    fullDescription: {
      fr: 'Un environnement stimulant et bienveillant où les enfants apprennent à parler anglais naturellement grâce à une pédagogie active et des enseignants attentionnés.',
      ar: 'بيئة مشجعة وآمنة يتعلم فيها الأطفال التحدث بالإنجليزية بتلقائية عبر طرق بيداغوجية حديثة.',
      en: 'An engaging environment where kids pick up natural spoken English through play, songs, and interactive storytelling.'
    },
    objectives: {
      fr: [
        'Acquérir un vocabulaire riche et une bonne prononciation anglaise',
        'Développer la confiance à l\'oral sans appréhension',
        'Stimuler la curiosité culturelle par des ateliers créatifs'
      ],
      ar: [
        'اكتساب مفردات غنية ونطق إنجليزي صحيح',
        'تطوير الثقة في التحدث الشفهي بدون خوف',
        'تحفيز الفضول المعرفي عبر ورشات إبداعية'
      ],
      en: [
        'Build essential English vocabulary and accurate phonetics',
        'Encourage confident speaking without fear of mistakes',
        'Foster creativity and cultural open-mindedness'
      ]
    },
    modules: {
      fr: [
        'Atelier 1: Jeux de rôle, chansons et alphabet phonétique',
        'Atelier 2: Histoires illustrées & vocabulaire de la vie quotidienne',
        'Atelier 3: Théâtre pour enfants & petites pièces en anglais'
      ],
      ar: [
        'ورشة 1: ألعاب الأدوار، الأغاني والأبجدية الصوتية',
        'ورشة 2: القصص المصورة ومفردات الحياة اليومية',
        'ورشة 3: مسرح الأطفال ومشاهد قصيرة بالإنجليزية'
      ],
      en: [
        'Workshop 1: Roleplay, songs, and phonetic fun',
        'Workshop 2: Illustrated stories & daily life words',
        'Workshop 3: Children drama & short English sketches'
      ]
    },
    certificateType: {
      fr: 'Attestation de Participation au Club d\'Anglais Enfants',
      ar: 'شهادة مشاركة في نادي الإنجليزية للأطفال',
      en: 'Certificate of Participation in Kids English Club'
    }
  },
  {
    id: 'kids-french-atelier',
    title: {
      fr: 'Atelier d\'Expression Française pour Enfants',
      ar: 'ورشة التعبير اللغوي بالفرنسية للأطفال',
      en: 'French Expression Workshop for Children'
    },
    category: 'kids',
    subcategory: 'Enfants',
    level: {
      fr: 'Enfants de 7 à 15 ans',
      ar: 'الأطفال من 7 إلى 15 سنة',
      en: 'Children aged 7 to 15'
    },
    duration: {
      fr: 'Programme Trimestriel (2h/semaine)',
      ar: 'برنامج دورتي (ساعتان/أسبوع)',
      en: 'Quarterly Program (2h/week)'
    },
    schedule: {
      fr: 'Samedi ou Dimanche Matin',
      ar: 'السبت أو الأحد صباحاً',
      en: 'Saturday or Sunday morning'
    },
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=800&q=80',
    shortDescription: {
      fr: 'Aidez votre enfant à surmonter les difficultés en français, améliorer son orthographe et prendre plaisir à la lecture.',
      ar: 'ساعد طفلك على تجاوز صعوبات اللغة الفرنسية، تحسين الإملاء وحب القراءة.',
      en: 'Help your child overcome French learning gaps, improve spelling, and develop a genuine love for reading.'
    },
    fullDescription: {
      fr: 'Soutien pédagogique et ateliers de lecture guidée pour renforcer l\'expression écrite et orale des enfants du primaire et du collège.',
      ar: 'دعم تربوي وورشات قراءة موجهة لتعزيز التعبير الكتابي والشفهي لأطفال الابتدائي والإعدادي.',
      en: 'Guided reading and communication exercises designed to build strong French academic skills.'
    },
    objectives: {
      fr: [
        'Améliorer l\'orthographe et la conjugaison de manière ludique',
        'Développer le plaisir de lire et la compréhension de texte',
        'S\'exprimer clairement à l\'oral devant ses camarades'
      ],
      ar: [
        'تحسين الإملاء وتصريف الأفعال بطريقة ممتعة',
        'تطوير حب القراءة وفهم النصوص',
        'التعبير بوضوح أمام الزملاء'
      ],
      en: [
        'Improve grammar and spelling through engaging exercises',
        'Develop reading comprehension and literary enjoyment',
        'Speak clearly and confidently in classroom settings'
      ]
    },
    modules: {
      fr: [
        'Atelier 1: Lecture vivante & compréhension de texte',
        'Atelier 2: Orthographe amusante & dictées créatives',
        'Atelier 3: Expression écrite & création d\'histoires'
      ],
      ar: [
        'ورشة 1: القراءة التفاعلية وفهم النصوص',
        'ورشة 2: الإملاء الممتع والتمارين الإبداعية',
        'ورشة 3: التعبير الكتابي وابتكار القصص'
      ],
      en: [
        'Workshop 1: Interactive reading & text comprehension',
        'Workshop 2: Fun spelling & creative writing',
        'Workshop 3: Storytelling & essay composition'
      ]
    },
    certificateType: {
      fr: 'Attestation de Suivi d\'Atelier en Langue Française',
      ar: 'شهادة تتبع ورشة اللغة الفرنسية للأطفال',
      en: 'Certificate of Attendance in French Kids Workshop'
    }
  }
];
