# 07. Next.js App Router: File-Based Routing (`page`) & Shared Layouts (`layout`)

> **Router / Module:** App Router (`app/`) | **Level:** Beginner
> **One-Line Summary:** Learn how Next.js's modern App Router automatically turns folders containing `page.tsx`/`page.jsx` into URL routes, and how `layout.tsx` wraps every page with a shared Header and Footer using `{children}` and `ReactNode`.

---

## 1. The Big Picture (Why This Exists)

In plain React, you have to configure routes manually with a library and copy-paste or wrap `<Header />` and `<Footer />` across your views.

In **Next.js App Router (`app/`)**, routing is **100% file- and folder-based**:
- Create a folder (like `about/`) and drop a `page.tsx` (or `page.jsx`) inside it -> **`/about` is live automatically**.
- Put shared UI (like your Navbar and Footer) once inside `app/layout.tsx` -> **every page automatically inherits it** inside `{children}` without repeating layout code.

### Key Terms at a Glance
| Term | Plain-English Meaning |
| :--- | :--- |
| **App Router (`app/`)** | Next.js's modern, recommended routing system based on folders and special filenames inside the `app/` directory. |
| **Pages Router (`pages/`)** | Next.js's older routing system (still supported, covered separately later). |
| **`page.tsx` / `page.jsx`** | The special file that makes a folder a **publicly reachable route** and renders the unique UI for that URL. |
| **`layout.tsx` / `layout.jsx`** | A shared wrapper UI (like `<html>`, `<body>`, Navbar, Footer) that stays constant while child pages swap inside `{children}`. |
| **`.jsx` vs. `.tsx`** | `.jsx` is JavaScript + JSX; `.tsx` is **TypeScript + JSX** (Next.js's default for type safety). |
| **`ReactNode`** | A TypeScript type from `"react"` covering **every valid React child** (JSX, strings, numbers, fragments, components). |

---

## 2. Visual Mental Models

### 2.1 File-to-URL Mapping in the App Router

```mermaid
flowchart LR
    F1["app/page.tsx"] --> U1["/ (Home Page)"]
    F2["app/about/page.tsx"] --> U2["/about (About Page)"]
    F3["app/contact/page.tsx"] --> U3["/contact (Contact Page)"]
```

*Golden Rule:* A folder inside `app/` only becomes a URL route once it has a `page.tsx` (or `page.jsx`) file inside it.

### 2.2 How `RootLayout` Wraps Every Route via `{children}`

```mermaid
flowchart TD
    L["RootLayout (app/layout.tsx)"] --> H["Header: My Navbar (Stays constant)"]
    L --> C{"Dynamic {children} Slot"}
    L --> F["Footer: My Footer (Stays constant)"]

    C -->|"/ route"| P1["HomePage (app/page.tsx)"]
    C -->|"/about route"| P2["AboutPage (app/about/page.tsx)"]
    C -->|"/contact route"| P3["ContactPage (app/contact/page.tsx)"]
```

*How to read this diagram:*
- When you visit `/`, `/about`, or `/contact`, **Header** and **Footer** from `app/layout.tsx` stay in place.
- Only the middle `{children}` area swaps to match the active `page.tsx` / `page.jsx` for that URL.

---

## 3. Core Concepts & Code Walkthrough

### 3.1 Folder Structure for Home, About & Contact Routes

```text
app/
├── favicon.ico       # Browser tab icon
├── globals.css       # Global styles
├── layout.tsx        # Shared RootLayout (Header + {children} + Footer)
├── page.tsx          # Home route ("/")
├── about/
│   └── page.jsx      # About route ("/about")
└── contact/
    └── page.jsx      # Contact route ("/contact")
```

*(Notice you can mix `.tsx` and `.jsx` files while learning, though TypeScript `.tsx` is recommended for Next.js projects.)*

### 3.2 Creating Route Pages (`page.tsx` / `page.jsx`)

```tsx
// app/page.tsx -> Served at "/"
export default function Home() {
  return (
    <div>
      <h1>Home Page</h1>
    </div>
  );
}
```

```jsx
// app/about/page.jsx -> Served at "/about"
export default function About() {
  return (
    <div>
      <h1>About Page</h1>
      <p>This is the About page of our Next.js application.</p>
    </div>
  );
}
```

```jsx
// app/contact/page.jsx -> Served at "/contact"
export default function Contact() {
  return (
    <div>
      <h1>Contact Page</h1>
      <p>This is the Contact page of our Next.js application.</p>
    </div>
  );
}
```

### 3.3 Creating the Shared Root Layout (`app/layout.tsx`) with `ReactNode`
Because `layout.tsx` is a **TypeScript** file, we type `{ children }` with `ReactNode` imported from `"react"`. `ReactNode` covers all valid React renderables (JSX elements, strings, numbers, fragments, and components).

```tsx
// app/layout.tsx — Shared wrapper around every page
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>Mohit Next.js Course</title>
      </head>
      <body>
        <header>My Navbar</header>

        {/* Active route's page.tsx / page.jsx renders right here */}
        {children}

        <footer>My Footer</footer>
      </body>
    </html>
  );
}
```

> [!NOTE]
> In modern Next.js App Router, you can also set the page `<title>` and `<meta>` tags using an exported `metadata` object (`export const metadata = { title: "..." }`) instead of writing `<head>` manually. We'll explore Metadata & SEO in a dedicated lesson!

---

## 4. Quick Comparison (Cheat Sheet)

### 4.1 `page` vs. `layout` in the App Router

| File | Purpose | Changes on Navigation? |
| :--- | :--- | :--- |
| **`page.tsx` / `page.jsx`** | Defines the unique UI for a specific URL route (`/`, `/about`, `/contact`) | **Yes** — swaps for each URL |
| **`layout.tsx` / `layout.jsx`** | Shared UI wrapper (Navbar, Footer, `<html>`, `<body>`) around child routes | **No** — stays constant across child routes |

### 4.2 `.jsx` vs. `.tsx`

| Extension | Language | When You See It |
| :--- | :--- | :--- |
| **`.jsx`** | JavaScript + JSX | Plain JS React/Next.js files (no type annotations required) |
| **`.tsx`** | TypeScript + JSX | Default in modern Next.js; uses types like `ReactNode` for safer code |

---

## 5. Common Mistakes & Pro Tips

- **Mistake:** Creating `app/about/about.tsx` and wondering why `/about` gives a 404 -> **Fix:** The route file **must** be named `page.tsx` or `page.jsx` (e.g., `app/about/page.tsx`).
- **Mistake:** Forgetting `{children}` inside `app/layout.tsx` -> **Fix:** Always render `{children}` inside `<body>`, otherwise none of your pages will appear!
- **Mistake:** Putting Header/Footer inside every single `page.tsx` -> **Fix:** Put shared UI once inside `app/layout.tsx` so it stays dry and consistent across routes.

---

## 6. Quick Self-Check & Interview Prep (2-Minute Revision)

1. **Q:** *What is the App Router in Next.js?*
   **A:** The App Router (`app/` directory) is Next.js's modern, recommended file-based routing system where folders and special files (`page`, `layout`) automatically define routes and shared UI.
2. **Q:** *Which file must exist in a folder to make it a route in the App Router?*
   **A:** `page.tsx` (or `page.jsx` / `page.js`). Without a `page` file, a folder inside `app/` is not exposed as a URL route.
3. **Q:** *What is the difference between `page.tsx` and `layout.tsx`?*
   **A:** `page.tsx` renders the unique content of a specific route, whereas `layout.tsx` defines shared wrapper UI (like a Navbar and Footer) that wraps `{children}` across routes.
4. **Q:** *What is the difference between the Pages Router and the App Router?*
   **A:** The Pages Router (`pages/`) is Next.js's older routing system, while the App Router (`app/`) is the newer, recommended standard with convention-based files (`page`, `layout`) and built-in shared/nested layouts. *(Covered in greater depth in upcoming lessons.)*

### Mini Practice Task
- Inside [nextjs-tutorial/nextjs-course/app/](../nextjs-tutorial/nextjs-course/app), try adding `about/page.tsx` and `contact/page.tsx`, add a shared `<header>` and `<footer>` in `app/layout.tsx`, and navigate between `/`, `/about`, and `/contact` in your browser!
