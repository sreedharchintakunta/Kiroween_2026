# SlamBook.ai 📓✨

> A resurrected year-2000 digital Slam Book powered by agentic AI.  
> Built with Next.js 14 · Tailwind CSS · Kiro Agent Engine

---

## Stack
| Layer       | Tech |
|-------------|------|
| Frontend    | Next.js 14 (App Router) + TypeScript |
| Styling     | Tailwind CSS — custom notebook theme |
| AI Agent    | Kiro Agent Engine via MCP (`kiro_agent_run`) |
| Fallback    | Built-in template (works without server) |

---

## Get started

```bash
cd slambook
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## How it works

1. User clicks **"Start the AI Interview"** → `AgentModal` opens
2. Kiro Agent asks 6 slam book questions (name, crush, song, hobby, BFF, dream job)
3. On completion, answers POST to `/api/diary-agent`
4. The route calls **Kiro Agent Engine** (`http://localhost:3001/mcp/kiro_agent_run`) with a themed prompt
5. Agent extracts themes and returns a **Best Friends Profile™** in 90s/2000s slang
6. If the agent is unreachable, a local fallback template fires instead

---

## File structure

```
slambook/
├── app/
│   ├── layout.tsx              # Root layout + global CSS
│   ├── page.tsx                # Home page
│   ├── globals.css             # Tailwind + custom notebook styles
│   └── api/
│       └── diary-agent/
│           └── route.ts        # Agent API route
├── components/
│   ├── NotebookPage.tsx        # Main notebook UI
│   ├── SpiralColumn.tsx        # Animated spiral rings
│   └── AgentModal.tsx          # Step-by-step interview modal
├── .kiro/
│   └── hooks/
│       └── on-submit.md        # Hook: agent instructions for submissions
├── tailwind.config.ts
└── package.json
```

---

## Steering alignment

This project follows `steering.md`:
- **Notebook UI** — gel-pen colors (blue ruled lines, red margin), page rings (spiral column), yellow-50 paper
- **AI Agent modal** — step-by-step interview, one question at a time
- **Analysis engine** — theme extraction (crush, music, hobbies, dreams, friendship) → Best Friends Profile™
