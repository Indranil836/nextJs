# 08. Deep Dive: Pages, Nested Layouts & Shared UI in App Router

> **Router / Module:** App Router (`app/`) | **Level:** Beginner - Intermediate
> **One-Line Summary:** Learn how to build shared navigation UI in the Root Layout, create **Nested Layouts** (like a persistent Dashboard sidebar) for specific sections of your app, and add **Nested Routes** such as `/dashboard/analytics`.

---

## 1. The Big Picture (Why This Exists)

In Lesson 07, we put a global Header and Footer in `app/layout.tsx` so every page shares them. But real apps also have **section-specific layouts**. For example:
- Your public pages (`/`, `/about`, `/contact`) only need the main Navbar and Footer.
- Your Dashboard pages (`/dashboard`, `/dashboard/analytics`, `/dashboard/settings`) need the main Navbar + Footer **plus** a Dashboard Sidebar that stays visible across all dashboard sub-pages.

Instead of copying and pasting `<Sidebar />` into every dashboard page, Next.js lets you drop a `layout.tsx` right inside `app/dashboard/`. That **Nested Layout** automatically wraps `/dashboard` and every sub-route under it!

### Key Terms at a Glance
| Term | Plain-English Meaning |
| :--- | :--- |
| **Root Layout (`app/layout.tsx`)** | The top-level, mandatory layout that wraps the entire application and defines `<html>` and `<body>`. |
| **Nested Layout (`app/dashboard/layout.tsx`)** | A section-level layout placed inside a subfolder that wraps *only* that folder's `page` and its nested child routes. |
| **Nested Route** | A multi-level URL created by nesting folders inside `app/` (e.g., `app/dashboard/analytics/page.tsx` -> `/dashboard/analytics`). |
| **404 Not Found** | Next.js's built-in fallback page shown automatically if a user visits a URL whose folder lacks a `page.tsx`/`page.jsx`. |

---

## 2. Visual Mental Models

### 2.1 How Root Layout and Nested Layout Wrap Child Pages

```mermaid
flowchart TD
    R["RootLayout (app/layout.tsx): Navbar + Footer"] --> P1["HomePage (/)"]
    R --> P2["AboutPage (/about)"]
    R --> P3["ContactPage (/contact)"]
    R --> DL["DashboardLayout (app/dashboard/layout.tsx): Sidebar"]
    DL --> DP["DashboardPage (/dashboard)"]
    DL --> AP["AnalyticsPage (/dashboard/analytics)"]
```

*How to read this diagram:*
- **Every page** sits inside `RootLayout` (gets Navbar + Footer).
- **Only routes under `/dashboard`** sit inside `DashboardLayout` as well (so they get Navbar + Footer + Dashboard Sidebar!).

### 2.2 Nested Folder-to-URL Mapping

```mermaid
flowchart LR
    F1["app/dashboard/page.tsx"] --> U1["/dashboard"]
    F2["app/dashboard/analytics/page.tsx"] --> U2["/dashboard/analytics"]
```

---

## 3. Core Concepts & Code Walkthrough

### 3.1 Folder Structure for Root + Nested Dashboard Routes

```text
app/
├── layout.tsx                  # Root Layout (Navbar + {children} + Footer)
├── page.tsx                    # "/"
├── about/
│   └── page.tsx                # "/about"
├── contact/
│   └── page.tsx                # "/contact"
└── dashboard/
    ├── layout.tsx              # Nested Layout (Dashboard Sidebar + {children})
    ├── page.tsx                # "/dashboard"
    └── analytics/
        └── page.tsx            # "/dashboard/analytics"
```

> **Naming Tip:** Always suffix page component names with `Page` (e.g., `DashboardPage`, `AnalyticsPage`) so you can tell route files apart from normal UI components at a glance. And make sure every `href` matches the exact folder name (`href="/dashboard"` -> `app/dashboard/`), otherwise Next.js will show a **404** error!

### 3.2 Adding Shared Header Nav & Footer in `app/layout.tsx`

```tsx
// app/layout.tsx (Root Layout — wraps the entire app)
import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>Mohit Next.js Course</title>
      </head>
      <body>
        <header style={{ padding: "12px", background: "#f5f5f5" }}>
          <div>My App Navbar</div>
          <nav style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
            <a href="/dashboard">Dashboard</a>
          </nav>
        </header>

        {/* Active route (or Nested Layout) renders here */}
        {children}

        <footer style={{ padding: "12px", background: "#222", color: "#fff" }}>
          My Footer
        </footer>
      </body>
    </html>
  );
}
```

*(In Lesson 09, we'll upgrade these `<a href="...">` tags to Next.js's `<Link>` component for fast, no-reload client navigation!)*

### 3.3 Creating the Nested Layout (`app/dashboard/layout.tsx`)

Notice that a Nested Layout does **not** render `<html>` or `<body>`—it only renders the section wrapper (like a `<section>` with an `<aside>` sidebar) and `{children}`:

```tsx
// app/dashboard/layout.tsx (Nested Layout — wraps /dashboard and /dashboard/*)
import type { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <section style={{ display: "flex", gap: "20px", padding: "16px" }}>
      <aside style={{ minWidth: "180px", background: "#eee", padding: "12px" }}>
        <h2>Dashboard Sidebar</h2>
        <ul>
          <li>Overview</li>
          <li>Analytics</li>
          <li>Settings</li>
        </ul>
      </aside>

      {/* /dashboard/page.tsx or /dashboard/analytics/page.tsx renders here */}
      <div style={{ flex: 1 }}>{children}</div>
    </section>
  );
}
```

### 3.4 Creating the Dashboard Page & Nested Analytics Page

```tsx
// app/dashboard/page.tsx -> Served at "/dashboard"
export default function DashboardPage() {
  return (
    <div>
      <h1>Dashboard Page</h1>
    </div>
  );
}
```

```tsx
// app/dashboard/analytics/page.tsx -> Served at "/dashboard/analytics"
export default function AnalyticsPage() {
  return (
    <div>
      <h1>Analytics Page</h1>
      <p>Charts and traffic metrics live here.</p>
    </div>
  );
}
```

When you visit `/dashboard/analytics`, Next.js automatically composes:
**`RootLayout` (Navbar + Footer) -> `DashboardLayout` (Sidebar) -> `AnalyticsPage`**.

---

## 4. Quick Comparison (Cheat Sheet): Root Layout vs. Nested Layout

| Feature / Aspect | Root Layout (`app/layout.tsx`) | Nested Layout (`app/dashboard/layout.tsx`) |
| :--- | :--- | :--- |
| **Required?** | **Yes** (mandatory at `app/` root) | **No** (optional per subfolder) |
| **Contains `<html>` & `<body>`?** | **Yes** | **No** (already provided by Root Layout) |
| **What It Wraps** | Every route in the entire application | Only routes inside that folder and its subfolders |
| **Typical Content** | Global Navbar, Footer, global CSS/fonts | Section Sidebar, sub-navigation, local wrapper |

### Why Use Layouts?
1. **Less duplicate code:** Define Header/Footer/Sidebar once instead of on every page.
2. **Consistent UI:** Sections keep a uniform shell across all child pages.
3. **Better performance:** Shared layouts persist and do **not** re-render on navigation between sibling/child pages—only the changing `page` segment updates.

---

## 5. Common Mistakes & Pro Tips

- **Mistake:** Putting `<html>` and `<body>` inside a Nested Layout (`app/dashboard/layout.tsx`) -> **Fix:** Only `app/layout.tsx` (Root Layout) should render `<html>` and `<body>`.
- **Mistake:** Typo between `<a href="/dashbord">` and folder `app/dashboard/` -> **Fix:** Keep URL paths and folder names identical (lowercase, exact spelling) to avoid 404 errors.
- **Mistake:** Forgetting `{children}` in `DashboardLayout` -> **Fix:** Always render `{children}` inside your layout JSX, otherwise nested pages like `/dashboard/analytics` won't show up.

---

## 6. Quick Self-Check & Interview Prep (2-Minute Revision)

1. **Q:** *What is `layout.tsx` / `layout.jsx` in the Next.js App Router?*
   **A:** A special file that defines shared UI (such as Navbars, Footers, or Sidebars) wrapping its sibling `page` and all nested child routes via `{children}`.
2. **Q:** *What is the difference between `page.tsx` and `layout.tsx`?*
   **A:** `page.tsx` creates a publicly accessible route and holds content unique to that URL, while `layout.tsx` holds shared wrapper UI that persists across multiple routes.
3. **Q:** *How do you create a Nested Layout, and how is it different from the Root Layout?*
   **A:** Place another `layout.tsx` inside a subfolder (e.g., `app/dashboard/layout.tsx`). Unlike the Root Layout (`app/layout.tsx`), a Nested Layout is optional, must not include `<html>`/`<body>`, and only wraps routes inside that subfolder.
4. **Q:** *Does a shared layout re-render when navigating between nested pages (e.g., `/dashboard` -> `/dashboard/analytics`)?*
   **A:** **No.** In the App Router, shared layouts stay mounted and preserve their state without re-rendering; only the active `page` segment swaps!

### Mini Practice Task
- Inside [nextjs-tutorial/nextjs-course/app/](../nextjs-tutorial/nextjs-course/app), create `dashboard/layout.tsx` with a sidebar, `dashboard/page.tsx`, and `dashboard/analytics/page.tsx`, then visit `/dashboard` and `/dashboard/analytics` to watch both the Navbar/Footer (`RootLayout`) and Sidebar (`DashboardLayout`) wrap the pages automatically!
