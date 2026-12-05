
type Student = {
  studentid: number;
  studentname: string;
  email: string;
  course: string;
};

export default async function PostgreSQLPage() {
  const response = await fetch(
    "http://localhost:3000/lab-26/question-2/api",
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }

  const students: Student[] = await response.json();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">
        PostgreSQL Student Records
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
            <tr key={student.studentid}>
              <td className="border p-3">{student.studentid}</td>
              <td className="border p-3">{student.studentname}</td>
              <td className="border p-3">{student.email}</td>
              <td className="border p-3">{student.course}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
