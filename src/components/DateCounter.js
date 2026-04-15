import { useReducer, useState } from "react";

function reducer(state, action) {
  console.log(state, action)
  return state + action
}

function DateCounter() {
  const [count, dispatch] = useReducer(reducer, 0)
  const [step, setStep] = useState(1);

  // This mutates the date object.
  const date = new Date("june 21 2027");
  date.setDate(date.getDate() + count);

  const defineStep = function (e) {
    setStep(Number(e.target.value));
  };

  const reset = function () {
    setStep(1);
  };

  return (
    <div className="counter">
      <div>
        <input
          type="range"
          min="0"
          max="10"
          value={step}
          onChange={defineStep}
        />
        <span>{step}</span>
      </div>

      <p>{date.toDateString()}</p>

      <div>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}
export default DateCounter;
