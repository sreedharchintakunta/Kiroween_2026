# Hook: on-submit — SlamBook Agent Trigger

**Event:** `tool_call` on `POST /api/diary-agent`

## Instruction

When a user completes the slam book interview and the answers are submitted:

1. Extract the following themes from the answers object:
   - **Crush** (`answers.crush`) — romantic interest
   - **Music** (`answers.song`) — current obsession
   - **Hobby** (`answers.hobby`) — main interest / activity
   - **Dream** (`answers.dream`) — future aspiration
   - **Friendship** (`answers.bff`) — social bond

2. For each theme, generate one paragraph of warm, funny **90s/2000s slang** commentary.
   Required slang bank (use naturally, not forced):
   > all that and a bag of chips · da bomb · as if · talk to the hand · totally ·
   > hella · fetch · bff 4ever · omg · brb · tbh · booyah · fly · slammin' · ✌️ 💖 📟

3. End with a one-sentence **VERDICT** that captures the person's overall vibe.

4. Return the result as a single string in `{ "summary": "..." }`.

## Tone
Warm, hype-y, never mean. Write like an overly enthusiastic 2001 teen magazine column.
