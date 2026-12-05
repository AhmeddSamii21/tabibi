import type {
  Area,
  Clinic,
  DaySchedule,
  Doctor,
  Gender,
  Review,
  Specialty,
  VisitType,
} from '../types'
import { ARABIC_DAYS, ARABIC_MONTHS, toDateKey } from '../lib/format'

export const SPECIALTIES: Specialty[] = [
  'باطنة',
  'أطفال',
  'أسنان',
  'جلدية',
  'عيون',
  'نساء وتوليد',
  'عظام',
  'قلب',
  'نفسية',
  'أنف وأذن وحنجرة',
]

export const AREAS: Area[] = [
  'مدينة نصر',
  'المعادي',
  'مصر الجديدة',
  'الدقي',
  'فيصل',
  'التجمع',
  'أكتوبر',
  'الإسكندرية',
]

export const VISIT_TYPES: VisitType[] = ['عيادة', 'فيديو', 'زيارة منزلية']

export const GENDERS: Gender[] = ['ذكر', 'أنثى']

const REVIEW_AUTHORS = [
  'منى سالم',
  'أحمد فتحي',
  'هالة إبراهيم',
  'محمود عبد الله',
  'دينا رأفت',
  'عمرو الشامي',
  'ريهام نجيب',
  'سمير عادل',
  'نجلاء حسن',
  'كريم مصطفى',
  'سارة فؤاد',
  'وليد رمضان',
]

const REVIEW_TEXTS = [
  'تعامل راقٍ وشرح واضح للحالة، وانتظرت في العيادة وقتًا قصيرًا فقط.',
  'الطبيب استمع لكل التفاصيل وطمأنني قبل البدء في العلاج. تجربة مريحة.',
  'حجزت عبر طبيبي ووصلت في الموعد بالضبط، والعيادة منظمة ونظيفة.',
  'شرح خطة العلاج خطوة بخطوة ورد على كل أسئلتي بصبر. أنصح به بشدة.',
  'متابعة جيدة بعد الزيارة، والنتيجة تحسنت بشكل ملحوظ خلال أسبوعين.',
  'طبيب متمكن وأمين، ولم يصف أي دواء غير ضروري. شكرًا لطبيبي.',
  'أول مرة أحجز إلكترونيًا وكانت التجربة سهلة من البداية للنهاية.',
  'الاستقبال محترم والمواعيد منضبطة، والكشف كان شاملًا لكل التفاصيل.',
  'تعامل هادئ ومحترم مع الأطفال، وابني لم يخف من الكشف هذه المرة.',
  'جلسة مطمئنة ومفيدة، وشرح لي التمارين والخطوات التي أحتاجها للمنزل.',
  'ساعدني في اختيار العلاج المناسب لحالتي، والمتابعة كانت مستمرة.',
  'مواعيد مرنة تناسب العمل، وتأكيد الحجز جاء فورًا بعد الدفع في العيادة.',
]

const REVIEW_DATES = [
  'قبل ٣ أيام',
  'قبل أسبوع',
  'قبل أسبوعين',
  'قبل شهر',
  'قبل شهرين',
]

function buildReviews(seed: number): Review[] {
  return [0, 1, 2].map((offset) => {
    const index = seed * 3 + offset
    return {
      id: `review-${seed}-${offset}`,
      author: REVIEW_AUTHORS[index % REVIEW_AUTHORS.length],
      rating: (seed + offset) % 3 === 0 ? 4 : 5,
      date: REVIEW_DATES[(seed + offset) % REVIEW_DATES.length],
      text: REVIEW_TEXTS[index % REVIEW_TEXTS.length],
    }
  })
}

function buildSlots(startHour: number, endHour: number, stepMinutes: number): string[] {
  const slots: string[] = []
  const start = startHour * 60
  const end = endHour * 60
  for (let minutes = start; minutes + stepMinutes <= end; minutes += stepMinutes) {
    const hour = Math.floor(minutes / 60)
    const minute = minutes % 60
    slots.push(`${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`)
  }
  return slots
}

function buildAvailability(
  workingDays: number[],
  startHour: number,
  endHour: number,
  stepMinutes: number,
): DaySchedule[] {
  const base = new Date()
  base.setHours(12, 0, 0, 0)
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(base)
    date.setDate(base.getDate() + index)
    const dayOfWeek = date.getDay()
    return {
      date: toDateKey(date),
      dayName: ARABIC_DAYS[dayOfWeek],
      dayNumber: date.getDate(),
      monthName: ARABIC_MONTHS[date.getMonth()],
      slots: workingDays.includes(dayOfWeek)
        ? buildSlots(startHour, endHour, stepMinutes)
        : [],
    }
  })
}

type DoctorSeed = Omit<Doctor, 'availability' | 'reviews'> & {
  startHour: number
  endHour: number
  stepMinutes: number
  reviewSeed: number
}

function makeDoctor(seed: DoctorSeed): Doctor {
  const { startHour, endHour, stepMinutes, reviewSeed, ...rest } = seed
  return {
    ...rest,
    availability: buildAvailability(rest.workingDays, startHour, endHour, stepMinutes),
    reviews: buildReviews(reviewSeed),
  }
}

export const CLINICS: Clinic[] = [
  {
    id: 'c1',
    name: 'عيادات النيل التخصصية',
    area: 'مدينة نصر',
    rating: 4.8,
    doctorsCount: 3,
    specialties: ['باطنة', 'قلب'],
    address: '١٢ شارع عباس العقاد، مدينة نصر، القاهرة',
    description:
      'مجمع عيادات متكامل يضم نخبة من استشاريي الباطنة والقلب، مع معمل تحاليل وأشعة داخلية ومواعيد مسائية.',
  },
  {
    id: 'c2',
    name: 'مركز المعادي الطبي',
    area: 'المعادي',
    rating: 4.7,
    doctorsCount: 3,
    specialties: ['أطفال', 'أنف وأذن وحنجرة', 'قلب'],
    address: '٢٥ شارع ٩، المعادي، القاهرة',
    description:
      'مركز طبي عائلي يقدم رعاية الأطفال والكبار في مكان واحد، ويوفر خدمة المتابعة المنزلية للحالات المستقرة.',
  },
  {
    id: 'c3',
    name: 'عيادة سمايل دنت',
    area: 'مصر الجديدة',
    rating: 4.6,
    doctorsCount: 2,
    specialties: ['أسنان'],
    address: '٧ شارع الحجاز، مصر الجديدة، القاهرة',
    description:
      'عيادة متخصصة في طب وتجميل الأسنان وتقويمها، مجهزة بأحدث أجهزة الأشعة الرقمية والتعقيم.',
  },
  {
    id: 'c4',
    name: 'عيادة الجلدية الحديثة',
    area: 'الدقي',
    rating: 4.8,
    doctorsCount: 2,
    specialties: ['جلدية'],
    address: '١٨ شارع التحرير، الدقي، الجيزة',
    description:
      'عيادة جلدية وتجميلية تقدم علاجات البشرة والشعر والليزر، بجلسات مخصصة لكل حالة ومتابعة دورية.',
  },
  {
    id: 'c5',
    name: 'مركز البصر',
    area: 'فيصل',
    rating: 4.7,
    doctorsCount: 2,
    specialties: ['عيون'],
    address: '٣ شارع الملك فيصل، فيصل، الجيزة',
    description:
      'مركز متخصص في طب وجراحة العيون وفحص النظر والليزر، مع أجهزة تشخيص حديثة وفريق تمريض مدرب.',
  },
  {
    id: 'c6',
    name: 'مركز وادي النيل للنساء والأطفال',
    area: 'التجمع',
    rating: 4.9,
    doctorsCount: 2,
    specialties: ['نساء وتوليد', 'أطفال'],
    address: '١٢ شارع التسعين الشمالي، التجمع الخامس، القاهرة',
    description:
      'مركز متخصص في صحة المرأة والطفل، يوفر متابعة الحمل وحديثي الولادة في بيئة هادئة ومجهزة.',
  },
]

const doctorSeeds: DoctorSeed[] = [
  {
    id: 'ahmed-samy',
    name: 'د. أحمد سامي',
    title: 'استشاري أمراض الباطنة والسكري',
    specialty: 'باطنة',
    experience: 15,
    rating: 4.9,
    reviewsCount: 324,
    fee: 350,
    area: 'مدينة نصر',
    clinicId: 'c1',
    clinicName: 'عيادات النيل التخصصية',
    clinicAddress: '١٢ شارع عباس العقاد، مدينة نصر، القاهرة',
    gender: 'ذكر',
    visitTypes: ['عيادة', 'فيديو'],
    about:
      'يتبع أحدث البروتوكولات في تشخيص وعلاج أمراض الباطنة والسكري وضغط الدم، ويؤمن بأن الاستماع الجيد للمريض هو أول خطوة نحو علاج صحيح.',
    education: [
      'بكالوريوس الطب والجراحة، جامعة القاهرة',
      'ماجستير أمراض الباطنة العامة، جامعة عين شمس',
      'عضو الجمعية المصرية لأمراض السكري والغدد الصماء',
    ],
    languages: ['العربية', 'الإنجليزية'],
    workingDays: [6, 1, 3],
    workingHours: 'من ١٠ صباحًا حتى ٦ مساءً',
    startHour: 10,
    endHour: 18,
    stepMinutes: 30,
    reviewSeed: 0,
  },
  {
    id: 'mona-abdelrahman',
    name: 'د. منى عبد الرحمن',
    title: 'استشارية طب الأطفال وحديثي الولادة',
    specialty: 'أطفال',
    experience: 12,
    rating: 4.8,
    reviewsCount: 287,
    fee: 300,
    area: 'المعادي',
    clinicId: 'c2',
    clinicName: 'مركز المعادي الطبي',
    clinicAddress: '٢٥ شارع ٩، المعادي، القاهرة',
    gender: 'أنثى',
    visitTypes: ['عيادة', 'زيارة منزلية'],
    about:
      'تتابع نمو الأطفال وتطورهم منذ الولادة، وتقدم خطط تغذية ووقاية عملية للأسرة، مع أسلوب هادئ يطمئن الطفل ووالديه.',
    education: [
      'بكالوريوس الطب والجراحة، جامعة القاهرة',
      'ماجستير طب الأطفال، جامعة القاهرة',
      'دبلومة حديثي الولادة، مستشفى القصر العيني',
    ],
    languages: ['العربية', 'الإنجليزية'],
    workingDays: [0, 2, 4],
    workingHours: 'من ٩ صباحًا حتى ٥ مساءً',
    startHour: 9,
    endHour: 17,
    stepMinutes: 30,
    reviewSeed: 1,
  },
  {
    id: 'karim-elshenawy',
    name: 'د. كريم الشناوي',
    title: 'أخصائي طب وتجميل الأسنان',
    specialty: 'أسنان',
    experience: 9,
    rating: 4.7,
    reviewsCount: 198,
    fee: 450,
    area: 'مصر الجديدة',
    clinicId: 'c3',
    clinicName: 'عيادة سمايل دنت',
    clinicAddress: '٧ شارع الحجاز، مصر الجديدة، القاهرة',
    gender: 'ذكر',
    visitTypes: ['عيادة'],
    about:
      'متخصص في تجميل الأسنان وعلاج الجذور وتركيبات الزيركون، ويعتمد على التصوير الرقمي لتوضيح خطة العلاج للمريض قبل البدء.',
    education: [
      'بكالوريوس طب وجراحة الفم والأسنان، جامعة عين شمس',
      'دبلومة تجميل الأسنان، جامعة عين شمس',
      'عضو الجمعية المصرية لطب الأسنان التجميلي',
    ],
    languages: ['العربية', 'الإنجليزية'],
    workingDays: [6, 0, 1, 3],
    workingHours: 'من ١١ صباحًا حتى ٨ مساءً',
    startHour: 11,
    endHour: 20,
    stepMinutes: 45,
    reviewSeed: 2,
  },
  {
    id: 'sara-mostafa',
    name: 'د. سارة مصطفى',
    title: 'استشارية الأمراض الجلدية والتجميل',
    specialty: 'جلدية',
    experience: 14,
    rating: 4.9,
    reviewsCount: 412,
    fee: 500,
    area: 'الدقي',
    clinicId: 'c4',
    clinicName: 'عيادة الجلدية الحديثة',
    clinicAddress: '١٨ شارع التحرير، الدقي، الجيزة',
    gender: 'أنثى',
    visitTypes: ['عيادة', 'فيديو'],
    about:
      'تقدم علاجات متكاملة لمشكلات البشرة والشعر وحب الشباب والتصبغات، مع برامج عناية منزلية واضحة ومتابعة كل أسبوعين.',
    education: [
      'بكالوريوس الطب والجراحة، جامعة القاهرة',
      'ماجستير الأمراض الجلدية والتجميل، جامعة عين شمس',
      'زمالة الليزر الجلدي، الجمعية الأوروبية للأمراض الجلدية',
    ],
    languages: ['العربية', 'الإنجليزية', 'الفرنسية'],
    workingDays: [0, 1, 3, 4],
    workingHours: 'من ١٠ صباحًا حتى ٦ مساءً',
    startHour: 10,
    endHour: 18,
    stepMinutes: 30,
    reviewSeed: 3,
  },
  {
    id: 'mohamed-abdelaziz',
    name: 'د. محمد عبد العزيز',
    title: 'استشاري جراحة العيون والليزر',
    specialty: 'عيون',
    experience: 18,
    rating: 4.8,
    reviewsCount: 356,
    fee: 400,
    area: 'فيصل',
    clinicId: 'c5',
    clinicName: 'مركز البصر',
    clinicAddress: '٣ شارع الملك فيصل، فيصل، الجيزة',
    gender: 'ذكر',
    visitTypes: ['عيادة'],
    about:
      'خبير في جراحات المياه البيضاء وتصحيح الإبصار بالليزر، ويجري فحصًا شاملًا للشبكية وضغط العين ضمن كشف واحد.',
    education: [
      'بكالوريوس الطب والجراحة، جامعة القاهرة',
      'ماجستير طب وجراحة العيون، جامعة عين شمس',
      'زمالة جراحة الشبكية، مستشفى الجلاء للعيون',
    ],
    languages: ['العربية', 'الإنجليزية'],
    workingDays: [6, 1, 4],
    workingHours: 'من ٩ صباحًا حتى ٤ مساءً',
    startHour: 9,
    endHour: 16,
    stepMinutes: 30,
    reviewSeed: 4,
  },
  {
    id: 'heba-fouad',
    name: 'د. هبة فؤاد',
    title: 'استشارية أمراض النساء والتوليد',
    specialty: 'نساء وتوليد',
    experience: 16,
    rating: 4.9,
    reviewsCount: 521,
    fee: 600,
    area: 'التجمع',
    clinicId: 'c6',
    clinicName: 'مركز وادي النيل للنساء والأطفال',
    clinicAddress: '١٢ شارع التسعين الشمالي، التجمع الخامس، القاهرة',
    gender: 'أنثى',
    visitTypes: ['عيادة', 'فيديو'],
    about:
      'تتابع الحمل الطبيعي والحالات عالية الخطورة، وتقدم استشارات الصحة الإنجابية والفحص الدوري، مع توضيح لكل خيارات العلاج.',
    education: [
      'بكالوريوس الطب والجراحة، جامعة عين شمس',
      'ماجستير أمراض النساء والتوليد، جامعة عين شمس',
      'عضو الجمعية المصرية لأمراض النساء والتوليد',
    ],
    languages: ['العربية', 'الإنجليزية'],
    workingDays: [0, 2, 3, 6],
    workingHours: 'من ١٠ صباحًا حتى ٧ مساءً',
    startHour: 10,
    endHour: 19,
    stepMinutes: 30,
    reviewSeed: 5,
  },
  {
    id: 'mostafa-elgendy',
    name: 'د. مصطفى الجندي',
    title: 'استشاري جراحة العظام والمفاصل',
    specialty: 'عظام',
    experience: 20,
    rating: 4.7,
    reviewsCount: 289,
    fee: 550,
    area: 'أكتوبر',
    clinicId: null,
    clinicName: 'عيادة الصفوة للعظام',
    clinicAddress: '٥ شارع الحصري، مدينة ٦ أكتوبر، الجيزة',
    gender: 'ذكر',
    visitTypes: ['عيادة', 'زيارة منزلية'],
    about:
      'يتخصص في جراحات المفاصل والمناظير وعلاج إصابات الملاعب، ويضع برنامج تأهيل حركي مناسبًا لكل مريض بعد الجراحة.',
    education: [
      'بكالوريوس الطب والجراحة، جامعة القاهرة',
      'ماجستير جراحة العظام والمفاصل، جامعة القاهرة',
      'زمالة جراحة المناظير، مستشفى الجامعة الألمانية',
    ],
    languages: ['العربية', 'الإنجليزية', 'الألمانية'],
    workingDays: [6, 1, 3],
    workingHours: 'من ١٠ صباحًا حتى ٦ مساءً',
    startHour: 10,
    endHour: 18,
    stepMinutes: 30,
    reviewSeed: 6,
  },
  {
    id: 'yasmin-fathy',
    name: 'د. ياسمين فتحي',
    title: 'أخصائية الطب النفسي',
    specialty: 'نفسية',
    experience: 10,
    rating: 4.8,
    reviewsCount: 163,
    fee: 450,
    area: 'الإسكندرية',
    clinicId: null,
    clinicName: 'مركز السلام النفسي',
    clinicAddress: '٢١ شارع سعد زغلول، محطة الرمل، الإسكندرية',
    gender: 'أنثى',
    visitTypes: ['عيادة', 'فيديو'],
    about:
      'تقدم جلسات علاج نفسي فردي وعلاج معرفي سلوكي للقلق والاكتئاب واضطرابات النوم، في مساحة آمنة وسرية تمامًا.',
    education: [
      'بكالوريوس الطب والجراحة، جامعة الإسكندرية',
      'ماجستير الطب النفسي، جامعة الإسكندرية',
      'دبلومة العلاج المعرفي السلوكي، جامعة الإسكندرية',
    ],
    languages: ['العربية', 'الإنجليزية'],
    workingDays: [0, 2, 4],
    workingHours: 'من ١٢ ظهرًا حتى ٨ مساءً',
    startHour: 12,
    endHour: 20,
    stepMinutes: 60,
    reviewSeed: 7,
  },
  {
    id: 'amr-hussein',
    name: 'د. عمرو حسين',
    title: 'استشاري القلب والأوعية الدموية',
    specialty: 'قلب',
    experience: 17,
    rating: 4.8,
    reviewsCount: 402,
    fee: 500,
    area: 'مدينة نصر',
    clinicId: 'c1',
    clinicName: 'عيادات النيل التخصصية',
    clinicAddress: '١٢ شارع عباس العقاد، مدينة نصر، القاهرة',
    gender: 'ذكر',
    visitTypes: ['عيادة', 'فيديو'],
    about:
      'مختص في تشخيص أمراض القلب وارتفاع ضغط الدم واضطرابات ضربات القلب، ويجري تخطيط القلب والإيكو داخل العيادة مع متابعة دورية.',
    education: [
      'بكالوريوس الطب والجراحة، جامعة عين شمس',
      'ماجستير أمراض القلب والأوعية الدموية، جامعة عين شمس',
      'زمالة تخطيط القلب، الجمعية المصرية لأمراض القلب',
    ],
    languages: ['العربية', 'الإنجليزية'],
    workingDays: [6, 0, 2, 4],
    workingHours: 'من ٩ صباحًا حتى ٥ مساءً',
    startHour: 9,
    endHour: 17,
    stepMinutes: 20,
    reviewSeed: 8,
  },
  {
    id: 'nour-adel',
    name: 'د. نور عادل',
    title: 'أخصائية الأنف والأذن والحنجرة',
    specialty: 'أنف وأذن وحنجرة',
    experience: 8,
    rating: 4.7,
    reviewsCount: 145,
    fee: 350,
    area: 'المعادي',
    clinicId: 'c2',
    clinicName: 'مركز المعادي الطبي',
    clinicAddress: '٢٥ شارع ٩، المعادي، القاهرة',
    gender: 'أنثى',
    visitTypes: ['عيادة'],
    about:
      'تعالج التهابات الجيوب الأنفية والمشكلات المتكررة في الأذن والحنجرة عند الأطفال والكبار، وتقدم خططًا دوائية محدودة وآمنة.',
    education: [
      'بكالوريوس الطب والجراحة، جامعة القاهرة',
      'ماجستير الأنف والأذن والحنجرة، جامعة القاهرة',
      'دبلومة مناظير الجيوب الأنفية، مستشفى القصر العيني',
    ],
    languages: ['العربية', 'الإنجليزية'],
    workingDays: [0, 1, 3],
    workingHours: 'من ١٠ صباحًا حتى ٦ مساءً',
    startHour: 10,
    endHour: 18,
    stepMinutes: 30,
    reviewSeed: 9,
  },
  {
    id: 'tarek-mansour',
    name: 'د. طارق منصور',
    title: 'استشاري أمراض الباطنة والكبد',
    specialty: 'باطنة',
    experience: 13,
    rating: 4.6,
    reviewsCount: 189,
    fee: 300,
    area: 'مدينة نصر',
    clinicId: 'c1',
    clinicName: 'عيادات النيل التخصصية',
    clinicAddress: '١٢ شارع عباس العقاد، مدينة نصر، القاهرة',
    gender: 'ذكر',
    visitTypes: ['عيادة', 'فيديو'],
    about:
      'يتابع أمراض الكبد والجهاز الهضمي والقولون العصبي، ويركز على التغذية العلاجية وتعديل نمط الحياة كجزء أساسي من خطة العلاج.',
    education: [
      'بكالوريوس الطب والجراحة، جامعة الأزهر',
      'ماجستير الأمراض الباطنة والكبد، جامعة الأزهر',
      'عضو الجمعية المصرية لأمراض الكبد والجهاز الهضمي',
    ],
    languages: ['العربية', 'الإنجليزية'],
    workingDays: [6, 1, 4],
    workingHours: 'من ١١ صباحًا حتى ٧ مساءً',
    startHour: 11,
    endHour: 19,
    stepMinutes: 30,
    reviewSeed: 10,
  },
  {
    id: 'youssef-ramadan',
    name: 'د. يوسف رمضان',
    title: 'أخصائي تقويم وزراعة الأسنان',
    specialty: 'أسنان',
    experience: 11,
    rating: 4.8,
    reviewsCount: 231,
    fee: 500,
    area: 'مصر الجديدة',
    clinicId: 'c3',
    clinicName: 'عيادة سمايل دنت',
    clinicAddress: '٧ شارع الحجاز، مصر الجديدة، القاهرة',
    gender: 'ذكر',
    visitTypes: ['عيادة'],
    about:
      'متخصص في تقويم الأسنان الشفاف وزراعة الأسنان الرقمية، ويقدم محاكاة ثلاثية الأبعاد للنتيجة قبل بداية العلاج.',
    education: [
      'بكالوريوس طب وجراحة الفم والأسنان، جامعة المستقبل',
      'ماجستير تقويم الأسنان، جامعة عين شمس',
      'دبلومة زراعة الأسنان الرقمية، الجمعية الدولية لزراعة الأسنان',
    ],
    languages: ['العربية', 'الإنجليزية'],
    workingDays: [0, 2, 4],
    workingHours: 'من ١٢ ظهرًا حتى ٩ مساءً',
    startHour: 12,
    endHour: 21,
    stepMinutes: 45,
    reviewSeed: 11,
  },
  {
    id: 'laila-shokry',
    name: 'د. ليلى شكري',
    title: 'استشارية طب وجراحة العيون',
    specialty: 'عيون',
    experience: 15,
    rating: 4.9,
    reviewsCount: 378,
    fee: 450,
    area: 'فيصل',
    clinicId: 'c5',
    clinicName: 'مركز البصر',
    clinicAddress: '٣ شارع الملك فيصل، فيصل، الجيزة',
    gender: 'أنثى',
    visitTypes: ['عيادة', 'فيديو'],
    about:
      'تتابع حالات قصر النظر والشيخوخة وجفاف العين، وتقدم استشارات ما قبل جراحات الليزر مع متابعة دقيقة بعد العملية.',
    education: [
      'بكالوريوس الطب والجراحة، جامعة القاهرة',
      'ماجستير طب وجراحة العيون، جامعة عين شمس',
      'دبلومة تصحيح الإبصار بالليزر، مستشفى الجلاء للعيون',
    ],
    languages: ['العربية', 'الإنجليزية'],
    workingDays: [6, 1, 3],
    workingHours: 'من ١٠ صباحًا حتى ٥ مساءً',
    startHour: 10,
    endHour: 17,
    stepMinutes: 30,
    reviewSeed: 12,
  },
  {
    id: 'omar-khaled',
    name: 'د. عمر خالد',
    title: 'استشاري طب الأطفال وحديثي الولادة',
    specialty: 'أطفال',
    experience: 14,
    rating: 4.8,
    reviewsCount: 265,
    fee: 400,
    area: 'التجمع',
    clinicId: 'c6',
    clinicName: 'مركز وادي النيل للنساء والأطفال',
    clinicAddress: '١٢ شارع التسعين الشمالي، التجمع الخامس، القاهرة',
    gender: 'ذكر',
    visitTypes: ['عيادة', 'فيديو', 'زيارة منزلية'],
    about:
      'مختص في متابعة نمو الأطفال والمناعة والتغذية، ويوفر زيارات منزلية لحديثي الولادة مع متابعة الهاتف خلال الأسبوع الأول.',
    education: [
      'بكالوريوس الطب والجراحة، جامعة القاهرة',
      'ماجستير طب الأطفال، جامعة عين شمس',
      'زمالة طب حديثي الولادة، مستشفى القصر العيني',
    ],
    languages: ['العربية', 'الإنجليزية'],
    workingDays: [6, 1, 3, 5],
    workingHours: 'من ١٠ صباحًا حتى ٦ مساءً',
    startHour: 10,
    endHour: 18,
    stepMinutes: 30,
    reviewSeed: 13,
  },
  {
    id: 'rana-magdy',
    name: 'د. رنا مجدي',
    title: 'أخصائية الأمراض الجلدية والعلاج بالليزر',
    specialty: 'جلدية',
    experience: 7,
    rating: 4.7,
    reviewsCount: 152,
    fee: 400,
    area: 'الدقي',
    clinicId: 'c4',
    clinicName: 'عيادة الجلدية الحديثة',
    clinicAddress: '١٨ شارع التحرير، الدقي، الجيزة',
    gender: 'أنثى',
    visitTypes: ['عيادة', 'فيديو'],
    about:
      'تركز على علاج حب الشباب وآثاره وتساقط الشعر، وتستخدم جلسات الليزر والبلازما وفق أحدث البروتوكولات العلاجية.',
    education: [
      'بكالوريوس الطب والجراحة، جامعة القاهرة',
      'ماجستير الأمراض الجلدية، جامعة عين شمس',
      'دبلومة تجميل البشرة والليزر، الجمعية المصرية للأمراض الجلدية',
    ],
    languages: ['العربية', 'الإنجليزية'],
    workingDays: [0, 2, 4],
    workingHours: 'من ١١ صباحًا حتى ٧ مساءً',
    startHour: 11,
    endHour: 19,
    stepMinutes: 30,
    reviewSeed: 14,
  },
  {
    id: 'khaled-ibrahim',
    name: 'د. خالد إبراهيم',
    title: 'استشاري القلب وتخطيط القلب',
    specialty: 'قلب',
    experience: 21,
    rating: 4.9,
    reviewsCount: 467,
    fee: 650,
    area: 'المعادي',
    clinicId: 'c2',
    clinicName: 'مركز المعادي الطبي',
    clinicAddress: '٢٥ شارع ٩، المعادي، القاهرة',
    gender: 'ذكر',
    visitTypes: ['عيادة', 'فيديو'],
    about:
      'استشاري قلب يتابع حالات ارتفاع ضغط الدم والكوليسترول وقصور القلب، مع برنامج متابعة منظم وخطط علاج دوائية فردية.',
    education: [
      'بكالوريوس الطب والجراحة، جامعة عين شمس',
      'ماجستير أمراض القلب والأوعية الدموية، جامعة عين شمس',
      'زمالة قسطرة القلب، مستشفى النيل التخصصي',
    ],
    languages: ['العربية', 'الإنجليزية'],
    workingDays: [6, 0, 2],
    workingHours: 'من ٩ صباحًا حتى ٤ مساءً',
    startHour: 9,
    endHour: 16,
    stepMinutes: 30,
    reviewSeed: 15,
  },
]

export const DOCTORS: Doctor[] = doctorSeeds.map(makeDoctor)

export function getDoctorById(id: string): Doctor | undefined {
  return DOCTORS.find((doctor) => doctor.id === id)
}

export function getClinicById(id: string): Clinic | undefined {
  return CLINICS.find((clinic) => clinic.id === id)
}

export function getClinicDoctors(clinicId: string): Doctor[] {
  return DOCTORS.filter((doctor) => doctor.clinicId === clinicId)
}

export const TESTIMONIALS = [
  {
    name: 'مريم عبد الحكيم',
    area: 'مدينة نصر',
    text: 'حجزت لوالدتي عند استشاري باطنة في نفس اليوم، ووصلنا العيادة والموعد محفوظ. توفير وقت كبير ومجهود أقل.',
    rating: 5,
  },
  {
    name: 'حسام الدين',
    area: 'المعادي',
    text: 'أعجبني إني شفت المواعيد المتاحة قبل ما أختار، وعرفت سعر الكشف والزيارة منزلية قبل الحجز. تجربة واضحة جدًا.',
    rating: 5,
  },
  {
    name: 'نورهان سمير',
    area: 'التجمع',
    text: 'كنت محتاجة أخصائية جلدية قريبة من البيت، وطبيبي رشح لي دكتورة بتقييم عالي في التجمع. التجربة كانت ممتازة.',
    rating: 4,
  },
  {
    name: 'أيمن الشريف',
    area: 'الإسكندرية',
    text: 'جربت الحجز بجلسة فيديو للمتابعة، ووفّر عليّ مشوار الإسكندرية. الطبيبة شرحت كل حاجة بوضوح وبطريقة مطمئنة.',
    rating: 5,
  },
]

export const FAQS = [
  {
    question: 'كيف أحجز موعدًا مع طبيب؟',
    answer:
      'اختر التخصص أو ابحث باسم الطبيب، ثم افتح صفحة الطبيب واختر اليوم والوقت المناسب، وأدخل بياناتك لتأكيد الحجز. الحجز يتم فورًا ويظهر في صفحة حجوزاتي.',
  },
  {
    question: 'هل الحجز على طبيبي مجاني؟',
    answer:
      'الحجز مجاني بالكامل. تدفع سعر الكشف مباشرة للعيادة عند الزيارة، ولا توجد أي رسوم إضافية على منصة طبيبي.',
  },
  {
    question: 'هل يمكنني إلغاء الحجز أو تغييره؟',
    answer:
      'نعم، من صفحة حجوزاتي يمكنك إلغاء الحجز أو اختيار موعد آخر لنفس الطبيب بدون رسوم. سيتحرر الموعد القديم لمريض آخر بمجرد تأكيد التغيير.',
  },
  {
    question: 'ما هي أنواع الزيارة المتاحة؟',
    answer:
      'تختلف أنواع الزيارة حسب الطبيب، وتشمل زيارة العيادة وجلسة الفيديو والزيارة المنزلية. تظهر الأنواع المتاحة بوضوح في صفحة كل طبيب قبل الحجز.',
  },
  {
    question: 'كيف أتأكد من بيانات الطبيب وتقييماته؟',
    answer:
      'كل طبيب في طبيبي له ملف يوضح المؤهلات وسنوات الخبرة وعنوان العيادة وأوقات العمل، إضافة إلى تقييمات المرضى السابقين وتجاربهم.',
  },
  {
    question: 'هل بياناتي وحجوزاتي محفوظة بأمان؟',
    answer:
      'هذه نسخة تجريبية من طبيبي، وتُحفظ الحجوزات والمفضلة على جهازك فقط باستخدام التخزين المحلي، ولا تُرسل إلى أي خادم خارجي.',
  },
]
