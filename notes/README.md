# Next.js Study Notes

Beginner-friendly English study notes with visual diagrams, code examples, and interview prep generated from course video transcripts.

## Lessons Index

| # | Lesson | Router / Scope | Summary |
| :--- | :--- | :--- | :--- |
| 01 | [Introduction to Next.js: React vs. Next.js, SPA vs. Framework & Course Roadmap](./01-intro-react-vs-nextjs.md) | Overview (App & Pages) | What React & Next.js are, why Next.js adds routing/SEO/SSR/backend, SPA vs. framework, real-world use cases, and the course roadmap. |
| 02 | [How UI Renders in the Browser, JSX & Virtual DOM](./02-browser-rendering-and-jsx.md) | React Foundations | Browser DOM tree rendering, Vite React setup, JSX syntax & rules (`className`, `{}`), Real vs. Virtual DOM, and interview Q&A. |
| 03 | [Plain JavaScript vs. React: Imperative vs. Declarative UI Updates](./03-plain-js-vs-react-ui-updates.md) | React Foundations | Counter app comparison (`demo.html` vs. `useState` in React), imperative vs. declarative UI, state-driven updates, and interview Q&A. |
| 04 | [React Components: Building, Reusing & Component Rules](./04-react-components.md) | React Foundations | Creating, exporting, importing, and reusing custom components (`Header.jsx`), the 3 component rules, Normal Function vs. Component, and interview Q&A. |
| 05 | [React Props & State: Passing Data and Making UI Interactive](./05-props-and-state.md) | React Foundations | Passing read-only Props from Parent to Child (`Child.jsx`), destructuring, managing changeable State with `useState`, Component vs. Props vs. State, and interview Q&A. |
| 06 | [From React to Next.js: Problems React Has & How Next.js Solves Them](./06-from-react-to-nextjs.md) | React-to-Next.js Bridge | Why projects move from React SPA to Next.js, how SSR/SSG fix SEO, file-based routing, built-in performance optimizations, and interview Q&A. |
| 07 | [Next.js App Router: File-Based Routing (`page`) & Shared Layouts (`layout`)](./07-app-router-pages-and-layouts.md) | App Router (`app/`) | App Router vs. Pages Router intro, automatic file-based routes (`page.tsx`/`page.jsx`), shared `RootLayout` (`layout.tsx`) with `{children}` & `ReactNode`, and interview Q&A. |
| 08 | [Deep Dive: Pages, Nested Layouts & Shared UI in App Router](./08-nested-layouts-and-shared-ui.md) | App Router (`app/`) | Shared nav UI in `RootLayout`, building Nested Layouts (`dashboard/layout.tsx` sidebar), Nested Routes (`/dashboard/analytics`), Root vs. Nested comparison, and interview Q&A. |
| 09 | [Client-Side Navigation in App Router: `<Link>`, `useRouter` & `"use client"`](./09-client-navigation-link-and-userouter.md) | App Router (`app/`) | Replacing `<a>` full reloads with `<Link>` (`next/link`), programmatic `useRouter().push()` (`next/navigation`), why `"use client"` is needed, and interview Q&A. |
| 10 | [Dynamic Routes & URL `params` in Next.js App Router](./10-dynamic-routes-and-params.md) | App Router (`app/`) | Dynamic `[slug]` folder routing, blog listing -> detail page walkthrough, unwrapping async `params` (`await params`), Static vs. Dynamic routes, and interview Q&A. |
