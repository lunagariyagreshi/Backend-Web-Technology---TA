"use client";

import { useEffect, useState } from "react";

type Task = {
  TaskID: number;
  TaskTitle: string;
  TaskDescription: string | null;
  IsCompleted: boolean;
  UserID: number;
};

export default function DeleteTaskPage() {

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // FETCH ALL TASKS
  async function fetchTasks() {
    try {
      const response = await fetch("/lab-29/question-4/api");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setTasks(data);

    } catch (error) {
      setMessage("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  // DELETE TASK
  async function deleteTask(id: number) {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);
      setMessage("");

      const response = await fetch(
        `/lab-29/question-4/api/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.TaskID !== id)
      );

      setMessage(data.message);

    } catch (error) {
      setMessage("Failed to delete task");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="p-8">

      <h1 className="text-2xl font-bold mb-5">
        Delete Task using Prisma ORM
      </h1>

      {message && (
        <p className="mb-4 text-blue-600">
          {message}
        </p>
      )}

      {loading ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p>No tasks available.</p>
      ) : (

        <table className="border-collapse border w-full">

          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Task ID</th>
              <th className="border p-2">Task Title</th>
              <th className="border p-2">Description</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">User ID</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <tr key={task.TaskID}>

                <td className="border p-2">
                  {task.TaskID}
                </td>

                <td className="border p-2">
                  {task.TaskTitle}
                </td>

                <td className="border p-2">
                  {task.TaskDescription || "-"}
                </td>

                <td className="border p-2">
                  {task.IsCompleted ? "Completed" : "Pending"}
                </td>

                <td className="border p-2">
                  {task.UserID}
                </td>

                <td className="border p-2 text-center">
                  <button
                    onClick={() => deleteTask(task.TaskID)}
                    disabled={deletingId === task.TaskID}
                    className="bg-red-600 text-white px-3 py-1 rounded disabled:opacity-50"
                  >
                    {deletingId === task.TaskID
                      ? "Deleting..."
                      : "Delete"}
                  </button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      )}

    </div>
  );
}

//http://localhost:3000/lab-29/question-4