export type EventItem = {
  date: string;
  time: string;
  title: string;
  description: string;
  location: string;
  registrationStatus: string;
};

export const upcomingEvents: EventItem[] = [
  {
    date: '18. května 2026',
    time: '16:00',
    title: 'Jarní tvořivá dílna',
    description: 'Odpolední tvoření pro děti i rodiče s jarní tématikou.',
    location: 'Klubovna Hřebíček, Hřebeč',
    registrationStatus: 'Volná místa',
  },
  {
    date: '1. června 2026',
    time: '15:00',
    title: 'Den dětí v Hřebči',
    description: 'Sousedské odpoledne plné her, hudby a společné radosti.',
    location: 'Náves Hřebeč',
    registrationStatus: 'Registrace otevřena',
  },
  {
    date: '15. června 2026',
    time: '17:30',
    title: 'Hudební setkání s kytarou',
    description: 'Komorní hudební podvečer pro děti, rodiče i sousedy.',
    location: 'Klubovna Hřebíček, Hřebeč',
    registrationStatus: 'Poslední místa',
  },
];

type PastEvent = {
  title: string;
  memory: string;
  date: string;
};

export const pastEvents: PastEvent[] = [
  {
    title: 'Vánoční tvoření',
    memory: 'Společně jsme vyráběli ozdoby a sdíleli adventní atmosféru.',
    date: 'prosinec 2025',
  },
  {
    title: 'Podzimní dílna',
    memory: 'Děti tvořily z listí a přírodních materiálů nasbíraných v okolí.',
    date: 'říjen 2025',
  },
  {
    title: 'Hudební odpoledne',
    memory: 'Zazněly oblíbené písničky a vznikla krásná sousedská nálada.',
    date: 'září 2025',
  },
  {
    title: 'Rodinné setkání',
    memory: 'Setkání rodin u čaje, her a společného povídání.',
    date: 'červen 2025',
  },
];
