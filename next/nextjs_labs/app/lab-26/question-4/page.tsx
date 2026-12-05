
export default function Question4Page() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">
        MySQL CRUD Read Operations
      </h1>

      <div className="space-y-4">
        <p>
          <a
            href="/lab-26/question-4/api"
            target="_blank"
            className="text-blue-600 underline"
          >
            Get All Students
          </a>
        </p>

        <p>
          <a
            href="/lab-26/question-4/api/1"
            target="_blank"
            className="text-blue-600 underline"
          >
            Get Student By ID (1)
          </a>
        </p>

        <p>
          <a
            href="/lab-26/question-4/api/search?name=Rahul"
            target="_blank"
            className="text-blue-600 underline"
          >
            Search Student (Rahul)
          </a>
        </p>
      </div>
    </div>
  );
}
