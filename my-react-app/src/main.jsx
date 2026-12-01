import React from 'react';
import { createRoot } from 'react-dom/client';

// 1. React Function Component
function FunctionCar() {
  return <p>1. Function Component: Hi, I am a Car!</p>;
}

// 2. React Class Component
class ClassCar extends React.Component {
  render() {
    return <p>2. Class Component: Hi, I am a Class Car!</p>;
  }
}

// 3. React Props
function CarWithProps(props) {
  return <p>3. Props: I am a {props.color} Car!</p>;
}

// 4. React Destructuring Props
function CarDestructured({ brand, model }) {
  return <p>4. Destructured Props: My car is a {brand} {model}.</p>;
}

function App() {
  return (
    <div>
      <h1>Task 02: React Components & Props</h1>
      <FunctionCar />
      <ClassCar />
      <CarWithProps color="red" />
      <CarDestructured brand="Toyota" model="Vios" />
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <App />
);