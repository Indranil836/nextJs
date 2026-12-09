# 05. React Props & State: Passing Data and Making UI Interactive

> **Router / Module:** React Foundations (Prerequisite for Next.js) | **Level:** Beginner
> **One-Line Summary:** Master the remaining two pillars of React UI—**Props** (read-only data passed from parent to child) and **State** (changeable internal component data that automatically re-renders the UI).

---

## 1. The Big Picture (Why This Exists)

Together, **Components + Props + State** are the three core building blocks of every React and Next.js interface:
- **Components** give you reusable UI pieces (like a Card or Button).
- **Props** let a **Parent** customize a **Child** component with different data (like giving two Card components two different titles).
- **State** gives a component **its own memory** that changes over time when a user clicks, types, or interacts—automatically updating the screen.

Think of it like a TV and a remote:
- **Props** are like settings stamped onto a component from the outside by its parent (you can read them, not rewrite them inside the child).
- **State** is like the current channel or volume inside the TV—it changes when you press buttons, and the screen updates immediately.

### Key Terms at a Glance
| Term | Plain-English Meaning |
| :--- | :--- |
| **Props (Properties)** | Data passed from a **Parent component to a Child component**. Props are **read-only** inside the child. |
| **Destructuring** | Extracting prop fields directly in the function parameter (e.g., `function Child({ title })`) instead of writing `props.title`. |
| **State** | Internal data owned and managed *inside* a component that **can change** over time. |
| **`useState`** | A built-in React Hook used to declare a state variable and its updater function (`const [count, setCount] = useState(0)`). |
| **Re-render** | React automatically re-running a component and updating the UI whenever its state changes. |

---

## 2. Visual Mental Models

### 2.1 One-Way Data Flow: Parent Passing Props to Reused Children

```mermaid
flowchart TD
    P["App.jsx (Parent Component)"] -->|"title = React.js Course (Read-Only)"| C1["Child.jsx Instance 1"]
    P -->|"title = Next.js Course (Read-Only)"| C2["Child.jsx Instance 2"]
```

*How to read this diagram:*
- `App.jsx` reuses the exact same `Child.jsx` component twice, sending different `title` values as props.
- Data flows **one way** (Parent -> Child), and `Child.jsx` cannot modify the `title` prop it receives.

### 2.2 State Update & Automatic Re-Render Loop

```mermaid
sequenceDiagram
    participant U as User
    participant A as App Component
    participant R as React State (useState)

    Note over A,R: Initial render: count = 0
    U->>A: Click "Increment" button (onClick)
    A->>R: Call setCount(count + 1)
    R-->>A: State changes (0 -> 1), trigger automatic re-render
    A-->>U: Screen updates to "Count: 1" (no manual DOM code)
```

---

## 3. Core Concepts & Code Walkthrough

### 3.1 Props: Passing Read-Only Data from Parent to Child

First, create a `Child.jsx` component that accepts `title` via **destructuring** (or `props.title` without destructuring) and exports itself:

```text
src/
├── App.jsx       # Parent component (passes props & manages state)
└── Child.jsx     # Child component (receives read-only props)
```

```jsx
// src/Child.jsx (Using destructuring — clean and preferred)
function Child({ title }) {
  return <h2>{title}</h2>;
}

export default Child;
```

*(Without destructuring, you would write `function Child(props)` and render `<h2>{props.title}</h2>`.)*

Now import `Child` in `App.jsx` and reuse it with different `title` props:

```jsx
// src/App.jsx
import Child from "./Child";

function App() {
  return (
    <div>
      {/* Static string props use quotes; dynamic JS values use {curlyBraces} */}
      <Child title="React.js Course" />
      <Child title="Next.js Course" />
    </div>
  );
}

export default App;
```

**Key rule for Props:**
- Inside `Child`, `title` is **read-only**. A child component should never try to reassign or mutate its props (`title = "Something else"` is wrong).

### 3.2 State: Making Components Interactive with `useState`

When a component needs data that **changes on user interaction** (like a counter), import `useState` from `"react"`:

```jsx
// src/App.jsx (Props + State together)
import { useState } from "react";
import Child from "./Child";

function App() {
  // count = current state value (starts at 0)
  // setCount = function to update state and trigger UI re-render
  const [count, setCount] = useState(0);

  return (
    <div>
      <Child title="React.js Course" />
      <Child title="Next.js Course" />

      {/* "Count:" is static text; {count} is dynamic state */}
      <h2>Count: {count}</h2>

      {/* Clicking updates state -> React updates UI automatically */}
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default App;
```

**What happens on click:**
1. Clicking **Increment** runs `setCount(count + 1)`.
2. React updates `count` from `0` to `1` (and then `2`, `3`, ...).
3. React automatically re-renders `<h2>Count: {count}</h2>`—you never write any manual DOM update code.

---

## 4. Quick Comparison (Cheat Sheet): Component vs. Props vs. State

| Concept | What Is It? | Who Owns It? | Can It Change Inside Component? |
| :--- | :--- | :--- | :--- |
| **Component** | Reusable UI building block | Your app structure | — |
| **Props** | Data passed from **Parent -> Child** | The **Parent** component | **No (Read-only)** in Child |
| **State** | Internal data for interactive UI | The **Component itself** | **Yes** (via setter like `setCount`, triggers re-render) |

---

## 5. Common Mistakes & Pro Tips

- **Mistake:** Trying to modify a prop inside a child component (e.g., `props.title = "New"`) -> **Fix:** Treat props as strictly **read-only**. If data needs to change, store it in **State** in the owning component.
- **Mistake:** Putting quotes around dynamic JS expressions in props, e.g. `title="{myVar}"` -> **Fix:** Use quotes for plain strings (`title="Next.js Course"`) and curly braces *without* quotes for JS variables/expressions (`title={myVar}`).
- **Mistake:** Forgetting to import `useState` from `"react"` -> **Fix:** Always add `import { useState } from "react";` at the top of the file.

---

## 6. Quick Self-Check & Interview Prep (2-Minute Revision)

1. **Q:** *What is a Component in React?*
   **A:** A reusable UI building block that returns JSX.
2. **Q:** *What are Props in React?*
   **A:** Props (properties) are data passed from a **Parent component to a Child component** in **read-only** mode.
3. **Q:** *What is State in React, and what happens when it changes?*
   **A:** State is a component's internal, **changeable** data (`useState`). Whenever state changes via its setter function, the UI **automatically re-renders** to reflect the new value.
4. **Q:** *What is the main difference between Props and State?*
   **A:** Props come from a parent and are **read-only** inside the child, while State is managed inside the component itself and **can be updated** to drive interactive UI changes.

### Mini Practice Task
- Inside [src/](../react-tutorial/src), create a `Child.jsx` component that accepts `{ title }` and render `<Child title="React.js Course" />` and `<Child title="Next.js Course" />` inside [App.jsx](../react-tutorial/src/App.jsx) alongside your `useState` counter!
