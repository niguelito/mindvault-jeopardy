import { Category } from "@/types/game";

export const JEOPARDY_DATA: Category[] = [
  {
    id: "cat1",
    title: "PLANET EARTH",
    questions: [
      { id: "q1_1", value: 200, question: "It's the only planet in our solar system not named after a god.", answer: "Earth", isAnswered: false },
      { id: "q1_2", value: 400, question: "This deepest ocean trench is located in the Western Pacific.", answer: "Mariana Trench", isAnswered: false },
      { id: "q1_3", value: 600, question: "This continent is the world's largest desert.", answer: "Antarctica", isAnswered: false },
      { id: "q1_4", value: 800, question: "The process by which plants turn light into food.", answer: "Photosynthesis", isAnswered: false },
      { id: "q1_5", value: 1000, question: "This layer of the atmosphere contains the ozone layer.", answer: "Stratosphere", isAnswered: false },
    ],
  },
  {
    id: "cat2",
    title: "TECH GIANTS",
    questions: [
      { id: "q2_1", value: 200, question: "This search engine giant's name is a play on a mathematical term for 1 followed by 100 zeros.", answer: "Google", isAnswered: false },
      { id: "q2_2", value: 400, question: "He co-founded Apple with Steve Jobs in 1976.", answer: "Steve Wozniak", isAnswered: false },
      { id: "q2_3", value: 600, question: "This company's logo is a blue bird, and it was recently rebranded to 'X'.", answer: "Twitter", isAnswered: false },
      { id: "q2_4", value: 800, question: "This OS was originally developed by Andy Rubin and later acquired by Google.", answer: "Android", isAnswered: false },
      { id: "q2_5", value: 1000, question: "The name of Microsoft's web-based cloud computing platform.", answer: "Azure", isAnswered: false },
    ],
  },
  {
    id: "cat3",
    title: "WORLD CITIES",
    questions: [
      { id: "q3_1", value: 200, question: "This city is known as the 'Big Apple'.", answer: "New York City", isAnswered: false },
      { id: "q3_2", value: 400, question: "The Eiffel Tower is the most famous landmark of this European capital.", answer: "Paris", isAnswered: false },
      { id: "q3_3", value: 600, question: "This Japanese capital was formerly known as Edo.", answer: "Tokyo", isAnswered: false },
      { id: "q3_4", value: 800, question: "It is the only city in the world that sits on two continents.", answer: "Istanbul", isAnswered: false },
      { id: "q3_5", value: 1000, question: "This city is the capital of Australia, designed by Walter Burley Griffin.", answer: "Canberra", isAnswered: false },
    ],
  },
  {
    id: "cat4",
    title: "SCIENCE LAB",
    questions: [
      { id: "q4_1", value: 200, question: "The chemical symbol for Gold.", answer: "Au", isAnswered: false },
      { id: "q4_2", value: 400, question: "This gas makes up about 78% of Earth's atmosphere.", answer: "Nitrogen", isAnswered: false },
      { id: "q4_3", value: 600, question: "The number of bones in an adult human body.", answer: "206", isAnswered: false },
      { id: "q4_4", value: 800, question: "This physicist developed the General Theory of Relativity.", answer: "Albert Einstein", isAnswered: false },
      { id: "q4_5", value: 1000, question: "It's the smallest unit of matter that retains all chemical properties of an element.", answer: "Atom", isAnswered: false },
    ],
  },
  {
    id: "cat5",
    title: "HISTORY BUFF",
    questions: [
      { id: "q5_1", value: 200, question: "He was the first president of the United States.", answer: "George Washington", isAnswered: false },
      { id: "q5_2", value: 400, question: "This wall fell in 1989, symbolizing the end of the Cold War.", answer: "Berlin Wall", isAnswered: false },
      { id: "q5_3", value: 600, question: "The Titanic sank in this year.", answer: "1912", isAnswered: false },
      { id: "q5_4", value: 800, question: "This ancient civilization built the pyramids at Giza.", answer: "Egyptians", isAnswered: false },
      { id: "q5_5", value: 1000, question: "The Magna Carta was signed in this year by King John.", answer: "1215", isAnswered: false },
    ],
  },
];