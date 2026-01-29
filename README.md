# Infinite Scroll in React (From Scratch)

This project demonstrates how to implement infinite scrolling in React.js from scratch without using any third-party libraries. Data is dynamically loaded as the user scrolls near the bottom of the container, simulating real-world use cases like feeds, logs, and content lists.

---

## 🚀 Features

- Infinite scrolling implemented manually
- Built using React Hooks (`useState`)
- Scroll position handled using native DOM properties
- Simulated async data loading
- Lightweight and easy to understand

---

## 🧠 How It Works

1. Initial items are rendered inside a scrollable container.
2. The `onScroll` event tracks:
   - `scrollTop`
   - `clientHeight`
   - `scrollHeight`
3. When the remaining scroll height drops below a threshold:
   - More items are loaded and appended
4. A loading indicator is displayed while new data is being fetched.

---

## 🧩 Code Logic Overview

- `data` → Holds the list of items
- `isLoading` → Prevents multiple API calls
- `handleScroll()` → Detects when the user reaches the bottom
- `loadMore()` → Appends new items after a delay

---

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- CSS (for scroll container styling)

---

## 📦 Usage

```js
import InfiniteScrollScratch from "./InfiniteScrollScratch";

function App() {
  return <InfiniteScrollScratch />;
}
