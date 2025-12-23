import "./counter.css";
import { useState } from "react";

function CounterControls({count, handleDecrease,handleIncrease}) {
  return (
    <div className="counter-controls">
      <button
        className="btn secondary"
        onClick={handleDecrease}
      >
        −
      </button>

      <button
        className="btn primary"
        onClick={handleIncrease}
      >
        +
      </button>
    </div>
  );
}

export default CounterControls;
