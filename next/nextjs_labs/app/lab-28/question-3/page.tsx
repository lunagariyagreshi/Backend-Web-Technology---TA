import { submitStudent } from "./action";

export default function StudentPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-5">
        Server Action - Separate File
      </h1>

      <form action={submitStudent} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Enter Student Name"
          className="border p-2 block"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          className="border p-2 block"
          required
        />

        <select name="course" className="border p-2 block" required>
          <option value="">Select Course</option>
          <option value="BTech">BTech</option>
          <option value="MTech">MTech</option>
          <option value="BCA">BCA</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Submit
        </button>
      </form>
    </div>
  );
}