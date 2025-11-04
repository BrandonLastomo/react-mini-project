import { useState } from "react";
import "./App.css";
import Button from "./components/Button.jsx";
import Counter from "./components/Counter.jsx";

function App() {
  // logic
  const [count, setCount] = useState(0);
  const isMax = count === 10;
  const isMin = count === 0;

  const handleIncrement = () => setCount((count) => Math.min(count + 1, 10)); // assign smaller number with the max of 10 to count variable so the counter can't get more than 10
  const handleDecrement = () => setCount((count) => Math.max(count - 1, 0)); // assign bigger number with the max of 0 to count variable so the counter can't get less than 0
  const handleReset = () => setCount(0); // assign 0 to count variable

  return (
    <>
      <h1>Counter with React</h1>
      <div className="card">
        <div className="counter">
          <Button label="+" onClick={handleIncrement} isDisabled={isMax} />
          <Counter content={isMax ? "Done!" : count} />
          <Button label="-" onClick={handleDecrement} isDisabled={isMin} />
        </div>
        <Button label="Reset" onClick={handleReset} isDisabled={isMin} />
      </div>
    </>
  );
}

export default App;
