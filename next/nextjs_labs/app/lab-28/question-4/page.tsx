"use client";

import { useActionState } from "react";
import { validateForm } from "./action";

const initialState = {
  error: "",
  success: "",
};

export default function ValidateFormPage() {

  const [state, formAction, pending] = useActionState(
    validateForm,
    initialState
  );

  return (
    <div className="p-8">

      <h1 className="text-2xl font-bold mb-5">
        Server Action - Form Validation
      </h1>

      <form action={formAction} className="space-y-4">

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          className="border p-2 block"
        />

        <input
          type="text"
          name="email"
          placeholder="Enter Email"
          className="border p-2 block"
        />

        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          className="border p-2 block"
        />

        <button
          type="submit"
          disabled={pending}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {pending ? "Submitting..." : "Submit"}
        </button>

      </form>

      {state.error && (
        <p className="text-red-600 mt-4">
          {state.error}
        </p>
      )}

      {state.success && (
        <p className="text-green-600 mt-4">
          {state.success}
        </p>
      )}

    </div>
  );
}