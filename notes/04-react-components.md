# 04. React Components: Building, Reusing & Component Rules

> **Router / Module:** React Foundations (Prerequisite for Next.js) | **Level:** Beginner
> **One-Line Summary:** Learn what React components are, how to create, export, import, and reuse them across an app, and the essential rules every component must follow.

---

## 1. The Big Picture (Why This Exists)

Imagine building with LEGO blocks instead of carving an entire castle out of one giant piece of stone. If you want five windows or three identical towers, you don't carve each one from scratch—you build one block design and snap copies wherever you need them.

In React (and Next.js), **components are your LEGO blocks**. Look at any modern site—even the official Next.js website: it is made of a **Header**, **Footer**, **Product Cards**, and **Buttons**. Each piece is an independent component whose structure and styling stay consistent while the data inside can change. A React application is simply a **collection of components** working together.

### Key Terms at a Glance
| Term | Plain-English Meaning |
| :--- | :--- |
| **React Component** | A small, independent, reusable JavaScript function that returns **JSX** (UI) to display on the screen. |
| **`export default`** | The keyword that makes a component available for other files to import and use. |
| **`import`** | Bringing an exported component from another file so you can render it as a JSX tag (e.g., `<Header />`). |
| **Reusability** | Writing a UI piece once (like a Card, Button, or Header) and rendering it in multiple places without duplicating code. |
| **Single Parent Rule** | Every component must return **one** top-level parent wrapper element (such as `<div>...</div>` or `<>...</>`). |

---

## 2. Visual Mental Models

### 2.1 How a Page Splits Into Components

```mermaid
flowchart TD
    APP["App (Main Page)"] --> H["Header Component"]
    APP --> M["Main Content"]
    APP --> F["Footer Component"]
    M --> C1["Card Component (Item 1)"]
    M --> C2["Card Component (Item 2)"]
    M --> C3["Card Component (Item 3)"]
    C1 --> B1["Button Component"]
    C2 --> B2["Button Component"]
```

*How to read this diagram:*
- A full web page is assembled from smaller, specialized components (`Header`, `Card`, `Button`, `Footer`).
- The same `Card` and `Button` components can be reused multiple times with identical styling and different data.

### 2.2 Export -> Import -> Reuse Workflow

```mermaid
flowchart LR
    DEF["1. Define Header.jsx (capital H) + return JSX"] --> EXP["2. export default Header"]
    EXP --> IMP["3. import Header in App.jsx"]
    IMP --> USE["4. Reuse <Header /> anywhere and as many times as needed"]
```

---

## 3. Core Concepts & Code Walkthrough

### 3.1 Creating and Exporting a Custom Component (`Header.jsx`)
Always name component files and functions starting with a **capital letter** (e.g., `Header.jsx`, `function Header()`), and export the component so other files can import it:

```text
src/
├── App.jsx       # Parent component importing Header
└── Header.jsx    # Reusable custom Header component
```

```jsx
// src/Header.jsx
function Header() {
  return (
    <header>
      <h2>Header Component</h2>
    </header>
  );
}

// Required so other files can import this component
export default Header;
```

### 3.2 Importing and Reusing the Component (`App.jsx`)
Once `Header` is exported, import it into `App.jsx` and render it using JSX tag syntax `<Header />`. You can reuse it once or multiple times anywhere in your app:

```jsx
// src/App.jsx
import { useState } from "react";
import Header from "./Header";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>+</button>

      {/* Reusing the custom Header component multiple times */}
      <Header />
      <Header />
      <Header />
    </div>
  );
}

export default App;
```

*What happens:* React renders `Header Component` three times below the button—using the exact same component code with zero copy-paste duplication.

### 3.3 The 3 Core Rules of React Components
1. **Start the Component Name with a Capital Letter:**
   - Write `Header` (`<Header />`), **not** `header` (`<header />`).
   - React treats lowercase tags (`<div>`, `<header>`, `<button>`) as built-in HTML elements, and capitalized tags (`<Header />`, `<Card />`) as custom React components.
2. **Return a Single Parent Element:**
   - A component can only return **one** root element wrapping its children (e.g., `<div>...</div>` or a Fragment `<>...</>`).
3. **Design for Reusability & Readability:**
   - Keep components small and focused so you can reuse them across pages—making code cleaner, easier to read, and far easier to maintain.

---

## 4. Quick Comparison (Cheat Sheet): Normal Function vs. React Component

| Feature / Aspect | Normal JavaScript Function | React Component |
| :--- | :--- | :--- |
| **Naming Convention** | Usually starts lowercase (e.g., `calculateTotal`) | **Must** start uppercase (e.g., `Header`, `ProductCard`) |
| **What It Returns** | Values/data (numbers, strings, objects, `undefined`) | **JSX** (UI markup) or `null` |
| **How It Is Used** | Called directly in JS: `calculateTotal(10)` | Rendered as a JSX tag: `<Header />` |
| **Purpose** | Runs logic / computes data | Renders reusable UI managed by React |

---

## 5. Common Mistakes & Pro Tips

- **Mistake:** Naming a component lowercase (`function header()`) -> **Fix:** Always capitalize the first letter (`function Header()`) so React recognizes it as a component rather than an HTML tag.
- **Mistake:** Forgetting `export default Header` -> **Fix:** Without `export` (default or named), other files like `App.jsx` cannot `import` the component.
- **Mistake:** Returning two sibling tags without a wrapper -> **Fix:** Wrap siblings in a single parent element (`<div>...</div>` or `<>...</>`).
- **Tip:** Once you master breaking UI into components, both React and Next.js become much simpler—because Next.js pages, layouts, and UI blocks are all built as React components.

---

## 6. Quick Self-Check & Interview Prep (2-Minute Revision)

1. **Q:** *What is a React Component?*
   **A:** A React component is a small, independent, reusable building block (usually a JavaScript function) that returns JSX to render a piece of UI.
2. **Q:** *Why are components so important in React and Next.js?*
   **A:** They let you break complex UIs into clean, reusable pieces—making code easier to read, test, update, and maintain without duplicating markup or logic.
3. **Q:** *What is the difference between a normal JavaScript function and a React Component?*
   **A:** A normal function typically uses lowercase naming and returns plain values/logic (`sum(a, b)`), whereas a React component **must** start with an uppercase letter, returns **JSX**, and is rendered as a tag (`<Header />`) by React.
4. **Q:** *Can we reuse a React component?*
   **A:** **Yes.** Export the component once (`export default Header`), import it anywhere needed, and render `<Header />` as many times as you want.

### Mini Practice Task
- Create a reusable `Footer.jsx` component inside [src/](../react-tutorial/src) with a capital `F`, export it, import it into [App.jsx](../react-tutorial/src/App.jsx), and render both `<Header />` and `<Footer />` around your counter!
