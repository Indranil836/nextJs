# 10. Dynamic Routes & URL `params` in Next.js App Router

> **Router / Module:** App Router (`app/`) | **Level:** Beginner - Intermediate
> **One-Line Summary:** Build flexible URLs like `/blog/nextjs`, `/blog/react`, and `/blog/node` from a single `[slug]/page.tsx` file using square-bracket dynamic folders and `await params`.

---

## 1. The Big Picture (Why This Exists)

Imagine building a blog with 500 articles or an e-commerce store with 10,000 products. Creating a separate folder for every single article (`app/blog/nextjs/`, `app/blog/react/`, `app/blog/node/`, ...) would be impossible to maintain.

Instead, Next.js gives you **Dynamic Routes**: you wrap a folder name in **square brackets**—such as `app/blog/[slug]/page.tsx`—and that single page handles *every* `/blog/...` URL by reading the matching `slug` parameter from the URL!

### Key Terms at a Glance
| Term | Plain-English Meaning |
| :--- | :--- |
| **Static Route** | A fixed URL mapped to a literal folder name (e.g., `app/blog/page.tsx` -> `/blog`). |
| **Dynamic Route (`[slug]`)** | A flexible route created by wrapping a folder name in square brackets `[ ]` so it matches variable URL segments like `/blog/nextjs` or `/blog/react`. |
| **Slug** | A unique, URL-friendly identifier for an item (e.g., `"nextjs"`, `"react"`, `"node"`). |
| **`params`** | An object containing the dynamic segments extracted from the URL (`params.slug`). |
| **Async `params` (`Promise`)** | In modern Next.js (15+), `params` is passed as a `Promise` into page components, so you mark the component `async` and read it with `await params`. |

---

## 2. Visual Mental Models

### 2.1 How One `[slug]` Folder Handles Multiple URLs

```mermaid
flowchart LR
    U0["/blog"] --> F0["app/blog/page.tsx (Listing Page)"]
    U1["/blog/nextjs"] --> F1["app/blog/[slug]/page.tsx (slug = nextjs)"]
    U2["/blog/react"] --> F1
    U3["/blog/node"] --> F1
```

*How to read this diagram:*
- `/blog` renders the static listing page (`app/blog/page.tsx`).
- Any sub-URL like `/blog/nextjs`, `/blog/react`, or `/blog/node` is captured by `app/blog/[slug]/page.tsx`, where `slug` receives that URL part dynamically.

### 2.2 Click -> Dynamic URL -> `await params` -> Data Lookup

```mermaid
sequenceDiagram
    participant U as User
    participant L as Blog List (/blog)
    participant D as Detail Page (/blog/[slug])
    participant DB as blogData (Mock DB)

    U->>L: Click "Next.js Basics" (<Link href="/blog/nextjs">)
    L->>D: Navigate to /blog/nextjs
    D->>D: const { slug } = await params (slug = "nextjs")
    D->>DB: Look up blogData["nextjs"]
    DB-->>D: Return { title, content } (or undefined -> Not Found)
    D-->>U: Render Blog Title, Content & Slug
```

---

## 3. Core Concepts & Code Walkthrough

### 3.1 Folder Structure & Navbar Link

```text
app/
├── layout.tsx              # Add <Link href="/blog">Blog</Link>
└── blog/
    ├── page.tsx            # Static listing page ("/blog")
    └── [slug]/
        └── page.tsx        # Dynamic detail page ("/blog/nextjs", "/blog/react", ...)
```

> [!IMPORTANT]
> Make sure the dynamic folder name uses **square brackets**: `[slug]`. A folder named `slug` without brackets creates a static route `/blog/slug` instead of a dynamic route!

First, add a `<Link href="/blog">Blog</Link>` inside your shared navigation in `app/layout.tsx`:

```tsx
// app/layout.tsx (inside <nav>)
<Link href="/">Home</Link>
<Link href="/about">About</Link>
<Link href="/contact">Contact</Link>
<Link href="/dashboard">Dashboard</Link>
<Link href="/blog">Blog</Link>
```

### 3.2 Blog Listing Page (`app/blog/page.tsx`)
Here we define a mock array of posts (representing API/database data) and map over it with `<Link>` pointing to `/blog/${blog.slug}`:

```tsx
// app/blog/page.tsx -> Served at "/blog"
import Link from "next/link";

const blogs = [
  { slug: "nextjs", title: "Next.js Basics" },
  { slug: "react", title: "React Basics" },
  { slug: "node", title: "Node.js Basics" },
];

export default function BlogPage() {
  return (
    <div>
      <h1>Blog Page</h1>
      <ul>
        {blogs.map((blog) => (
          <li key={blog.slug}>
            {/* Builds dynamic URLs: /blog/nextjs, /blog/react, /blog/node */}
            <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

### 3.3 Dynamic Blog Detail Page (`app/blog/[slug]/page.tsx`)
Notice two important TypeScript + Next.js App Router details here:
1. `BlogPageProps` types `params` as `Promise<{ slug: string }>`.
2. The component is an **`async` function** so it can unwrap `await params`, look up `blogData[slug]`, and handle missing slugs cleanly:

```tsx
// app/blog/[slug]/page.tsx -> Served at "/blog/:slug"
interface BlogPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Mock database keyed by matching slug
const blogData: Record<string, { title: string; content: string }> = {
  nextjs: {
    title: "Next.js Basics",
    content: "Learn Next.js App Router, layouts, and dynamic routing.",
  },
  react: {
    title: "React Basics",
    content: "Learn React components, props, and state.",
  },
  node: {
    title: "Node.js Basics",
    content: "Learn backend JavaScript runtime fundamentals with Node.js.",
  },
};

export default async function BlogDetailPage({ params }: BlogPageProps) {
  // In Next.js App Router (15+), params is a Promise -> await it
  const { slug } = await params;
  const blog = blogData[slug];

  // Guard if user visits an unknown slug like /blog/unknown
  if (!blog) {
    return <h1>Blog Not Found</h1>;
  }

  return (
    <div>
      <h1>{blog.title}</h1>
      <p>{blog.content}</p>
      <p>Slug URL: {slug}</p>
    </div>
  );
}
```

---

## 4. Quick Comparison (Cheat Sheet): Static Route vs. Dynamic Route

| Feature / Aspect | Static Route | Dynamic Route |
| :--- | :--- | :--- |
| **Folder Name** | Plain name (e.g., `app/blog/page.tsx`) | Square brackets (e.g., `app/blog/[slug]/page.tsx`) |
| **URL Pattern** | Fixed (`/blog`) | Variable (`/blog/nextjs`, `/blog/react`, `/blog/123`) |
| **Needs `params`?** | No | **Yes** (`const { slug } = await params`) |
| **Best Used For** | Fixed pages (Home, About, Contact, Blog Index) | Item detail pages (Blog posts, Product pages, User profiles) |

---

## 5. Common Mistakes & Pro Tips

- **Mistake:** Naming the folder `app/blog/slug/page.tsx` without square brackets -> **Fix:** Always wrap dynamic folder names in `[ ]`, like `app/blog/[slug]/page.tsx`.
- **Mistake:** Accessing `params.slug` directly without `await` in modern Next.js -> **Fix:** Make the page component `async` and unwrap `const { slug } = await params;` (because `params` is a `Promise`).
- **Mistake:** Mismatched slug keys between the listing page (`slug: "node"`) and detail lookup (`blogData["nodejs"]`) -> **Fix:** Keep slug keys identical everywhere and always guard with `if (!blog) return <h1>Blog Not Found</h1>;`.
- **Tip:** You can name the bracket parameter anything meaningful for your domain—`[slug]`, `[id]`, `[username]`—just match that exact key name when destructuring `await params`!

---

## 6. Quick Self-Check & Interview Prep (2-Minute Revision)

1. **Q:** *What are Dynamic Routes in Next.js?*
   **A:** Routes whose URL segments change dynamically based on data (such as `/blog/nextjs` or `/products/42`), handled by a single reusable page template instead of separate folders per item.
2. **Q:** *How do you create a Dynamic Route in the Next.js App Router?*
   **A:** Create a folder wrapped in square brackets inside `app/` (for example `app/blog/[slug]/`) and place a `page.tsx` / `page.jsx` file inside it.
3. **Q:** *How do you access route `params` in the App Router?*
   **A:** Receive `params` as a prop in an `async` page component and unwrap it with `const { slug } = await params;` (in Next.js 15+, `params` is a `Promise`).
4. **Q:** *What is the difference between a Static Route and a Dynamic Route?*
   **A:** A **static route** has a fixed URL path (like `/about` or `/blog`), while a **dynamic route** has a variable URL segment (like `/blog/[slug]`) that changes depending on the selected item or data.

### Mini Practice Task
- Inside [nextjs-tutorial/nextjs-course/app/](../nextjs-tutorial/nextjs-course/app), create `blog/page.tsx` and `blog/[slug]/page.tsx`, add a 4th blog item (`slug: "typescript"`), and test visiting `/blog`, `/blog/typescript`, and an invalid URL like `/blog/hello` (to verify `"Blog Not Found"` appears).
