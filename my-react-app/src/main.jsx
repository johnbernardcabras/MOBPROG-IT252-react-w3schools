import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

// 1. React Props Children
function Card({ title, children }) {
  return (
    <div style={{ border: '1px solid black', padding: '12px', marginBottom: '12px' }}>
      <h3>{title}</h3>
      {children}
    </div>
  );
}

// 2. React Events + 3. React Conditional Rendering
function GoalChecker() {
  const [isGoal, setIsGoal] = useState(false);

  const shoot = () => {
    setIsGoal(!isGoal);
  };

  return (
    <div>
      <button onClick={shoot}>Take the Shot!</button>
      {isGoal ? <p>GOAL! You scored!</p> : <p>MISSED! Click the button to try again.</p>}
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>Task 03: Props Children, Events & Conditional Rendering</h1>
      <Card title="Student Profile (Props Children)">
        <p>This content is passed inside the Card component using props.children.</p>
      </Card>
      <Card title="Interactive Event & Conditional Rendering">
        <GoalChecker />
      </Card>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);