"use client";

import { useState } from "react";

const QUESTIONS = [
  { id: "name",    label: "What's your name? ✏️",                    placeholder: "e.g. Brittany" },
  { id: "crush",   label: "Who's your crush? 💘 (we won't tell)",     placeholder: "e.g. Tyler from math class" },
  { id: "song",    label: "Current fave song? 🎵",                   placeholder: "e.g. Bye Bye Bye — *NSYNC" },
  { id: "hobby",   label: "Biggest hobby/obsession? 🌟",             placeholder: "e.g. making friendship bracelets" },
  { id: "bff",     label: "BFF's name? 👯",                          placeholder: "e.g. Ashley" },
  { id: "dream",   label: "Dream job when you grow up? 🚀",          placeholder: "e.g. Pop star / Astronaut" },
];

type Answers = Record<string, string>;

interface Props {
  onComplete: (answers: Answers) => void;
  onClose: () => void;
}

export default function AgentModal({ onComplete, onClose }: Props) {
  const [step, setStep]       = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [value, setValue]     = useState("");

  const q = QUESTIONS[step];
  const isLast = step === QUESTIONS.length - 1;

  function handleNext() {
    if (!value.trim()) return;
    const updated = { ...answers, [q.id]: value.trim() };
    setAnswers(updated);
    setValue("");
    if (isLast) {
      onComplete(updated);
    } else {
      setStep(step + 1);
    }
  }

  return (
    /* Backdrop */
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md bg-yellow-50 rounded-2xl shadow-2xl border-4 border-pink-300 p-6"
           style={{ fontFamily: "'Comic Sans MS', 'Chalkboard SE', cursive" }}>

        {/* Close button */}
        <button onClick={onClose}
                className="absolute top-3 right-4 text-gray-400 hover:text-pink-500 text-xl font-bold">
          ✕
        </button>

        {/* Header */}
        <div className="mb-4 text-center">
          <span className="text-2xl">🤖📟</span>
          <h2 className="text-pink-500 font-bold text-lg mt-1">Kiro Agent is interviewing you!</h2>
          <p className="text-xs text-blue-400 italic">question {step + 1} of {QUESTIONS.length}</p>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-blue-100 rounded-full h-2 mb-5">
          <div
            className="bg-pink-400 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
          />
        </div>

        {/* Question */}
        <label className="block text-indigo-700 font-semibold mb-2 text-sm">
          {q.label}
        </label>
        <input
          autoFocus
          type="text"
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleNext()}
          placeholder={q.placeholder}
          className="w-full border-b-2 border-blue-300 bg-transparent outline-none text-blue-900 placeholder-blue-200 pb-1 text-sm mb-6"
        />

        {/* Nav */}
        <div className="flex justify-between items-center">
          <button
            disabled={step === 0}
            onClick={() => { setStep(step - 1); setValue(answers[QUESTIONS[step-1].id] ?? ""); }}
            className="text-xs text-gray-400 hover:text-pink-400 disabled:opacity-30"
          >
            ← back
          </button>
          <button
            onClick={handleNext}
            disabled={!value.trim()}
            className="bg-pink-400 hover:bg-pink-500 disabled:opacity-40 text-white font-bold px-5 py-1.5 rounded-full text-sm shadow transition-all"
          >
            {isLast ? "✨ Generate my profile!" : "Next →"}
          </button>
        </div>

      </div>
    </div>
  );
}
