# Next.js Mermaid Diagram Patterns

Use these tested Mermaid patterns when turning video transcripts into visual notes.

## Rules to Prevent Broken Diagrams
1. Only use supported types: `flowchart TD`, `flowchart LR`, `sequenceDiagram`, `stateDiagram-v2`, `classDiagram`, `erDiagram`.
2. Wrap any label containing `()`, `[]`, `{}`, `/`, `:`, or `?` in double quotes: `N1["app/users/[id]/page.tsx"]`.
3. Never use HTML tags like `<br/>` or `<b>` inside labels; keep labels short and clean.

---

## Pattern 1: App Router File-to-URL Mapping

```mermaid
flowchart LR
    F1["app/page.tsx"] --> U1["/"]
    F2["app/about/page.tsx"] --> U2["/about"]
    F3["app/blog/[slug]/page.tsx"] --> U3["/blog/my-first-post"]
    F4["app/(marketing)/pricing/page.tsx"] --> U4["/pricing (route group ignored in URL)"]
```

## Pattern 2: Layout Nesting (Wrapper Hierarchy)

```mermaid
flowchart TD
    R["RootLayout (app/layout.tsx)"] --> D["DashboardLayout (app/dashboard/layout.tsx)"]
    D --> P["DashboardPage (app/dashboard/page.tsx)"]
    D --> S["SettingsPage (app/dashboard/settings/page.tsx)"]
```

## Pattern 3: Server vs. Client Component Split

```mermaid
flowchart TD
    SC["Server Component (Default): Fetches DB/API, Zero JS to Browser"] -->|"Passes serializable props"| CC["Client Component ('use client'): Handles clicks, state, hooks"]
```

## Pattern 4: Request Lifecycle (Middleware -> Server -> Browser)

```mermaid
sequenceDiagram
    participant U as Browser
    participant M as Middleware
    participant S as Next.js Server
    participant DB as Database or API

    U->>M: GET /dashboard
    M->>S: Auth check passed, forward request
    S->>DB: Fetch user data
    DB-->>S: Return JSON data
    S-->>U: Stream rendered HTML + Client JS
    U->>U: Hydrate interactive Client Components
```

## Pattern 5: Rendering Strategies Decision Flow

```mermaid
flowchart TD
    Q1{"Does data change per user or every request?"}
    Q1 -->|"No, rarely changes"| SSG["Static Rendering (SSG): Built once at build time"]
    Q1 -->|"Yes, changes occasionally"| ISR["Incremental Static Regeneration (ISR): Cached + revalidated"]
    Q1 -->|"Yes, real-time or user-specific"| SSR["Dynamic Rendering (SSR): Rendered per request"]
```

## Pattern 6: Server Actions Form Flow

```mermaid
sequenceDiagram
    participant B as Browser Form
    participant SA as Server Action ("use server")
    participant DB as Database
    participant C as Next.js Cache

    B->>SA: Submit FormData
    SA->>DB: Insert or update record
    SA->>C: revalidatePath("/todos")
    SA-->>B: Updated UI streamed back
```
