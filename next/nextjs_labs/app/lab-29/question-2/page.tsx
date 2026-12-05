"use client";

import { useState } from "react";

export default function CalculatorPage() {

  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState<number | string>("");

  function calculate(operator: string) {

    const a = Number(num1);
    const b = Number(num2);

    if (num1 === "" || num2 === "") {
      setResult("Please enter both numbers");
      return;
    }

    switch (operator) {

      case "+":
        setResult(a + b);
        break;

      case "-":
        setResult(a - b);
        break;

      case "*":
        setResult(a * b);
        break;

      case "/":
        if (b === 0) {
          setResult("Cannot divide by zero");
        } else {
          setResult(a / b);
        }
        break;

      default:
        setResult("Invalid operation");
    }
  }

  return (
    <div className="p-8">

      <h1 className="text-2xl font-bold mb-6">
        Basic Calculator
      </h1>

      <div className="space-y-4">

        <input
          type="number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          placeholder="Enter first number"
          className="border p-2 rounded block"
        />

        <input
          type="number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          placeholder="Enter second number"
          className="border p-2 rounded block"
        />

        <div className="flex gap-3 flex-wrap">

          <button
            onClick={() => calculate("+")}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            +
          </button>

          <button
            onClick={() => calculate("-")}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            -
          </button>

          <button
            onClick={() => calculate("*")}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            *
          </button>

          <button
            onClick={() => calculate("/")}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            /
          </button>

        </div>

        <h2 className="text-xl font-semibold">
          Result: {result}
        </h2>

        <button
          onClick={() => {
            setNum1("");
            setNum2("");
            setResult("");
          }}
          className="bg-gray-600 text-white px-4 py-2 rounded"
        >
          Clear
        </button>

      </div>

    </div>
  );
}

//http://localhost:3000/lab-29/question-2