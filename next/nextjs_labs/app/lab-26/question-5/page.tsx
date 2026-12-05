
export default function Question5Page() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">
        MySQL User Task Management
      </h1>

      <div className="space-y-4">
        <p>
          <a href="/lab-26/question-5/api" target="_blank">
            Get All Tasks
          </a>
        </p>

        <p>
          <a href="/lab-26/question-5/api/1" target="_blank">
            Get Task By ID (1)
          </a>
        </p>

        <p>
          <a
            href="/lab-26/question-5/api/search?title=Learn"
            target="_blank"
          >
            Search Tasks
          </a>
        </p>

        <p>
          <a
            href="/lab-26/question-5/api/user/1"
            target="_blank"
          >
            Get Tasks By UserID (1)
          </a>
        </p>
      </div>
    </div>
  );
}
