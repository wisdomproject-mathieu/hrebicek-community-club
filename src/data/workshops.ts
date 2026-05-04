export type Workshop = {
  title: string;
  description: string;
  ageGroup: string;
  duration: string;
};

export const workshops: Workshop[] = [
  {
    title: 'Tvořivá dílna pro děti',
    description: 'Společné tvoření z papíru, přírodních materiálů a barev.',
    ageGroup: '5-10 let',
    duration: '90 minut',
  },
  {
    title: 'Hudební dopoledne',
    description: 'Rytmus, písničky a jednoduché hudební nástroje pro malé i velké.',
    ageGroup: '3-8 let',
    duration: '60 minut',
  },
  {
    title: 'Rodinné vyrábění',
    description: 'Dílna pro děti a rodiče, kde tvoříme společně.',
    ageGroup: 'Rodiny s dětmi',
    duration: '120 minut',
  },
  {
    title: 'Sezónní dekorace',
    description: 'Vyrábění dekorací podle ročního období a místních tradic.',
    ageGroup: '6+ let',
    duration: '90 minut',
  },
];
