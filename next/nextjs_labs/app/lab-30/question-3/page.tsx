"use client";

import { useState } from "react";

export default function ChangePasswordPage() {

  const [UserID, setUserID] = useState("");
  const [CurrentPassword, setCurrentPassword] = useState("");
  const [NewPassword, setNewPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch(
        "/lab-30/question-3/api",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            UserID,
            CurrentPassword,
            NewPassword,
          }),
        }
      );

      const data = await response.json();

      setMessage(data.message);

      if (response.ok) {
        setUserID("");
        setCurrentPassword("");
        setNewPassword("");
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
        Change Password using Prisma ORM
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 max-w-md"
      >

        <div>
          <label className="block mb-1 font-medium">
            User ID
          </label>

          <input
            type="number"
            value={UserID}
            onChange={(e) => setUserID(e.target.value)}
            placeholder="Enter User ID"
            className="border p-2 rounded w-full"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">
            Current Password
          </label>

          <input
            type="password"
            value={CurrentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter Current Password"
            className="border p-2 rounded w-full"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">
            New Password
          </label>

          <input
            type="password"
            value={NewPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter New Password"
            className="border p-2 rounded w-full"
            minLength={6}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-5 py-2 rounded disabled:opacity-50"
        >
          {loading ? "Updating..." : "Change Password"}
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