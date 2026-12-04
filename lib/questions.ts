export interface Question {
  id: string;
  number: number;
  text: string;
  emoji: string;
  color: string; // page accent color
}

export const QUESTIONS: Question[] = [
  { id: "crush",   number: 1, text: "Who's your crush?",                   emoji: "💘", color: "#fce7f3" },
  { id: "song",    number: 2, text: "Current fave song?",                  emoji: "🎵", color: "#ede9fe" },
  { id: "hobby",   number: 3, text: "Biggest hobby / obsession?",          emoji: "🌟", color: "#fefce8" },
  { id: "bff",     number: 4, text: "BFF's name?",                         emoji: "👯", color: "#dcfce7" },
  { id: "dream",   number: 5, text: "Dream job when you grow up?",         emoji: "🚀", color: "#dbeafe" },
  { id: "memory",  number: 6, text: "Best memory of this year so far?",    emoji: "📸", color: "#ffedd5" },
];

export const QUESTION_IDS = QUESTIONS.map(q => q.id);
