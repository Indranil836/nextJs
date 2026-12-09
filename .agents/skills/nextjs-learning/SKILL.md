---
name: nextjs-learning
description: >-
  Transforms Next.js video transcripts (in any language or raw caption format)
  into clear, beginner-friendly English study notes with Mermaid diagrams,
  code examples, and quick-reference tables. Use when the user provides a
  Next.js video transcript, asks to generate or organize Next.js study notes,
  or wants a visual, easy-to-understand breakdown of a Next.js tutorial.
---

# Next.js Learning Notes Skill

Turn raw Next.js video transcripts into structured, beginner-friendly English
study notes complete with visual diagrams, clean code examples, and quick
summaries so Next.js is easy to learn and revise.

## Workflow

### 1. Ingest & Translate the Transcript
1. Read the transcript provided by the user (pasted text or a file path in the workspace).
2. If the transcript is in another language (e.g., Hindi, Hinglish, Bengali, Spanish) or has messy auto-generated captions:
   - Translate and rewrite all explanations into **clear, simple, natural English**.
   - Fix obvious speech-to-text typos on Next.js terms (e.g., "app router", "`use client`", "`getServerSideProps`", "`layout.tsx`", "hydration", "RSC").
   - Strip filler chatter while keeping every technical point, mental model, and example from the video.
3. Identify which router/era the video teaches (**App Router** `app/` vs **Pages Router** `pages/`) and state it clearly at the top of the note. If the video teaches something outdated in modern Next.js, add a short `[!NOTE]` callout mentioning the modern equivalent without confusing the main flow.

### 2. Design for Easy Learning
Follow this teaching style so a learner can grasp concepts quickly:
- **Start with the "Why"**: Before syntax or APIs, explain the problem being solved in 2–3 plain sentences and a relatable real-world analogy when helpful.
- **Define jargon immediately**: Never drop terms like *SSR*, *Hydration*, *RSC*, or *Streaming* without a 1-line plain-English definition.
- **Use small, commented code snippets**: Show minimal, runnable examples with `//` comments highlighting the key lines rather than dumping huge files.
- **Compare & Contrast**: Whenever two concepts are easily confused (e.g., Server vs. Client Components, `layout.tsx` vs. `template.tsx`, `Link` vs. `<a>`), include a concise Markdown comparison table.
- **Highlight Gotchas**: Add a "Common Mistakes & Tips" section for bugs or misconceptions covered in the transcript.
- **End with Active Recall**: Include 2–3 quick self-check questions (with collapsible or brief answers) or a tiny 5-minute hands-on exercise.

### 3. Add Visual Diagrams
Every note **must** include at least one Mermaid diagram (usually 1–3 depending on topic length) plus a folder-tree block whenever file-system routing is involved.
- Read [diagram-patterns.md](./references/diagram-patterns.md) for ready-to-use Next.js Mermaid patterns and syntax rules.
- Mermaid safety rules:
  - Supported types only: `flowchart TD`, `flowchart LR`, `sequenceDiagram`, `stateDiagram-v2`, `classDiagram`, `erDiagram`.
  - Always quote node labels containing parentheses, brackets, slashes, or punctuation, e.g. `A["app/blog/[slug]/page.tsx"]`.
  - Never put HTML tags (like `<br/>`) inside Mermaid labels.

### 4. Format & Save the Notes
1. Follow the structure in [note-template.md](./resources/note-template.md).
2. Save each lesson note inside `notes/` at the workspace root using zero-padded numbering:
   - Example: `notes/01-routing-basics.md`, `notes/02-server-vs-client-components.md`.
   - Check existing files in `notes/` first to pick the next sequence number.
3. Create or update `notes/README.md` with an ordered index linking to every note, its topic summary, and router type (`App Router` / `Pages Router`).

## Validation Checklist
Before finishing a note, verify:
- [ ] All explanations are in simple, fluent English (no leftover non-English filler).
- [ ] Every Mermaid diagram uses a supported diagram type, quoted special-character labels, and zero HTML tags.
- [ ] Code blocks specify language tags (`tsx`, `ts`, `bash`, `text`).
- [ ] `notes/README.md` is updated with a link to the new note.
