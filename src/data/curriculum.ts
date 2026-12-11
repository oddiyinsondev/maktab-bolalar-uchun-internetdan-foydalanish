import {
  DetectiveQuestion,
  GuessProfessionQuestion,
  LessonModule,
  MatchPair,
  ProfessionItem,
  RawTestQuestion,
  ShuffledTestQuestion,
  TrueFalseQuestion,
} from '../types';

export const ROBOT_PHRASES = {
  welcome: 'Salom, bilimdonlar! Bugun biz internet olamiga sayohat qilamiz!',
  lessonStart:
    'Men Assistant Teacherman. Bugun sizlarga internet kasblarda qanday yordam berishini ko‘rsataman.',
  alphabetStart: 'Keling, harflar va ularga mos chiroyli so‘zlarni o‘rganamiz!',
  correct: 'Ajoyib! Sen juda zukko ekansan!',
  wrong: 'Yana bir bor o‘ylab ko‘r. Sen uddalaysan!',
  testFinish: 'Barakalla! Bugun juda ko‘p yangi bilim olding!',
  gamesWelcome: 'O‘yinlar maydoniga xush kelibsan! Qaysi o‘yinni o‘ynaymiz?',
};

export const PROFESSIONS: ProfessionItem[] = [
  {
    id: 'teacher',
    name: 'O‘qituvchi',
    shortDesc: 'Elektron darslik, video va rasmlardan foydalanadi.',
    internetExample: 'Darsda qiziqarli video va rasmlar ko‘rsatadi.',
    illustration: 'prof-teacher',
    accentColor: '#2878E8',
    badgeEmoji: '👩‍🏫',
  },
  {
    id: 'doctor',
    name: 'Shifokor',
    shortDesc: 'Tibbiy ma’lumotlarni o‘rganadi.',
    internetExample: 'Bemorlarni davolash uchun yangi bilimlarni o‘qiydi.',
    illustration: 'prof-doctor',
    accentColor: '#42B883',
    badgeEmoji: '👨‍⚕️',
  },
  {
    id: 'farmer',
    name: 'Fermer',
    shortDesc: 'Ob-havo va ekinlar haqida kuzatadi.',
    internetExample: 'Yomg‘ir yoki quyoshni oldindan ko‘rib ekin ekadi.',
    illustration: 'prof-farmer',
    accentColor: '#56B847',
    badgeEmoji: '👨‍🌾',
  },
  {
    id: 'builder',
    name: 'Quruvchi',
    shortDesc: 'Elektron chizmalar bilan ishlaydi.',
    internetExample: 'Planshetda uy chizmasini ko‘rib quradi.',
    illustration: 'prof-builder',
    accentColor: '#FF8A3D',
    badgeEmoji: '👷',
  },
  {
    id: 'chef',
    name: 'Oshpaz',
    shortDesc: 'Yangi retseptlarni izlaydi.',
    internetExample: 'Mazali tort va taomlar retseptini topadi.',
    illustration: 'prof-chef',
    accentColor: '#E85D75',
    badgeEmoji: '👨‍🍳',
  },
  {
    id: 'seller',
    name: 'Sotuvchi',
    shortDesc: 'Mahsulot ko‘rsatadi va buyurtma oladi.',
    internetExample: 'Onlayn do‘kondan kelgan buyurtmalarni yuboradi.',
    illustration: 'prof-seller',
    accentColor: '#7C5CE7',
    badgeEmoji: '🛍️',
  },
];

export const LESSON_MODULES: LessonModule[] = [
  {
    id: 1,
    title: '1. Internet nima?',
    shortTitle: 'Internet',
    intro: 'Internet — dunyodagi kompyuter va telefonlarni bog‘laydigan katta tarmoq.',
    badgeColor: '#2878E8',
    items: [
      {
        id: 'm1-1',
        title: 'Ma’lumot izlaymiz',
        description: 'Savollarga tezda javob topamiz.',
        illustration: 'search-info',
        color: '#2878E8',
      },
      {
        id: 'm1-2',
        title: 'Xabar yuboramiz',
        description: 'Do‘stlarimiz bilan gaplashamiz.',
        illustration: 'send-message',
        color: '#7C5CE7',
      },
      {
        id: 'm1-3',
        title: 'Video ko‘ramiz',
        description: 'Dars va multfilmlar ko‘ramiz.',
        illustration: 'watch-video',
        color: '#FF8A3D',
      },
      {
        id: 'm1-4',
        title: 'Kitob o‘qiymiz',
        description: 'Elektron kitob va ertaklar o‘qiymiz.',
        illustration: 'ebook',
        color: '#42B883',
      },
      {
        id: 'm1-5',
        title: 'Bilim olamiz',
        description: 'Uyda turib onlayn o‘rganamiz.',
        illustration: 'remote-learning',
        color: '#E85D75',
      },
    ],
    teacherQuestion: 'Internet yordamida nimalar qilamiz?',
    teacherAnswer: 'Ma’lumot izlaymiz, xabar yuboramiz, video ko‘ramiz, kitob o‘qiymiz va bilim olamiz.',
  },
  {
    id: 2,
    title: '2. Texnologiyalar',
    shortTitle: 'Texnologiya',
    intro: 'Internetdagi eng foydali yordamchilar bilan tanish!',
    badgeColor: '#7C5CE7',
    items: [
      {
        id: 'm2-1',
        title: 'Wi-Fi',
        description: 'Simsiz internetga ulaydi.',
        illustration: 'tech-wifi',
        color: '#2878E8',
      },
      {
        id: 'm2-2',
        title: 'Elektron pochta',
        description: 'Tez xat yuboradi.',
        illustration: 'tech-email',
        color: '#7C5CE7',
      },
      {
        id: 'm2-3',
        title: 'Videoaloqa',
        description: 'Ko‘rib suhbatlashish imkoni.',
        illustration: 'tech-video',
        color: '#42B883',
      },
      {
        id: 'm2-4',
        title: 'Elektron xarita',
        description: 'Manzil topishga yordam beradi.',
        illustration: 'tech-map',
        color: '#FF8A3D',
      },
      {
        id: 'm2-5',
        title: 'Onlayn ta’lim',
        description: 'Internetda dars olish.',
        illustration: 'tech-online-edu',
        color: '#E85D75',
      },
      {
        id: 'm2-6',
        title: 'Bulutli saqlash',
        description: 'Fayllarni internetda saqlaydi.',
        illustration: 'tech-cloud',
        color: '#25A8D6',
      },
    ],
    teacherQuestion: 'Manzil topish uchun nima kerak?',
    teacherAnswer: 'Elektron xarita!',
  },
  {
    id: 3,
    title: '3. Kasblar olami',
    shortTitle: 'Kasblar',
    intro: 'Kasblarni bosib, internet ularga qanday yordam berishini ko‘r!',
    badgeColor: '#FFC857',
    professions: PROFESSIONS,
    teacherQuestion: 'O‘qituvchi, shifokor va fermerga internet nega kerak?',
    teacherAnswer: 'O‘qituvchi darslik oladi, shifokor tibbiy bilim o‘qiydi, fermer ob-havoni kuzatadi.',
  },
  {
    id: 4,
    title: '4. Internet foydasi',
    shortTitle: 'Foydasi',
    intro: 'Internet bizning ishimizni tez va oson qiladi!',
    badgeColor: '#42B883',
    items: [
      {
        id: 'm4-1',
        title: 'Bilim olish',
        description: 'Yangi fanlarni o‘rganamiz.',
        illustration: 'benefit-knowledge',
        color: '#2878E8',
      },
      {
        id: 'm4-2',
        title: 'Tez topish',
        description: 'Savolga darrov javob topamiz.',
        illustration: 'benefit-fast',
        color: '#7C5CE7',
      },
      {
        id: 'm4-3',
        title: 'Muloqot',
        description: 'Uzoqdagi yaqinlar bilan bog‘lanamiz.',
        illustration: 'benefit-chat',
        color: '#42B883',
      },
      {
        id: 'm4-4',
        title: 'Yo‘l topish',
        description: 'Xaritada manzilni adashmay topamiz.',
        illustration: 'benefit-map',
        color: '#FF8A3D',
      },
      {
        id: 'm4-5',
        title: 'Qulay ish',
        description: 'Ishlarni tez va oson bajaramiz.',
        illustration: 'benefit-easy',
        color: '#E85D75',
      },
    ],
    teacherQuestion: 'Internet bizga qanday foyda beradi?',
    teacherAnswer: 'Tez ma’lumot topish, bilim olish va muloqot qilishda yordam beradi.',
  },
  {
    id: 5,
    title: '5. Xavfsizlik',
    shortTitle: 'Xavfsizlik',
    intro: 'Internetda o‘zingni himoya qilish uchun 5 ta qoidani bil!',
    badgeColor: '#E85D75',
    items: [
      {
        id: 'm5-1',
        title: 'Parolni sir saqla',
        description: 'Parolni begonalarga aytma.',
        illustration: 'safe-password',
        color: '#2878E8',
      },
      {
        id: 'm5-2',
        title: 'Manzilni yozma',
        description: 'Shaxsiy ma’lumotni tarqatma.',
        illustration: 'safe-privacy',
        color: '#7C5CE7',
      },
      {
        id: 'm5-3',
        title: 'Havolani ochma',
        description: 'Notanish havolani bosma.',
        illustration: 'safe-links',
        color: '#FF8A3D',
      },
      {
        id: 'm5-4',
        title: 'Kattalarga ayt',
        description: 'Shubhali holatda ota-onaga murojaat qil.',
        illustration: 'safe-adults',
        color: '#42B883',
      },
      {
        id: 'm5-5',
        title: 'Darrov ishonma',
        description: 'Har qanday xabarni tekshir.',
        illustration: 'safe-verify',
        color: '#E85D75',
      },
    ],
    teacherQuestion: 'Notanish odam parol so‘rasa nima qilamiz?',
    teacherAnswer: 'Bermaymiz va ota-onaga yoki o‘qituvchiga aytamiz.',
  },
];

// Game 1: Kasbni top! (10 questions)
export const GUESS_PROFESSION_QUESTIONS: GuessProfessionQuestion[] = [
  {
    id: 1,
    illustration: 'prof-teacher',
    clue: 'Elektron darslik va rasmlar bilan dars o‘tadi.',
    options: ['O‘qituvchi', 'Shifokor', 'Oshpaz'],
    correctAnswer: 'O‘qituvchi',
  },
  {
    id: 2,
    illustration: 'prof-doctor',
    clue: 'Tibbiy ma’lumotlarni o‘rganadi va bemor davolaydi.',
    options: ['Quruvchi', 'Shifokor', 'Fermer'],
    correctAnswer: 'Shifokor',
  },
  {
    id: 3,
    illustration: 'prof-farmer',
    clue: 'Ob-havo va ekinlar haqida kuzatadi.',
    options: ['Fermer', 'Sotuvchi', 'O‘qituvchi'],
    correctAnswer: 'Fermer',
  },
  {
    id: 4,
    illustration: 'prof-builder',
    clue: 'Elektron chizmalar bilan uy quradi.',
    options: ['Oshpaz', 'Quruvchi', 'Shifokor'],
    correctAnswer: 'Quruvchi',
  },
  {
    id: 5,
    illustration: 'prof-chef',
    clue: 'Internetdan mazali taom retseptlarini izlaydi.',
    options: ['Oshpaz', 'Fermer', 'Quruvchi'],
    correctAnswer: 'Oshpaz',
  },
  {
    id: 6,
    illustration: 'prof-seller',
    clue: 'Mahsulot ko‘rsatadi va buyurtma oladi.',
    options: ['Shifokor', 'Sotuvchi', 'O‘qituvchi'],
    correctAnswer: 'Sotuvchi',
  },
  {
    id: 7,
    illustration: 'tech-online-edu',
    clue: 'Bolalar uchun video dars tayyorlaydi.',
    options: ['O‘qituvchi', 'Oshpaz', 'Quruvchi'],
    correctAnswer: 'O‘qituvchi',
  },
  {
    id: 8,
    illustration: 'tech-map',
    clue: 'Buyurtmani manzilga yetkazish uchun xaritaga qaraydi.',
    options: ['Sotuvchi', 'Fermer', 'Oshpaz'],
    correctAnswer: 'Sotuvchi',
  },
  {
    id: 9,
    illustration: 'watch-video',
    clue: 'Video ko‘rib chiroyli tort bezamoqda.',
    options: ['Quruvchi', 'Oshpaz', 'Shifokor'],
    correctAnswer: 'Oshpaz',
  },
  {
    id: 10,
    illustration: 'tech-cloud',
    clue: 'Kompyuterda bemorlarning tahlil natijasini ko‘radi.',
    options: ['Shifokor', 'Sotuvchi', 'Fermer'],
    correctAnswer: 'Shifokor',
  },
];

// Game 2: Mosini birlashtir!
export const MATCH_PAIRS: MatchPair[] = [
  { id: 'teacher', profession: 'O‘qituvchi', internetUse: 'Elektron darslik', illustration: 'prof-teacher' },
  { id: 'farmer', profession: 'Fermer', internetUse: 'Ob-havo', illustration: 'prof-farmer' },
  { id: 'doctor', profession: 'Shifokor', internetUse: 'Tibbiy ma’lumot', illustration: 'prof-doctor' },
  { id: 'chef', profession: 'Oshpaz', internetUse: 'Retsept', illustration: 'prof-chef' },
  { id: 'seller', profession: 'Sotuvchi', internetUse: 'Buyurtmalar', illustration: 'prof-seller' },
  { id: 'builder', profession: 'Quruvchi', internetUse: 'Elektron chizmalar', illustration: 'prof-builder' },
];

// Game 3: To‘g‘ri yoki noto‘g‘ri?
export const TRUE_FALSE_QUESTIONS: TrueFalseQuestion[] = [
  {
    id: 1,
    statement: 'Wi-Fi qurilmalarni simsiz internetga ulaydi.',
    isTrue: true,
    explanation: 'To‘g‘ri! Wi-Fi simsiz internet beradi.',
    illustration: 'tech-wifi',
  },
  {
    id: 2,
    statement: 'Parolni hammaga aytish kerak.',
    isTrue: false,
    explanation: 'Noto‘g‘ri! Parol sir saqlanadi.',
    illustration: 'safe-password',
  },
  {
    id: 3,
    statement: 'Fermer internetda ob-havoni kuzatadi.',
    isTrue: true,
    explanation: 'To‘g‘ri! Ob-havo ekinlar uchun muhim.',
    illustration: 'prof-farmer',
  },
  {
    id: 4,
    statement: 'Elektron xarita ovqat pishirish uchun kerak.',
    isTrue: false,
    explanation: 'Noto‘g‘ri! Xarita manzil topish uchun kerak.',
    illustration: 'tech-map',
  },
  {
    id: 5,
    statement: 'Videoaloqa uzoqdan ko‘rishib gaplashishga yordam beradi.',
    isTrue: true,
    explanation: 'To‘g‘ri! Videoaloqa yuzma-yuz gaplashtiradi.',
    illustration: 'tech-video',
  },
  {
    id: 6,
    statement: 'Oshpaz internetdan yangi retsept izlaydi.',
    isTrue: true,
    explanation: 'To‘g‘ri! Internetda mazali retseptlar ko‘p.',
    illustration: 'prof-chef',
  },
];

// Game 4: Internet detektivi
export const DETECTIVE_QUESTIONS: DetectiveQuestion[] = [
  {
    id: 1,
    situation: 'Notanish odam sizdan parolingizni so‘radi. Nima qilasiz?',
    illustration: 'safe-password',
    options: [
      { text: 'Yozib yuboraman.', isSafe: false, feedback: 'Parolni berish mumkin emas!' },
      { text: 'Bermayman va ota-onamga aytaman.', isSafe: true, feedback: 'Barakalla! Eng to‘g‘ri qaror!' },
      { text: 'Yarmini aytaman.', isSafe: false, feedback: 'Parolni umuman aytmang.' },
    ],
  },
  {
    id: 2,
    situation: '"Sovg‘a yutdingiz, bosing!" degan notanish havola keldi. Nima qilasiz?',
    illustration: 'safe-links',
    options: [
      { text: 'Ochmayman va kattalarga ko‘rsataman.', isSafe: true, feedback: 'Ajoyib! Notanish havola xavfli.' },
      { text: 'Darrov bosaman.', isSafe: false, feedback: 'Notanish havolani bosish xavfli!' },
      { text: 'Do‘stlarimga yuboraman.', isSafe: false, feedback: 'Shubhali havolani tarqatmang.' },
    ],
  },
  {
    id: 3,
    situation: 'O‘yinda uy manzilingizni so‘rashdi. Nima qilasiz?',
    illustration: 'safe-privacy',
    options: [
      { text: 'Yozib beraman.', isSafe: false, feedback: 'Manzilni sir saqlash kerak!' },
      { text: 'Aytmayman va chiqib ketaman.', isSafe: true, feedback: 'Zukko detektiv!' },
      { text: 'Telefon raqamimni beraman.', isSafe: false, feedback: 'Shaxsiy ma’lumotni bermang.' },
    ],
  },
  {
    id: 4,
    situation: 'Ekranda tushunarsiz oyna chiqib qoldi. Nima qilasiz?',
    illustration: 'safe-adults',
    options: [
      { text: 'O‘qituvchi yoki ota-onamni chaqiraman.', isSafe: true, feedback: 'To‘g‘ri! Kattalar yordam beradi.' },
      { text: 'Hamma tugmani bosaman.', isSafe: false, feedback: 'Shoshilib tugma bosmang.' },
      { text: 'Hech kimga aytmayman.', isSafe: false, feedback: 'Kattalarga aytish kerak.' },
    ],
  },
];

// Test — 10 questions
export const RAW_TEST_QUESTIONS: RawTestQuestion[] = [
  {
    id: 1,
    question: 'Internet nima?',
    options: ['Axborot almashish tarmog‘i.', 'Faqat televizor.', 'Faqat o‘yin.'],
    correctIndex: 0,
    hint: 'Internet — ma’lumot almashish tarmog‘i.',
  },
  {
    id: 2,
    question: 'O‘qituvchi internetdan nima uchun foydalanadi?',
    options: ['Dars materiallarini topish.', 'Ovqat pishirish.', 'Daraxt ekish.'],
    correctIndex: 0,
    hint: 'O‘qituvchi dars materiallari topadi.',
  },
  {
    id: 3,
    question: 'Fermer internetdan qanday foydalanadi?',
    options: ['Ob-havoni kuzatadi.', 'Qo‘shiq yozadi.', 'Kitob chop etadi.'],
    correctIndex: 0,
    hint: 'Fermer ob-havoni kuzatadi.',
  },
  {
    id: 4,
    question: 'Elektron pochta nima uchun kerak?',
    options: ['Xat yuborish.', 'Ovqat tayyorlash.', 'Rasm chizish.'],
    correctIndex: 0,
    hint: 'Elektron pochta xat yuborish uchun kerak.',
  },
  {
    id: 5,
    question: 'Videoaloqa nima?',
    options: ['Video orqali masofadan suhbatlashish.', 'Kitob o‘qish.', 'Rasm chop etish.'],
    correctIndex: 0,
    hint: 'Video orqali suhbatlashishdir.',
  },
  {
    id: 6,
    question: 'Shifokor internetdan nima uchun foydalanadi?',
    options: ['Tibbiy ma’lumotlarni o‘rganish.', 'Mashina ta’mirlash.', 'Uy qurish.'],
    correctIndex: 0,
    hint: 'Shifokor tibbiy ma’lumotlarni o‘rganadi.',
  },
  {
    id: 7,
    question: 'Parolni qanday saqlash kerak?',
    options: ['Hammaga aytish.', 'Sir saqlash.', 'Ochiq joyga yozish.'],
    correctIndex: 1,
    hint: 'Parolni doim sir saqlash kerak.',
  },
  {
    id: 8,
    question: 'Elektron xarita nima uchun kerak?',
    options: ['Manzil topish.', 'Ovqat pishirish.', 'Qo‘shiq kuylash.'],
    correctIndex: 0,
    hint: 'Elektron xarita manzil topishga yordam beradi.',
  },
  {
    id: 9,
    question: 'Onlayn ta’lim nima?',
    options: ['Internet orqali bilim olish.', 'Ko‘chada o‘ynash.', 'Televizor ko‘rish.'],
    correctIndex: 0,
    hint: 'Internet orqali bilim olishdir.',
  },
  {
    id: 10,
    question: 'Internetdan qanday foydalanish kerak?',
    options: [
      'Xavfsiz va foydali maqsadda.',
      'Har qanday ma’lumotga ishonib.',
      'Shaxsiy ma’lumotlarni hammaga berib.',
    ],
    correctIndex: 0,
    hint: 'Doim xavfsiz va foydali maqsadda foydalanamiz.',
  },
];

export function getShuffledTestQuestions(): ShuffledTestQuestion[] {
  return RAW_TEST_QUESTIONS.map((q) => {
    const tagged = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex,
    }));

    for (let i = tagged.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
    }

    return {
      id: q.id,
      question: q.question,
      options: tagged.map((item) => item.text),
      correctIndex: tagged.findIndex((item) => item.isCorrect),
      hint: q.hint,
    };
  });
}
