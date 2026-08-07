import { Language } from '../types';

export const translations: Record<Language, Record<string, string>> = {
  fr: {
    // Header & Nav
    nav_home: "Accueil",
    nav_courses: "Formations",
    nav_languages: "Centre des Langues",
    nav_pro: "Informatique & Pro",
    nav_teachers: "Formateurs",
    nav_gallery: "Galerie",
    nav_testimonials: "Avis Éléves",
    nav_faq: "FAQ",
    nav_contact: "Contact",
    nav_register: "S'inscrire",
    nav_brand_identity: "Identité Visuelle",

    // Hero
    hero_badge: "★ N°1 des Centres de Formation à Berrechid (5.0 Google Rating)",
    hero_title: "Apprendre Aujourd'hui.",
    hero_title_highlight: "Construire Demain.",
    hero_subtitle: "Formations professionnelles et cours de langues modernes conçus pour booster votre carrière et vos opportunités.",
    hero_cta_primary: "S'inscrire Maintenant",
    hero_cta_secondary: "Découvrir les Cours",
    hero_cta_whatsapp: "WhatsApp Direct",
    hero_stat_students: "Étudiants Formés",
    hero_stat_courses: "Programmes Certifiants",
    hero_stat_teachers: "Formateurs Experts",
    hero_stat_rating: "Note Google (5.0/5)",

    // Trust Pillars
    trust_title: "Pourquoi Choisir FEDA Centre de Formation ?",
    trust_subtitle: "Un cadre d'apprentissage d'excellence adapté à vos ambitions académiques et professionnelles.",
    trust_pillar1_title: "Formateurs Expérimentés",
    trust_pillar1_desc: "Une équipe pédagogique hautement qualifiée attentive à chaque apprenant.",
    trust_pillar2_title: "Groupes Réduits (8-10)",
    trust_pillar2_desc: "Effectifs limités pour garantir une participation maximale et un suivi personnalisé.",
    trust_pillar3_title: "Horaires Flexibles",
    trust_pillar3_desc: "Cours du jour, du soir et le week-end adaptés aux étudiants et salariés.",
    trust_pillar4_title: "Attestation de Formation",
    trust_pillar4_desc: "Remise d'une attestation de fin de formation valorisante pour votre CV.",
    trust_pillar5_title: "Salles & Matériel Moderne",
    trust_pillar5_desc: "Équipements informatiques récents, projecteurs et salles climatisées.",
    trust_pillar6_title: "Coaching & Orientation",
    trust_pillar6_desc: "Accompagnement pratique et conseils pour réussir vos entretiens et projets.",

    // Courses Section
    courses_title: "Nos Programmes de Formation",
    courses_subtitle: "Découvrez nos cours de langues vivantes et nos modules de formation professionnelle accélérée.",
    courses_tab_all: "Tous les Programmes",
    courses_tab_languages: "Langues Étrangères",
    courses_tab_pro: "Informatique & Pro",
    courses_tab_kids: "Programmes Enfants",
    courses_search_placeholder: "Rechercher une formation (ex: Allemand, Excel, Anglais)...",
    courses_filter_level: "Tous les niveaux",
    courses_level_beginner: "Débutant (A1-A2)",
    courses_level_inter: "Intermédiaire (B1-B2)",
    courses_level_advanced: "Avancé (C1)",
    courses_level_all: "Tous Niveaux",
    courses_view_details: "Voir le Programme",
    courses_register_now: "Réserver ma place",
    courses_cert_badge: "Attestation de Formation",

    // Course Detail Modal
    course_modal_objectives: "Objectifs Pédagogiques",
    course_modal_modules: "Programme & Modules",
    course_modal_certificate: "Certification Délivrée",
    course_modal_duration: "Durée de la formation",
    course_modal_schedule: "Régime d'études",
    course_modal_level: "Niveau ciblé",
    course_modal_close: "Fermer",

    // Languages Section
    languages_title: "Centre des Langues",
    languages_subtitle: "Maîtrisez les langues les plus demandées sur le marché du travail national et international.",

    // Professional Section
    pro_title: "Formations Professionnelles & Informatique",
    pro_subtitle: "Acquérez des compétences concrètes en informatique, bureautique et compétences transversales.",

    // Teachers Section
    teachers_title: "Nos Formateurs Experts",
    teachers_subtitle: "Des professionnels passionnés engagés pour la réussite de nos étudiants.",
    teachers_exp: "ans d'expérience",
    teachers_langs: "Langues enseignées :",

    // Gallery
    gallery_title: "Vie au Centre & Infrastructures",
    gallery_subtitle: "Aperçu de nos salles de cours, ateliers pratiques et cérémonies de remise d'attestations.",
    gallery_all: "Tout",
    gallery_classrooms: "Salles de Cours",
    gallery_students: "Étudiants",
    gallery_workshops: "Ateliers",
    gallery_certificates: "Remise d'Attestations",

    // Testimonials
    testimonials_title: "Ce que disent nos étudiants",
    testimonials_subtitle: "Avis authentiques recueillis auprès de nos diplômés et apprenants à Berrechid.",
    testimonials_google_badge: "Excellence vérifiée sur Google Business (5.0 ★)",

    // FAQ
    faq_title: "Foire Aux Questions",
    faq_subtitle: "Retrouvez les réponses aux questions les plus fréquemment posées.",
    faq_search: "Rechercher une question...",

    // Contact & Registration
    contact_title: "Contactez-nous & Inscription",
    contact_subtitle: "Inscrivez-vous directement en ligne ou rendez-nous visite dans nos locaux à Berrechid.",
    contact_address_label: "Adresse :",
    contact_address_value: "3ème Étage, Appartement N°11, Résidence Haj Ahmed, Angle Rue Yacoub El Mansour, Boulevard Mohamed V, Berrechid 26100",
    contact_phone_label: "Téléphone direct :",
    contact_whatsapp_label: "WhatsApp Officiel :",
    contact_hours_label: "Horaires d'ouverture :",
    contact_hours_value: "Du Lundi au Samedi : 08h30 – 22h30",
    contact_copy_address: "Copier l'adresse",
    contact_copied: "Adresse copiée !",
    contact_google_maps_btn: "Ouvrir dans Google Maps",
    contact_plus_code: "Google Plus Code: 7C88+G8 Berrechid",

    // Registration Form
    form_title: "Formulaire d'Inscription Rapide",
    form_fullname: "Nom et Prénom",
    form_phone: "Numéro de Téléphone (WhatsApp)",
    form_email: "Adresse Email",
    form_course: "Formation Souhaitée",
    form_level: "Niveau Actuel",
    form_schedule: "Horaire Préféré",
    form_lang_pref: "Langue de contact",
    form_message: "Message / Remarques (Optionnel)",
    form_privacy: "J'accepte d'être contacté(e) par le centre FEDA pour ma demande d'inscription.",
    form_submit: "Envoyer ma Demande d'Inscription",
    form_submitting: "Envoi en cours...",
    form_success_title: "Demande reçue avec succès !",
    form_success_msg: "Notre équipe pédagogique vous contactera par téléphone ou WhatsApp sous 24h.",

    // Call back modal
    callback_btn: "Demander un Rappel",
    callback_modal_title: "Souhaitez-vous qu'on vous rappelle ?",
    callback_modal_subtitle: "Laissez vos coordonnées et notre conseiller vous rappelle gratuitement.",
    callback_time: "Créneau horaire souhaité",
    callback_time_morning: "Matin (09h00 - 12h00)",
    callback_time_afternoon: "Après-midi (14h00 - 18h00)",
    callback_time_evening: "Soir (18h00 - 21h00)",
    callback_submit: "Confirmer le Rappel",

    // Chatbot AI Assistant
    chat_header_title: "Assistant FEDA AI",
    chat_header_status: "En ligne • Répond en FR, AR, EN",
    chat_welcome: "Bonjour ! Je suis l'assistant virtuel du FEDA Centre de Formation à Berrechid. Comment puis-je vous aider aujourd'hui ?",
    chat_input_placeholder: "Posez votre question (ex: Quels sont les horaires d'Allemand ?)...",
    chat_quick_courses: "Quelles sont les langues proposées ?",
    chat_quick_hours: "Quels sont les horaires ?",
    chat_quick_location: "Où se trouve le centre ?",
    chat_quick_cert: "Délivrez-vous une attestation ?",

    // Footer
    footer_tagline: "Centre de Formation et des Langues d'excellence à Berrechid.",
    footer_quick_links: "Liens Rapides",
    footer_legal: "Mentions Légales",
    footer_privacy: "Politique de Confidentialité",
    footer_terms: "Conditions Générales",
    footer_cookies: "Cookies",
    footer_rights: "Tous droits réservés. FEDA Centre de Formation.",
    footer_admin_access: "Espace Administration",

    // Brand Identity Modal
    brand_identity_title: "Charte Graphique & Identité Officielle FEDA",
    brand_identity_desc: "Système visuel unique, palette de couleurs, typographie et déclinaisons du logo FEDA.",

    // Admin Panel
    admin_title: "Panneau de Gestion FEDA (Administration Privée)",
    admin_pass_prompt: "Entrez le mot de passe administrateur :",
    admin_login_btn: "Connexion Admin",
    admin_tab_registrations: "Inscriptions Reçues",
    admin_tab_callbacks: "Demandes de Rappel",
    admin_tab_courses: "Gérer les Cours",
    admin_tab_export: "Exporter les Données",
    admin_stat_leads: "Total Inscriptions",
    admin_stat_callbacks: "Demandes Rappel",
    admin_no_data: "Aucune donnée enregistrée pour le moment.",
    admin_logout: "Déconnexion"
  },

  ar: {
    // Header & Nav
    nav_home: "الرئيسية",
    nav_courses: "الدورات التكوينية",
    nav_languages: "مركز اللغات",
    nav_pro: "المعلوميات والتطوير المهني",
    nav_teachers: "الأساتذة والمكونون",
    nav_gallery: "معرض الصور",
    nav_testimonials: "آراء الطلاب",
    nav_faq: "الأسئلة الشائعة",
    nav_contact: "اتصل بنا",
    nav_register: "التسجيل الآن",
    nav_brand_identity: "الهوية البصرية",

    // Hero
    hero_badge: "★ المركز الأول للتكوين في برشيد (تقييم 5.0 على جوجل)",
    hero_title: "تعلم اليوم.",
    hero_title_highlight: "ابنِ مستقبلك غداً.",
    hero_subtitle: "دورات تدريبية احترافية ولغات أجنبية مُصممة لمساعدتك على تحقيق أهدافك الأكاديمية والمهنية.",
    hero_cta_primary: "سجل الآن",
    hero_cta_secondary: "استكشف الدورات",
    hero_cta_whatsapp: "واتساب مباشر",
    hero_stat_students: "طالب وطالبة",
    hero_stat_courses: "برنامج معتمد",
    hero_stat_teachers: "أستاذ ومكون خبير",
    hero_stat_rating: "تقييم جوجل (5.0/5)",

    // Trust Pillars
    trust_title: "لماذا تختار مركز FEDA للتكوين؟",
    trust_subtitle: "بيئة تعليمية متميزة ومصممة لتلبي تطلعاتك الأكاديمية والمهنية.",
    trust_pillar1_title: "أساتذة ذوو خبرة",
    trust_pillar1_desc: "طاقم تربوي مؤهل وعالي الكفاءة يواكب كل طالب بإنصاط.",
    trust_pillar2_title: "مجموعات مصغرة (8-10 طلاب)",
    trust_pillar2_desc: "أعداد محدودة لضمان المشاركة الفعالة والمتابعة الفردية.",
    trust_pillar3_title: "أوقات مرنة",
    trust_pillar3_desc: "حُصص صباحية، مسائية، وفي نهاية الأسبوع تناسب الجميع.",
    trust_pillar4_title: "شهادة نجاح وتكوين",
    trust_pillar4_desc: "تسليم شهادة نهاية التكوين تعزز سيرتك الذاتية.",
    trust_pillar5_title: "قاعات ومعدات حديثة",
    trust_pillar5_desc: "تجهيزات معلوماتية حديثة وقاعات مكيفة ومريحة.",
    trust_pillar6_title: "توجيه ومواكبة مهنية",
    trust_pillar6_desc: "نصائح عملية وإرشادات لاجتياز المقابلات وتحقيق النجاح.",

    // Courses Section
    courses_title: "برامجنا التكوينية",
    courses_subtitle: "اكتشف دورات اللغات الحية وبرامج التكوين المهني السريع.",
    courses_tab_all: "جميع البرامج",
    courses_tab_languages: "اللغات الأجنبية",
    courses_tab_pro: "المعلوميات والتطوير المهني",
    courses_tab_kids: "برامج الأطفال",
    courses_search_placeholder: "ابحث عن دورة (مثال: الألمانية، إكسيل، الإنجليزية)...",
    courses_filter_level: "جميع المستويات",
    courses_level_beginner: "مبتدئ (A1-A2)",
    courses_level_inter: "متوسط (B1-B2)",
    courses_level_advanced: "متقدم (C1)",
    courses_level_all: "جميع المستويات",
    courses_view_details: "عرض البرنامج",
    courses_register_now: "احجز مقعدك",
    courses_cert_badge: "شهادة تكوين",

    // Course Detail Modal
    course_modal_objectives: "الأهداف التعليمية",
    course_modal_modules: "المحاور والوحدات",
    course_modal_certificate: "الشهادة الممنوحة",
    course_modal_duration: "مدة التكوين",
    course_modal_schedule: "نظام الدراسة",
    course_modal_level: "المستوى المستهدف",
    course_modal_close: "إغلاق",

    // Languages Section
    languages_title: "مركز اللغات",
    languages_subtitle: "أتقن اللغات الأكثر طلباً في سوق الشغل الوطني والدولي.",

    // Professional Section
    pro_title: "التكوين المهني والمعلوميات",
    pro_subtitle: "اكتسب مهارات عملية في المعلوميات، المكتبات والتواصل المهني.",

    // Teachers Section
    teachers_title: "أساتذتنا الخبراء",
    teachers_subtitle: "نخبة من المكونين الشغوفين الملتزمين بنجاح طلابنا.",
    teachers_exp: "سنوات خبرة",
    teachers_langs: "اللغات الملقنة:",

    // Gallery
    gallery_title: "الحياة في المركز والبنية التحتية",
    gallery_subtitle: "نظرة على قاعات الدراسة، الورشات التطبيقية وحفلات تسليم الشهادات.",
    gallery_all: "الكل",
    gallery_classrooms: "قاعات الدراسة",
    gallery_students: "الطلاب",
    gallery_workshops: "الورشات",
    gallery_certificates: "تسليم الشهادات",

    // Testimonials
    testimonials_title: "ماذا يقول طلابنا؟",
    testimonials_subtitle: "آراء حقيقية وموثقة من خريجينا بمدينة برشيد.",
    testimonials_google_badge: "تميز مثبت على جوجل (5.0 ★)",

    // FAQ
    faq_title: "الأسئلة الشائعة",
    faq_subtitle: "إجابات على أكثر الأسئلة تكراراً حول التسجيل والدراسة.",
    faq_search: "ابحث عن سؤال...",

    // Contact & Registration
    contact_title: "تواصل معنا والتسجيل",
    contact_subtitle: "سجل مباشرة عبر الإنترنت أو قم بزيارتنا في مقر المركز ببرشيد.",
    contact_address_label: "العنوان:",
    contact_address_value: "الطابق 3، شقة رقم 11، إقامة حاج أحمد، تقاطع زنقة يعقوب المنصور وشارع محمد الخامس، برشيد 26100",
    contact_phone_label: "الهاتف المباشر:",
    contact_whatsapp_label: "الواتساب الرسمي:",
    contact_hours_label: "أوقات العمل:",
    contact_hours_value: "من الإثنين إلى السبت: 08:30 – 22:30",
    contact_copy_address: "نسخ العنوان",
    contact_copied: "تم نسخ العنوان!",
    contact_google_maps_btn: "الفتح في خرائط جوجل",
    contact_plus_code: "رمز جوجل بلس: 7C88+G8 Berrechid",

    // Registration Form
    form_title: "استمارة التسجيل السريع",
    form_fullname: "الاسم الكامل",
    form_phone: "رقم الهاتف (واتساب)",
    form_email: "البريد الإلكتروني",
    form_course: "الدورة المطلوبة",
    form_level: "المستوى الحالي",
    form_schedule: "التوقيت المفضل",
    form_lang_pref: "لغة التواصل",
    form_message: "ملاحظات أو أسئلة (اختياري)",
    form_privacy: "أوافق على التواصل معي من طرف مركز FEDA بشأن طلب التسجيل.",
    form_submit: "إرسال طلب التسجيل",
    form_submitting: "جاري الإرسال...",
    form_success_title: "تم استلام طلبك بنجاح!",
    form_success_msg: "سيتصل بك فريقنا التربوي عبر الهاتف أو الواتساب خلال 24 ساعة.",

    // Call back modal
    callback_btn: "طلب اتصال هاتفي",
    callback_modal_title: "تريد أن نتصل بك؟",
    callback_modal_subtitle: "اترك معلوماتك وسيقوم مستشارنا بالاتصال بك مجاناً.",
    callback_time: "التوقيت المفضل للاتصال",
    callback_time_morning: "صباحاً (09:00 - 12:00)",
    callback_time_afternoon: "مساءً (14:00 - 18:00)",
    callback_time_evening: "ليلاً (18:00 - 21:00)",
    callback_submit: "تأكيد طلب الاتصال",

    // Chatbot AI Assistant
    chat_header_title: "المساعد الذكي FEDA AI",
    chat_header_status: "متصل • يجيب بالعربية والفرنسية والإنجليزية",
    chat_welcome: "مرحباً بك! أنا المساعد الافتراضي لمركز FEDA للتكوين ببرشيد. كيف يمكنني مساعدتك اليوم؟",
    chat_input_placeholder: "اطرح سؤالك (مثال: ما هي أوقات دراسة اللغة الألمانية؟)...",
    chat_quick_courses: "ما هي اللغات المتاحة؟",
    chat_quick_hours: "ما هي أوقات العمل؟",
    chat_quick_location: "أين يوجد مقر المركز؟",
    chat_quick_cert: "هل تمنحون شهادة تكوين؟",

    // Footer
    footer_tagline: "مركز التكوين واللغات المتميز بمدينة برشيد.",
    footer_quick_links: "روابط سريعة",
    footer_legal: "معلومات قانونية",
    footer_privacy: "سياسة الخصوصية",
    footer_terms: "الشروط والأحكام",
    footer_cookies: "ملفات الكوكيز",
    footer_rights: "جميع الحقوق محفوظة. مركز FEDA للتكوين.",
    footer_admin_access: "فضاء الإدارة",

    // Brand Identity Modal
    brand_identity_title: "الهوية البصرية والدليل الرسمي لـ FEDA",
    brand_identity_desc: "نظام التنسيق البصري، الألوان الرسمية، الخطوط واستخدامات الشعار.",

    // Admin Panel
    admin_title: "لوحة تحكم إدارة FEDA (خاصة)",
    admin_pass_prompt: "أدخل كلمة سر الإدارة:",
    admin_login_btn: "تسجيل الدخول",
    admin_tab_registrations: "طلبات التسجيل",
    admin_tab_callbacks: "طلبات الاتصال",
    admin_tab_courses: "إدارة الدورات",
    admin_tab_export: "تصدير البيانات",
    admin_stat_leads: "إجمالي التسجيلات",
    admin_stat_callbacks: "طلبات الاتصال",
    admin_no_data: "لا توجد بيانات مسجلة حالياً.",
    admin_logout: "خروج"
  },

  en: {
    // Header & Nav
    nav_home: "Home",
    nav_courses: "Courses",
    nav_languages: "Language Center",
    nav_pro: "IT & Professional",
    nav_teachers: "Instructors",
    nav_gallery: "Gallery",
    nav_testimonials: "Student Reviews",
    nav_faq: "FAQ",
    nav_contact: "Contact Us",
    nav_register: "Enroll Now",
    nav_brand_identity: "Brand Identity",

    // Hero
    hero_badge: "★ #1 Rated Training Center in Berrechid (5.0 Google Rating)",
    hero_title: "Learn Today.",
    hero_title_highlight: "Build Tomorrow.",
    hero_subtitle: "Professional vocational training and language courses designed to elevate your career and future prospects.",
    hero_cta_primary: "Register Now",
    hero_cta_secondary: "Explore Courses",
    hero_cta_whatsapp: "WhatsApp Direct",
    hero_stat_students: "Trained Students",
    hero_stat_courses: "Certified Programs",
    hero_stat_teachers: "Expert Trainers",
    hero_stat_rating: "Google Rating (5.0/5)",

    // Trust Pillars
    trust_title: "Why Choose FEDA Training Center?",
    trust_subtitle: "An institution of excellence designed for your academic and professional success.",
    trust_pillar1_title: "Experienced Instructors",
    trust_pillar1_desc: "Highly qualified teaching staff attentive to every learner's progress.",
    trust_pillar2_title: "Small Class Sizes (8-10)",
    trust_pillar2_desc: "Limited capacity to ensure personalized support and interactive practice.",
    trust_pillar3_title: "Flexible Scheduling",
    trust_pillar3_desc: "Morning, evening, and weekend slots tailored for students and working professionals.",
    trust_pillar4_title: "Certificate of Completion",
    trust_pillar4_desc: "Official Certificate of Completion (Attestation de Formation) to enhance your CV.",
    trust_pillar5_title: "Modern Classrooms & Equipment",
    trust_pillar5_desc: "Up-to-date IT workstations, digital projectors, and air-conditioned rooms.",
    trust_pillar6_title: "Career Guidance & Support",
    trust_pillar6_desc: "Practical advice and interview preparation for career opportunities.",

    // Courses Section
    courses_title: "Our Training Programs",
    courses_subtitle: "Explore our intensive language tracks and accelerated professional skill modules.",
    courses_tab_all: "All Programs",
    courses_tab_languages: "Foreign Languages",
    courses_tab_pro: "IT & Professional",
    courses_tab_kids: "Kids Programs",
    courses_search_placeholder: "Search course (e.g. German, Excel, English)...",
    courses_filter_level: "All levels",
    courses_level_beginner: "Beginner (A1-A2)",
    courses_level_inter: "Intermediate (B1-B2)",
    courses_level_advanced: "Advanced (C1)",
    courses_level_all: "All Levels",
    courses_view_details: "View Curriculum",
    courses_register_now: "Reserve Seat",
    courses_cert_badge: "Training Certificate",

    // Course Detail Modal
    course_modal_objectives: "Learning Objectives",
    course_modal_modules: "Syllabus & Modules",
    course_modal_certificate: "Certificate Awarded",
    course_modal_duration: "Program Duration",
    course_modal_schedule: "Class Schedule",
    course_modal_level: "Target Level",
    course_modal_close: "Close",

    // Languages Section
    languages_title: "Language Center",
    languages_subtitle: "Master high-demand international languages for work and study.",

    // Professional Section
    pro_title: "Professional Training & IT Skills",
    pro_subtitle: "Gain real-world computing, office automation, and essential soft skills.",

    // Teachers Section
    teachers_title: "Our Expert Trainers",
    teachers_subtitle: "Dedicated professionals passionate about student empowerment.",
    teachers_exp: "years experience",
    teachers_langs: "Languages taught:",

    // Gallery
    gallery_title: "Campus Life & Infrastructure",
    gallery_subtitle: "A glimpse into our classrooms, practical workshops, and certificate ceremonies.",
    gallery_all: "All",
    gallery_classrooms: "Classrooms",
    gallery_students: "Students",
    gallery_workshops: "Workshops",
    gallery_certificates: "Graduations",

    // Testimonials
    testimonials_title: "What Our Students Say",
    testimonials_subtitle: "Genuine feedback from our graduates in Berrechid.",
    testimonials_google_badge: "Verified 5.0 ★ Google Rating",

    // FAQ
    faq_title: "Frequently Asked Questions",
    faq_subtitle: "Find answers regarding admissions, schedules, and certificates.",
    faq_search: "Search questions...",

    // Contact & Registration
    contact_title: "Contact & Registration",
    contact_subtitle: "Register online or visit our training center in Berrechid.",
    contact_address_label: "Address:",
    contact_address_value: "3rd Floor, Apt N°11, Haj Ahmed Residence, Corner of Rue Yacoub El Mansour & Boulevard Mohamed V, Berrechid 26100",
    contact_phone_label: "Direct Phone:",
    contact_whatsapp_label: "Official WhatsApp:",
    contact_hours_label: "Opening Hours:",
    contact_hours_value: "Monday – Saturday: 08:30 – 22:30",
    contact_copy_address: "Copy Address",
    contact_copied: "Address copied!",
    contact_google_maps_btn: "Open in Google Maps",
    contact_plus_code: "Google Plus Code: 7C88+G8 Berrechid",

    // Registration Form
    form_title: "Quick Registration Form",
    form_fullname: "Full Name",
    form_phone: "Phone Number (WhatsApp)",
    form_email: "Email Address",
    form_course: "Desired Program",
    form_level: "Current Level",
    form_schedule: "Preferred Schedule",
    form_lang_pref: "Contact Language",
    form_message: "Message / Notes (Optional)",
    form_privacy: "I agree to be contacted by FEDA Center regarding my application.",
    form_submit: "Submit Registration",
    form_submitting: "Submitting...",
    form_success_title: "Registration Received!",
    form_success_msg: "Our academic team will contact you via phone or WhatsApp within 24 hours.",

    // Call back modal
    callback_btn: "Request a Call Back",
    callback_modal_title: "Would you like us to call you?",
    callback_modal_subtitle: "Leave your number and an academic advisor will call you back for free.",
    callback_time: "Preferred Call Time",
    callback_time_morning: "Morning (09:00 - 12:00)",
    callback_time_afternoon: "Afternoon (14:00 - 18:00)",
    callback_time_evening: "Evening (18:00 - 21:00)",
    callback_submit: "Confirm Call Request",

    // Chatbot AI Assistant
    chat_header_title: "FEDA AI Assistant",
    chat_header_status: "Online • Answers in FR, AR, EN",
    chat_welcome: "Hello! I am FEDA Center's AI assistant in Berrechid. How can I help you today?",
    chat_input_placeholder: "Ask a question (e.g. What German classes do you offer?)...",
    chat_quick_courses: "Which languages are offered?",
    chat_quick_hours: "What are your business hours?",
    chat_quick_location: "Where is the center located?",
    chat_quick_cert: "Do you issue certificates?",

    // Footer
    footer_tagline: "Premier Language and Professional Training Center in Berrechid, Morocco.",
    footer_quick_links: "Quick Links",
    footer_legal: "Legal Information",
    footer_privacy: "Privacy Policy",
    footer_terms: "Terms of Service",
    footer_cookies: "Cookie Preferences",
    footer_rights: "All rights reserved. FEDA Centre de Formation.",
    footer_admin_access: "Admin Area",

    // Brand Identity Modal
    brand_identity_title: "FEDA Visual Identity & Style Guide",
    brand_identity_desc: "Official brand colors, typography rules, logo variations, and usage constraints.",

    // Admin Panel
    admin_title: "FEDA Private Admin Panel",
    admin_pass_prompt: "Enter administrative passcode:",
    admin_login_btn: "Admin Login",
    admin_tab_registrations: "Registrations",
    admin_tab_callbacks: "Call Requests",
    admin_tab_courses: "Manage Courses",
    admin_tab_export: "Export Data",
    admin_stat_leads: "Total Registrations",
    admin_stat_callbacks: "Call Requests",
    admin_no_data: "No data stored yet.",
    admin_logout: "Logout"
  }
};
