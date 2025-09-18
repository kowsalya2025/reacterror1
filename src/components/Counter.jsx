import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  if (count === 5) {
    throw new Error("Count reached 5! Crashing intentionally.");
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">🧮 Counter App</h1>
      <p className="text-2xl mb-4">Count: {count}</p>
      <div className="flex gap-4">
        <button
          onClick={() => setCount(count + 1)}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-600"
        >
          Increment
        </button>
        <button
          onClick={() => setCount(0)}
          className="bg-gray-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-gray-600"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
