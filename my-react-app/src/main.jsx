import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  // 1. React useState Hook
  const [count, setCount] = useState(0);

  // 2. React useEffect Hook (runs whenever count changes)
  useEffect(() => {
    document.title = `Clicked ${count} times`;
  }, [count]);

  return (
    <div>
      <h1>Task 04: React Hooks (useState & useEffect)</h1>
      <p>You clicked the button {count} times.</p>
      <button onClick={() => setCount(count + 1)}>
        Increment Count
      </button>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);