# 09. Client-Side Navigation in App Router: `<Link>`, `useRouter` & `"use client"`

> **Router / Module:** App Router (`app/`) | **Level:** Beginner - Intermediate
> **One-Line Summary:** Replace full-page reloads caused by `<a>` tags with fast, smooth client-side navigation using `<Link>` for menus/links and `useRouter` (`router.push`) inside `"use client"` components for conditional redirects.

---

## 1. The Big Picture (Why This Exists)

In Lesson 08, we built navigation links using plain HTML `<a href="/about">`. Every click worked, **but** the browser performed a full page refresh—wiping out that smooth Single Page Application (SPA) feel.

Next.js gives you **two** client-side navigation tools that change pages **without** reloading the entire page:
1. **`<Link>` (`next/link`):** Best for everyday navigation links in navbars, sidebars, and menus.
2. **`useRouter` (`next/navigation`):** Best when you need to navigate *in JavaScript* after an action or condition (after a button click, form submission, login, or logout).

### Key Terms at a Glance
| Term | Plain-English Meaning |
| :--- | :--- |
| **Client-Side Navigation** | Changing the URL and swapping only the updated page view in the browser without doing a full browser reload. |
| **`<Link>` (`next/link`)** | Next.js's drop-in replacement for `<a>` that enables fast, no-reload SPA-style page transitions. |
| **`useRouter` (`next/navigation`)** | A React Hook in the App Router that gives you a `router` object with methods like `router.push("/path")` for programmatic redirects. |
| **`"use client"`** | A directive placed at the very top of a file to mark it as a **Client Component**, allowing browser APIs, `onClick` handlers, and hooks like `useRouter`. |

---

## 2. Visual Mental Models

### 2.1 Choosing Between `<a>`, `<Link>`, and `useRouter`

```mermaid
flowchart TD
    Q1{"Need to navigate to another page?"}
    Q1 -->|"External website URL"| A["Use standard <a> tag"]
    Q1 -->|"Internal menu, navbar, or link"| L["Use <Link href='/about'> (No reload, works in Server Components)"]
    Q1 -->|"After button logic, form submit, or login"| R["Add 'use client' + useRouter().push('/dashboard')"]
```

### 2.2 Full Reload (`<a>`) vs. Smooth Client Navigation (`<Link>` / `router.push`)

```mermaid
sequenceDiagram
    participant U as User
    participant A as HTML <a> Tag
    participant N as Next.js <Link> or router.push

    Note over U,A: Standard <a> Tag
    U->>A: Click /about
    A-->>U: Full browser reload (screen flashes, state resets)

    Note over U,N: Next.js Client-Side Navigation
    U->>N: Click /about or trigger router.push("/about")
    N-->>U: Swap page content smoothly without full page reload
```

---

## 3. Core Concepts & Code Walkthrough

### 3.1 Declarative Navigation with `<Link>` (`app/layout.tsx`)

Import `Link` from `"next/link"` and replace `<a href="...">` with `<Link href="...">` in your Navbar:

```tsx
// app/layout.tsx
import type { ReactNode } from "react";
import Link from "next/link";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header style={{ padding: "12px", background: "#f5f5f5" }}>
          <div>My App Navbar</div>
          <nav style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/dashboard">Dashboard</Link>
          </nav>
        </header>

        {children}

        <footer style={{ padding: "12px", background: "#222", color: "#fff" }}>
          My Footer
        </footer>
      </body>
    </html>
  );
}
```

**Result:** Clicking Home -> About -> Contact -> Dashboard switches URLs and renders each page **instantly without refreshing the browser**.

### 3.2 Programmatic Navigation with `useRouter` (`app/dashboard/page.tsx`)

When you need to redirect after a button click, login, logout, or form submission, use `useRouter` inside a Client Component:

```tsx
// app/dashboard/page.tsx
"use client"; // Required because useRouter & onClick run in the browser

import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  function handleClick() {
    // Programmatically navigate to Home (or "/about", etc.)
    router.push("/");
  }

  return (
    <div>
      <h1>Dashboard Page</h1>
      <button onClick={handleClick}>Go to Home</button>
    </div>
  );
}
```

> [!IMPORTANT]
> In the **App Router (`app/`)**, always import `useRouter` from `"next/navigation"`—**not** from `"next/router"` (which was only for the older Pages Router).

### 3.3 Why `"use client"` Is Required for `useRouter`
In the Next.js App Router, every component is a **Server Component by default**.
- `useRouter` relies on browser APIs and React hooks/events (`onClick`), which are **not allowed** inside Server Components.
- Adding `"use client";` at line 1 tells Next.js to render and run this component in the browser.

---

## 4. Quick Comparison (Cheat Sheet)

### 4.1 `<a>` Tag vs. `<Link>`

| Feature / Aspect | HTML `<a>` Tag | Next.js `<Link>` |
| :--- | :--- | :--- |
| **Page Reload?** | **Yes** — full browser refresh | **No** — smooth client-side swap |
| **User Experience** | Slower, resets client state | Fast, SPA-like instant transition |
| **Best Used For** | External links (`https://...`) | Internal Next.js routes (`/about`, `/dashboard`) |

### 4.2 `<Link>` vs. `router.push()` (`useRouter`)

| Feature / Aspect | `<Link href="...">` | `router.push(...)` (`useRouter`) |
| :--- | :--- | :--- |
| **Style** | Declarative (JSX element) | Programmatic (inside JS function) |
| **Needs `"use client"`?** | **No** (works in Server Components too) | **Yes** (uses browser hook/events) |
| **Best Used For** | Navbars, sidebars, menus, static links | Redirecting after login, logout, form submit, or conditional logic |

---

## 5. Common Mistakes & Pro Tips

- **Mistake:** Importing `useRouter` from `"next/router"` inside `app/` -> **Fix:** Always import from `"next/navigation"` when using the App Router.
- **Mistake:** Using `useRouter` or `onClick` without `"use client"` at the top -> **Fix:** Put `"use client";` as the very first line of the file.
- **Mistake:** Overusing `router.push()` for ordinary menu links -> **Fix:** Prefer `<Link>` for regular navigation links (simpler, better accessibility, works in Server Components, and supports Next.js prefetching).

---

## 6. Quick Self-Check & Interview Prep (2-Minute Revision)

1. **Q:** *How can you navigate between pages in the Next.js App Router?*
   **A:** Using two methods: **`<Link>`** (from `next/link`) for declarative links and **`useRouter`** (`router.push()` from `next/navigation`) for programmatic navigation.
2. **Q:** *What is the difference between an `<a>` tag and a `<Link>` component?*
   **A:** An `<a>` tag causes a full browser page reload on navigation, whereas Next.js's `<Link>` performs **client-side navigation** without reloading the page.
3. **Q:** *When should you use `useRouter` (`router.push`) instead of `<Link>`?*
   **A:** Use `useRouter` when navigation depends on JavaScript logic or an action—such as redirecting after a form submission, successful login, logout, or conditional button click.
4. **Q:** *Why do we write `"use client"` when using `useRouter`?*
   **A:** Because `useRouter` relies on browser APIs and client-side React hooks, which are not allowed in App Router's default Server Components.

### Mini Practice Task
- Update `app/layout.tsx` in [nextjs-tutorial/nextjs-course/app/](../nextjs-tutorial/nextjs-course/app) to use `<Link>` from `"next/link"` instead of `<a>`, and add a `"Go to Home"` button in `app/dashboard/page.tsx` using `"use client"` and `useRouter` from `"next/navigation"`.
