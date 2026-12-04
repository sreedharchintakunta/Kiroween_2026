// In-memory store — persists for the lifetime of the Next.js server process.
// In production you'd swap this for a database, but for a demo/portfolio
// this is perfectly fine.

export interface Entry {
  number: number;        // classmate number 1–30
  nickname: string;
  color: string;         // gel-pen color chosen by the user
  answers: Record<string, string>; // questionId → answer text
  createdAt: number;
}

// Singleton: attach to globalThis so Next.js hot-reload doesn't wipe it
declare global {
  // eslint-disable-next-line no-var
  var __slambookEntries: Entry[] | undefined;
}

if (!global.__slambookEntries) {
  global.__slambookEntries = [
    // Seed with a few classmates so the pages aren't empty on first load
    {
      number: 7,
      nickname: "Steph ✨",
      color: "#ec4899",
      answers: {
        crush:  "Josh from bio (he smiled at me TODAY omg)",
        song:   "Bye Bye Bye — *NSYNC 🎧",
        hobby:  "making friendship bracelets & AIM away messages",
        bff:    "Ashley obvs 💖",
        dream:  "Pop star or marine biologist idk both",
        memory: "when we tp'd the principal's car lmaooo",
      },
      createdAt: Date.now() - 86400000,
    },
    {
      number: 12,
      nickname: "Mike D 🏀",
      color: "#3b82f6",
      answers: {
        crush:  "nobody... (it's totally Megan)",
        song:   "In Da Club — 50 Cent 🔥",
        hobby:  "basketball and Tony Hawk Pro Skater",
        bff:    "Chris and Darnell",
        dream:  "NBA player or video game tester",
        memory: "winning the 3-on-3 tournament at lunch",
      },
      createdAt: Date.now() - 43200000,
    },
    {
      number: 3,
      nickname: "Rach 🌈",
      color: "#8b5cf6",
      answers: {
        crush:  "a certain someone in drama club 👀",
        song:   "Complicated — Avril Lavigne",
        hobby:  "writing fanfic & decorating my locker",
        bff:    "Steph & Jess (can't choose!)",
        dream:  "author or actress or both",
        memory: "the sleepover where we stayed up till 4am",
      },
      createdAt: Date.now() - 3600000,
    },
  ];
}

export const store = {
  getAll(): Entry[] {
    return global.__slambookEntries!;
  },

  getByNumber(n: number): Entry | undefined {
    return global.__slambookEntries!.find(e => e.number === n);
  },

  add(entry: Entry): void {
    // Replace if same number already exists
    global.__slambookEntries = [
      ...global.__slambookEntries!.filter(e => e.number !== entry.number),
      entry,
    ];
  },

  takenNumbers(): number[] {
    return global.__slambookEntries!.map(e => e.number);
  },
};
