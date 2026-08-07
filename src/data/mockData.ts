import { Teacher, GalleryItem, Testimonial, FAQItem } from '../types';

export const initialTeachers: Teacher[] = [
  {
    id: 't-1',
    name: 'Prof. Youssef El Amrani',
    role: {
      fr: 'Formateur Principal en Allemand & Langues',
      ar: 'أستاذ خبير في اللغة الألمانية واللغات',
      en: 'Lead German & Language Instructor'
    },
    bio: {
      fr: 'Formateur certifié avec plus de 9 ans d\'expérience dans l\'enseignement de l\'allemand pour étudiants et professionnels à Berrechid.',
      ar: 'مكون معتمد ببرشيد مع أكثر من 9 سنوات من الخبرة في تدريس اللغة الألمانية للطلاب والمهنيين.',
      en: 'Certified German language trainer with over 9 years of experience teaching students and professionals.'
    },
    experienceYears: 9,
    specialization: {
      fr: 'Allemand Général & Communication Professionnelle',
      ar: 'الألمانية العامة والتواصل المهني',
      en: 'General German & Corporate Communication'
    },
    languagesSpoken: ['Allemand', 'Français', 'Arabe', 'Anglais'],
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 't-2',
    name: 'Mme. Hind Benchekroun',
    role: {
      fr: 'Formatrice en Français des Affaires & Soft Skills',
      ar: 'أستاذة الفرنسية المهنية والمهارات الذاتية',
      en: 'Business French & Soft Skills Instructor'
    },
    bio: {
      fr: 'Spécialiste en communication d\'entreprise et accompagnement à la rédaction administrative et aux entretiens d\'embauche.',
      ar: 'متخصصة في التواصل المؤسساتي والمواكبة في كتابة المراسلات الإدارية واجتياز المقابلات.',
      en: 'Specialist in corporate communication, business correspondence, and interview coaching.'
    },
    experienceYears: 7,
    specialization: {
      fr: 'Français Professionnel & Techniques de Recherche d\'Emploi',
      ar: 'الفرنسية المهنية وتقنيات التوظيف',
      en: 'Business French & Career Placement Techniques'
    },
    languagesSpoken: ['Français', 'Arabe', 'Anglais'],
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 't-3',
    name: 'Ing. Karim Bouazizi',
    role: {
      fr: 'Formateur en Informatique & Bureautique Excel',
      ar: 'مهندس ومكون في المعلوميات وإكسيل المتقدم',
      en: 'IT & Excel Masterclass Specialist'
    },
    bio: {
      fr: 'Expert en solutions informatiques et automatisation Excel. Animateur de formations pratiques destinées aux étudiants et cadres.',
      ar: 'خبير في الحلول المعلوماتية وإكسيل. مؤطر لحصص تطبيقية موجهة للطلاب والأطر.',
      en: 'Expert in IT automation and advanced Microsoft Excel spreadsheet solutions for enterprise users.'
    },
    experienceYears: 8,
    specialization: {
      fr: 'Microsoft Excel Avancé, Word, PowerPoint & Tools Cloud',
      ar: 'إكسيل المتقدم، وورد، بوربوينت والأدوات السحابية',
      en: 'Advanced MS Excel, Word, PowerPoint & Cloud Workspace'
    },
    languagesSpoken: ['Français', 'Arabe', 'Anglais'],
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 't-4',
    name: 'Miss Sarah Jenkins',
    role: {
      fr: 'Formatrice Anglais & Kids Club',
      ar: 'أستاذة الإنجليزية ونادي الأطفال',
      en: 'English Language & Kids Club Trainer'
    },
    bio: {
      fr: 'Enseignante passionnée par les pédagogies actives et ludiques pour l\'apprentissage de l\'anglais oral chez les jeunes et adultes.',
      ar: 'أستاذة شغوفة بالبيداغوجيا التفاعلية لتطوير التحدث بالإنجليزية لدى الصغار والكبار.',
      en: 'Passionate educator emphasizing conversational English and active learning techniques.'
    },
    experienceYears: 6,
    specialization: {
      fr: 'Anglais Général, Business English & English for Kids',
      ar: 'الإنجليزية العامة، إنجليزية الأعمال وتكوين الأطفال',
      en: 'General English, Business English & Kids Education'
    },
    languagesSpoken: ['English', 'Français', 'Arabe'],
    avatar: 'https://images.unsplash.com/photo-1580894732413-a723597c55c5?auto=format&fit=crop&w=400&q=80'
  }
];

export const initialGallery: GalleryItem[] = [
  {
    id: 'g-1',
    title: {
      fr: 'Salle de Cours de Langues Climatisée',
      ar: 'قاعة تدريس اللغات المكيفة',
      en: 'Air-Conditioned Language Classroom'
    },
    category: 'classrooms',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80',
    date: '2025'
  },
  {
    id: 'g-2',
    title: {
      fr: 'Cérémonie de Remise des Attestations',
      ar: 'حفل تسليم شهادات التكوين',
      en: 'Certificate Graduation Ceremony'
    },
    category: 'certificates',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    date: '2025'
  },
  {
    id: 'g-3',
    title: {
      fr: 'Atelier Pratique Informatique & Excel',
      ar: 'ورشة تطبيقية في المعلوميات وإكسيل',
      en: 'Practical IT & Excel Workshop'
    },
    category: 'workshops',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    date: '2025'
  },
  {
    id: 'g-4',
    title: {
      fr: 'Groupe d\'Étudiants en Cours d\'Allemand',
      ar: 'مجموعة الطلاب في حصة اللغة الألمانية',
      en: 'Students in German Language Class'
    },
    category: 'students',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    date: '2025'
  },
  {
    id: 'g-5',
    title: {
      fr: 'Séance d\'Expression Orale & Communication',
      ar: 'حصة التعبير الشفهي والتواصل',
      en: 'Oral Expression & Public Speaking Session'
    },
    category: 'students',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80',
    date: '2025'
  },
  {
    id: 'g-6',
    title: {
      fr: 'Remise d\'Attestation de Formation Professionnelle',
      ar: 'تسليم شهادة التكوين المهني',
      en: 'Awarding Training Certificates'
    },
    category: 'certificates',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
    date: '2025'
  }
];

export const initialTestimonials: Testimonial[] = [
  {
    id: 'rev-1',
    studentName: 'Othmane Bennani',
    course: {
      fr: 'Formation Allemand B1',
      ar: 'تكوين اللغة الألمانية B1',
      en: 'German B1 Program'
    },
    rating: 5,
    comment: {
      fr: 'Une équipe formidable à Berrechid ! Grâce au Professeur Youssef, j\'ai énormément progressé en allemand oral. L\'ambiance est très motivante et les groupes sont restreints.',
      ar: 'فريق رائع بمدينة برشيد! بفضل الأستاذ يوسف، تقدمت كثيراً في المحادثة باللغة الألمانية. الأجواء محفزة والمجموعات مصغرة.',
      en: 'An amazing team in Berrechid! Thanks to Professor Youssef, my German oral skills improved rapidly in a friendly environment.'
    },
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    date: 'Il y a 2 semaines',
    verified: true
  },
  {
    id: 'rev-2',
    studentName: 'Salma El Fassi',
    course: {
      fr: 'Bureautique & Excel Avancé',
      ar: 'المكتبات وإكسيل المتقدم',
      en: 'Advanced Excel & Office'
    },
    rating: 5,
    comment: {
      fr: 'La formation Excel m\'a permis de décrocher mon emploi ! Les explications sont concrètes et le centre est très bien équipé. Merci FEDA Centre.',
      ar: 'دورة إكسيل مكنتني من الحصول على وظيفتي! الشروحات تطبيقية والمركز مجهز بشكل ممتاز. شكراً مركز FEDA.',
      en: 'The Excel training helped me land my current job! Extremely practical lessons and top-quality equipment.'
    },
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    date: 'Il y a 1 mois',
    verified: true
  },
  {
    id: 'rev-3',
    studentName: 'Hamza Chraibi',
    course: {
      fr: 'Français Professionnel & Soft Skills',
      ar: 'الفرنسية المهنية والمهارات الذاتية',
      en: 'Business French & Communication'
    },
    rating: 5,
    comment: {
      fr: 'Excellente expérience de formation. Les horaires du soir conviennent parfaitement aux salariés. L\'attestation de formation valorise vraiment le CV.',
      ar: 'تجربة تكوين ممتازة. التوقيت المسائي يتماشى تماماً مع الموظفين. شهادة التكوين تعطي قيمة مضافة حقيقية للسيرة الذاتية.',
      en: 'Great learning experience. Evening slots suit working professionals perfectly and the completion certificate is a great CV addition.'
    },
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    date: 'Il y a 3 semaines',
    verified: true
  }
];

export const initialFAQs: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'registration',
    question: {
      fr: 'Comment s\'inscrire aux formations du FEDA Centre de Formation ?',
      ar: 'كيف يمكنني التسجيل في دورات مركز FEDA للتكوين؟',
      en: 'How do I enroll in FEDA Training Center courses?'
    },
    answer: {
      fr: 'Vous pouvez vous inscrire directement en remplissant notre formulaire en ligne, en nous contactant via WhatsApp au +212 648 98 72 75, ou en vous rendant directement à notre siège à Berrechid (3ème Étage, Appt 11, Résidence Haj Ahmed, Bd Mohamed V).',
      ar: 'يمكنك التسجيل مباشرة عبر ملء استمارة الموقع، أو التواصل معنا عبر الواتساب على الرقم 75 72 98 648 212+، أو زيارة مقرنا ببرشيد (الطابق 3، شقة 11، إقامة حاج أحمد، شارع محمد الخامس).',
      en: 'You can register by completing our online form, messaging us on WhatsApp (+212 648 98 72 75), or visiting our center in Berrechid.'
    }
  },
  {
    id: 'faq-2',
    category: 'certificates',
    question: {
      fr: 'Quelles certifications délivrez-vous à la fin des cours ?',
      ar: 'ما هي الشهادات التي يتم تسليمها عند نهاية التكوين؟',
      en: 'What certificates do you issue upon course completion?'
    },
    answer: {
      fr: 'À la fin de chaque programme validé, FEDA délivre une Attestation de Formation officielle (Certificat de Fin de Formation) attestant des compétences acquises et du niveau atteint.',
      ar: 'عند نهاية كل برنامج ناجح، يسلم مركز FEDA شهادة تكوين رسمية (Attestation de Formation / Certificat de Fin de Formation) تثبت المهارات المكتسبة والمستوى المحقق.',
      en: 'Upon completing any course, FEDA issues an official Certificate of Completion (Attestation de Formation) validating your skills.'
    }
  },
  {
    id: 'faq-3',
    category: 'schedule',
    question: {
      fr: 'Quels sont les horaires des cours disponibles ?',
      ar: 'ما هي التوقيتات المتاحة للدراسة؟',
      en: 'What course schedules are available?'
    },
    answer: {
      fr: 'Nos cours s\'adaptent à tous les emplois du temps : créneaux du matin (09h-12h), de l\'après-midi (15h-18h), du soir (18h30-21h) et séances le week-end (samedi et dimanche).',
      ar: 'تناسب مواعيدنا جميع الفئات: حُصص صباحية (09:00 - 12:00)، بعد الزوال (15:00 - 18:00)، مسائية (18:30 - 21:00) وحُصص نهاية الأسبوع (السبت والأحد).',
      en: 'We offer flexible sessions: Morning (9am-12pm), Afternoon (3pm-6pm), Evening (6:30pm-9pm), and Weekend options.'
    }
  },
  {
    id: 'faq-4',
    category: 'courses',
    question: {
      fr: 'Les débutants peuvent-ils rejoindre les cours de langues ?',
      ar: 'هل يمكن للمبتدئين الالتحاق بدورات اللغات؟',
      en: 'Can beginners join the language classes?'
    },
    answer: {
      fr: 'Absolument ! Nous proposons des groupes spécifiques pour les vrais débutants (A1) jusqu\'aux niveaux avancés, avec un test de niveau préalable gratuit pour vous orienter vers la classe idéale.',
      ar: 'بالتأكيد! نوفر مجموعات خاصة بالمبتدئين (A1) وصولاً إلى المستويات المتقدمة، مع اختبار تحديد مستوى مجاني لتوجيهك للمجموعة المناسبة.',
      en: 'Absolutely! We have dedicated classes starting from absolute beginner (A1) with a free entry level evaluation.'
    }
  },
  {
    id: 'faq-5',
    category: 'general',
    question: {
      fr: 'Où se situe exactement le FEDA Centre de Formation à Berrechid ?',
      ar: 'أين يوجد مقر مركز FEDA للتكوين بمدينة برشيد؟',
      en: 'Where is FEDA Training Center located in Berrechid?'
    },
    answer: {
      fr: 'Nous sommes idéalement situés au cœur de Berrechid : 3ème Étage, Appartement N°11, Résidence Haj Ahmed, à l\'angle de la Rue Yacoub El Mansour et du Boulevard Mohamed V. (Google Maps Plus Code: 7C88+G8 Berrechid).',
      ar: 'يقع مركزنا بموقع استراتيجي وسط مدينة برشيد: الطابق 3، شقة رقم 11، إقامة حاج أحمد، تقاطع زنقة يعقوب المنصور وشارع محمد الخامس. (رمز جوجل بلس: 7C88+G8 Berrechid).',
      en: 'We are located at 3rd Floor, Apt N°11, Haj Ahmed Residence, Corner of Rue Yacoub El Mansour & Bd Mohamed V, Berrechid.'
    }
  }
];
