"use client";

import { useState } from "react";

type CounterProps = {
  initialCount?: number;
  initialStep?: number;
};

export default function Counter({ initialCount = 0, initialStep = 1 }: CounterProps) {
  const [count, setCount] = useState(initialCount);
  const [step, setStep] = useState(initialStep);

  const canDecrement = count - step >= 0;

  const handleIncrement = () => setCount((c) => c + step);
  const handleDecrement = () => {
    if (canDecrement) setCount((c) => c - step);
  };
  const handleReset = () => setCount(initialCount);

  const handleStepChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const next = Number(e.target.value);
    if (Number.isFinite(next)) {
      setStep(Math.max(1, Math.floor(next)));
    }
  };

  return (
    <div className="counter">
      <div aria-live="polite" aria-atomic="true">
        Count: <strong>{count}</strong>
      </div>

      <div>
        <button onClick={handleIncrement}>+{step}</button>
        <button onClick={handleDecrement} disabled={!canDecrement}>–{step}</button>
        <button onClick={handleReset}>Reset</button>
      </div>

      <div>
        <label htmlFor="stepInput">Step: </label>
        <input
          id="stepInput"
          type="number"
          min="1"
          value={step}
          onChange={handleStepChange}
        />
      </div>
    </div>
  );
}