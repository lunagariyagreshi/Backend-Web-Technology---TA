
type Student = {
  _id: string;
  StudentName: string;
  Email: string;
  Course: string;
};

export default async function MongoDBPage() {
  const response = await fetch(
    "http://localhost:3000/lab-26/question-3/api",
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }

  const students: Student[] = await response.json();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">
        MongoDB Student Records
      </h1>

      <table className="border-collapse border w-full">
        <thead>
          <tr>
            <th className="border p-3">ID</th>
            <th className="border p-3">Name</th>
            <th className="border p-3">Email</th>
            <th className="border p-3">Course</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td className="border p-3">{student._id}</td>
              <td className="border p-3">{student.StudentName}</td>
              <td className="border p-3">{student.Email}</td>
              <td className="border p-3">{student.Course}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// - Page: http://localhost:3000/lab-26/question-3
// - API: http://localhost:3000/lab-26/question-3/api