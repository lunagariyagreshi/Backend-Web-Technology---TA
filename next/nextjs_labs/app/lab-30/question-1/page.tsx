//npm install bcryptjs

"use client";

import { useState } from "react";

export default function RegistrationPage() {

  const [UserName, setUserName] = useState("");
  const [Password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(
        "/lab-30/question-1/api",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            UserName,
            Password,
          }),
        }
      );

      const data = await response.json();

      setMessage(data.message);

      if (response.ok) {
        setUserName("");
        setPassword("");
      }

    } catch (error) {
      setMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-8">

      <h1 className="text-2xl font-bold mb-6">
        User Registration Form
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 max-w-md"
      >

        <div>
          <label className="block mb-1 font-medium">
            Username
          </label>

          <input
            type="text"
            value={UserName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Enter Username"
            className="border p-2 rounded w-full"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">
            Password
          </label>

          <input
            type="password"
            value={Password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Password"
            className="border p-2 rounded w-full"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-5 py-2 rounded"
        >
          {loading ? "Registering..." : "Register"}
        </button>

      </form>

      {message && (
        <p className="mt-4 font-medium">
          {message}
        </p>
      )}

    </div>
  );
}

//http://localhost:3000/lab-30/question-1