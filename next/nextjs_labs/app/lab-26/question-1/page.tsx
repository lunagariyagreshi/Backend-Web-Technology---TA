
type Student = {
  StudentID: number;
  StudentName: string;
  Email: string;
  Course: string;
};

async function getStudents(): Promise<Student[]> {
  const response = await fetch(
    "http://localhost:3000/lab-26/question-1/api",
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }

  return response.json();
}

export default async function Page() {
  const students = await getStudents();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Question 1 - MySQL Data</h1>

      <h3>Total Students: {students.length}</h3>

      <table
        border={1}
        cellPadding={10}
        style={{
          borderCollapse: "collapse",
          width: "100%",
        }}
      >
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Student Name</th>
            <th>Email</th>
            <th>Course</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.StudentID}>
              <td>{student.StudentID}</td>
              <td>{student.StudentName}</td>
              <td>{student.Email}</td>
              <td>{student.Course}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
