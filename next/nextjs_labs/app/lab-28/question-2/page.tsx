export default function PrintFormDataPage() {
  async function printFormData(formData: FormData) {
    "use server";

    const name = formData.get("name");
    const email = formData.get("email");
    const city = formData.get("city");
    const course = formData.get("course");

    console.log("----- Submitted Form Data -----");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("City:", city);
    console.log("Course:", course);
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-5">
        Server Action - Print Form Data
      </h1>

      <form action={printFormData} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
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

        <input
          type="text"
          name="city"
          placeholder="Enter City"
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