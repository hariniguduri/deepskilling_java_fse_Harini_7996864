import { useState } from "react";

function CurrencyConvertor() {
  const [rupees, setRupees] = useState("");
  const [euros, setEuros] = useState("");

  const handleConvert = () => {
    const amountInRupees = Number(rupees);
    if (!Number.isNaN(amountInRupees) && amountInRupees >= 0) {
      const euroValue = (amountInRupees / 89).toFixed(2);
      setEuros(`${euroValue} EUR`);
    } else {
      setEuros("Please enter a valid amount");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleConvert();
  };

  return (
    <div className="card">
      <h2>Currency Converter</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Indian Rupees:
          <input
            type="number"
            value={rupees}
            onChange={(e) => setRupees(e.target.value)}
            placeholder="Enter INR"
          />
        </label>
        <button type="submit">Convert</button>
      </form>
      <p>Euro Value: {euros}</p>
    </div>
  );
}

function App() {
  const [counter, setCounter] = useState(0);
  const [message, setMessage] = useState("");

  const incrementCounter = () => {
    setCounter((prev) => prev + 1);
  };

  const sayHello = () => {
    setMessage("Hello! This is a static message.");
  };

  const handleIncrement = () => {
    incrementCounter();
    sayHello();
  };

  const decrementCounter = () => {
    setCounter((prev) => prev - 1);
  };

  const handleWelcome = (value) => {
    setMessage(value);
  };

  const handleOnPress = () => {
    setMessage("I was clicked");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Event Examples App</h1>
        <p>Counter value: {counter}</p>
        <p>{message}</p>

        <button onClick={handleIncrement}>Increment</button>
        <button onClick={decrementCounter}>Decrement</button>
        <button
          onClick={() => handleWelcome("Welcome to the event examples app!")}
        >
          Say Welcome
        </button>
        <button onClick={handleOnPress}>OnPress</button>
      </div>

      <CurrencyConvertor />
    </div>
  );
}

export default App;
