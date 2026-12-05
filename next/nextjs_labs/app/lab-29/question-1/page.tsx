"use client";

import { useState } from "react";

export default function ClientComponentPage() {

  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  return (
    <div className="p-8">

      <h1 className="text-2xl font-bold mb-5">
        Demonstrate Client Component
      </h1>

      {/* Counter Example */}
      <h2 className="text-xl font-semibold mb-3">
        Counter Example
      </h2>

      <p className="mb-3">
        Count: {count}
      </p>

      <button
        onClick={() => setCount(count + 1)}
        className="bg-blue-600 text-white px-4 py-2 rounded mr-2"
      >
        Increment
      </button>

      <button
        onClick={() => setCount(count - 1)}
        className="bg-red-600 text-white px-4 py-2 rounded"
      >
        Decrement
      </button>

      {/* Input Example */}
      <h2 className="text-xl font-semibold mt-8 mb-3">
        Input Example
      </h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 rounded"
      />

      <p className="mt-3">
        Hello, {name || "Guest"}!
      </p>

    </div>
  );
}

//http://localhost:3000/lab-29/question-1