"use client";

import { useEffect, useState } from "react";

type Task = {
  TaskID: number;
  TaskTitle: string;
  TaskDescription: string | null;
  IsCompleted: boolean;
  UserID: number;
};

export default function EditTaskPage() {

  const [tasks, setTasks] = useState<Task[]>([]);

  const [TaskID, setTaskID] = useState<number | null>(null);
  const [TaskTitle, setTaskTitle] = useState("");
  const [TaskDescription, setTaskDescription] = useState("");
  const [IsCompleted, setIsCompleted] = useState(false);
  const [UserID, setUserID] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // FETCH ALL TASKS
  async function fetchTasks() {
    try {
      const response = await fetch("/lab-30/question-4/api");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setTasks(data);

    } catch (error) {
      setMessage("Failed to load tasks");
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  // SELECT TASK FOR EDITING
  function editTask(task: Task) {
    setTaskID(task.TaskID);
    setTaskTitle(task.TaskTitle);
    setTaskDescription(task.TaskDescription || "");
    setIsCompleted(task.IsCompleted);
    setUserID(String(task.UserID));

    setMessage("");
  }

  // UPDATE TASK
  async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (TaskID === null) return;

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(
        `/lab-30/question-4/api/${TaskID}`,
        {
          method: "PUT",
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

      if (!response.ok) {
        throw new Error(data.message);
      }

      setMessage(data.message);

      setTaskID(null);
      setTaskTitle("");
      setTaskDescription("");
      setIsCompleted(false);
      setUserID("");

      fetchTasks();

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Failed to update task"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-8">

      <h1 className="text-2xl font-bold mb-6">
        Edit Task using Prisma ORM
      </h1>

      {/* TASK TABLE */}

      <h2 className="text-xl font-semibold mb-3">
        Existing Tasks
      </h2>

      <div className="overflow-x-auto">

        <table className="border-collapse border w-full">

          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Task ID</th>
              <th className="border p-2">Title</th>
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

                <td className="border p-2">
                  <button
                    onClick={() => editTask(task)}
                    className="bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

      {/* EDIT FORM */}

      {TaskID !== null && (

        <div className="mt-8 max-w-md">

          <h2 className="text-xl font-semibold mb-4">
            Edit Task ID: {TaskID}
          </h2>

          <form
            onSubmit={handleUpdate}
            className="space-y-4"
          >

            <div>
              <label className="block mb-1 font-medium">
                Task Title
              </label>

              <input
                type="text"
                value={TaskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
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
                className="border p-2 rounded w-full"
                rows={3}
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

            <div className="flex gap-3">

              <button
                type="submit"
                disabled={loading}
                className="bg-green-600 text-white px-5 py-2 rounded"
              >
                {loading ? "Updating..." : "Update Task"}
              </button>

              <button
                type="button"
                onClick={() => setTaskID(null)}
                className="bg-gray-500 text-white px-5 py-2 rounded"
              >
                Cancel
              </button>

            </div>

          </form>

        </div>
      )}

      {message && (
        <p className="mt-4 font-medium text-blue-600">
          {message}
        </p>
      )}

    </div>
  );
}