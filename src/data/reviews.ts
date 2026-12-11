export type Review = {
  id: string;
  quote: string;
  author: string;
  event: string;
};

/** Replace these with real client reviews. */
export const reviews: Review[] = [
  {
    id: "wedding",
    quote: "Тук ще сложим отзив от младоженци.",
    author: "Клиент",
    event: "Сватба",
  },
  {
    id: "christening",
    quote: "Тук ще сложим отзив от кръщене.",
    author: "Клиент",
    event: "Кръщене",
  },
  {
    id: "birthday",
    quote: "Тук ще сложим отзив от рожден ден.",
    author: "Клиент",
    event: "Рожден ден",
  },
  {
    id: "ball",
    quote: "Тук ще сложим отзив от бал.",
    author: "Клиент",
    event: "Бал",
  },
  {
    id: "portrait",
    quote: "Тук ще сложим отзив от персонална сесия.",
    author: "Клиент",
    event: "Персонална",
  },
];
