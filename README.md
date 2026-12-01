# Rise to the Crown — Voice Quest

A submission-ready **voice-first prototype for India** based on the Crown Builders / Rise to the Crown concept.

## Core flow

1. User speaks their dream career.
2. User tells their current skill level.
3. The AI-style companion runs a short voice skill assessment.
4. The prototype scores answers and awards Crown XP.
5. A practical career quest is unlocked.
6. User completes the quest by voice and sees their Crown rank.

This is intentionally a focused prototype rather than a full product.

## Run in VS Code

### 1. Install Node.js
Use Node.js 18+ (20+ recommended).

### 2. Open this folder in VS Code

Open the folder:

`rise-to-the-crown-voice`

### 3. Open the VS Code terminal

Run:

```bash
npm install
npm run dev
```

Open the localhost URL shown by Vite.

### 4. Voice input

Use **Google Chrome or Microsoft Edge** on desktop for the best Speech Recognition support.

When Chrome asks for microphone permission, click **Allow**.

The prototype uses the browser's Web Speech API, so there is **no API key required**.

## Build for deployment

```bash
npm run build
```

The production files will be generated in `dist/`.

## Suggested Round 2 demo

Say:

> "I want to become a Java developer."

Then select/say:

> "Beginner."

Answer the assessment questions by voice and continue to the unlocked Crown Quest.

## Important

This is a frontend prototype. The assessment scoring is intentionally lightweight and local so the demo works without a backend or paid API.

For a production version, replace the local scoring with a backend/LLM assessment service and add persistent user accounts, multilingual speech, and real opportunity matching.
