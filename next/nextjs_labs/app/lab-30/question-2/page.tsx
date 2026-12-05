"use client";

import { useState } from "react";

export default function AddTaskPage() {

  const [TaskTitle, setTaskTitle] = useState("");
  const [TaskDescription, setTaskDescription] = useState("");
  const [IsCompleted, setIsCompleted] = useState(false);
  const [UserID, setUserID] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(
        "/lab-30/question-2/api",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            TaskTitle,
            TaskDescription,
            IsCompleted,
            UserID,
          }),
        }
      );

      const data = await response.json();

      setMessage(data.message);

      if (response.ok) {
        setTaskTitle("");
        setTaskDescription("");
        setIsCompleted(false);
        setUserID("");

        console.log("Inserted Task:", data.data);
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
        Add Task using Prisma ORM
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 max-w-md"
      >

        <div>
          <label className="block mb-1 font-medium">
            Task Title
          </label>

          <input
            type="text"
            value={TaskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            placeholder="Enter Task Title"
            className="border p-2 rounded w-full"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">
            Task Description
          </label>

          <textarea
            value={TaskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            placeholder="Enter Task Description"
            className="border p-2 rounded w-full"
            rows={4}
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">
            User ID
          </label>

          <input
            type="number"
            value={UserID}
            onChange={(e) => setUserID(e.target.value)}
            placeholder="Enter Existing User ID"
            className="border p-2 rounded w-full"
            required
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={IsCompleted}
            onChange={(e) => setIsCompleted(e.target.checked)}
          />

          <label>
            Is Completed
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-5 py-2 rounded disabled:opacity-50"
        >
          {loading ? "Adding..." : "Add Task"}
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

//http://localhost:3000/lab-30/question-2