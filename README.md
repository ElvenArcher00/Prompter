# Hybrid Prompt Builder

Hybrid Prompt Builder is a Next.js web app version of the **Hybrid NODE_GRAPH + AST Image Prompt Architect** Custom GPT workflow. It converts a user image idea, and optionally an uploaded reference image, into a structured image-generation prompt package.

## What it creates

The app asks OpenAI to produce:

- `INTENT_CLASSIFICATION`
- One fenced code block containing:
  - `NODE_GRAPH`
  - `AST`
  - `IMAGE_GENERATION_BRIEF`
  - `NEGATIVE PROMPT`
- `MODEL_VERSION_OPTIMIZATION`
- `QUALITY_CHECK`

## Setup

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env.example .env.local
```

Then edit `.env.local`:

```bash
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4.1-mini
```

`OPENAI_MODEL` is optional. If it is omitted, the server route defaults to `gpt-4.1-mini`.

## Run the app

```bash
npm run dev
```

Open the local URL shown by Next.js, usually <http://localhost:3000>.

## How to use

1. Enter an image idea in the textarea.
2. Optionally upload a reference image (5 MB or smaller).
3. Click **Build Prompt Package**.
4. Review the generated structured prompt package.
5. Use the copy buttons to copy the full output, the fenced NODE_GRAPH/AST block, the image-generation brief, or the negative prompt.

## Architecture

- `app/page.tsx` renders the main App Router page.
- `components/PromptBuilderForm.tsx` handles user input, upload conversion, loading state, and safe error display.
- `components/PromptOutput.tsx` displays the generated package in readable, copyable sections, including the outside-the-code-block optimization and quality-check sections.
- `components/CopyButton.tsx` provides clipboard helpers.
- `app/api/build-prompt/route.ts` validates input and calls the OpenAI Responses API server-side.
- `lib/hybrid-system-prompt.ts` stores the full Hybrid NODE_GRAPH + AST behavior rules.
- `lib/types.ts` stores shared request and response types.

The OpenAI API key is read only in the server-side API route and is never exposed to the browser.
