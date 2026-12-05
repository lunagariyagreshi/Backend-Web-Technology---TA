
import Link from "next/link";

const practicals = [
  {
    id: "practical-1",
    number: 1,
    title: "Setup a NextJS Project",
    description: "Create a Next.js application using create-next-app.",
  },
  {
    id: "practical-2",
    number: 2,
    title: "Explore Default Project Structure",
    description: "Understand the default folders and files.",
  },
  {
    id: "practical-3",
    number: 3,
    title: "Display Hello World",
    description: "Update page.tsx to display Hello World.",
  },
  {
    id: "practical-4",
    number: 4,
    title: "Detailed Note on Project Structure",
    description: "Learn Next.js folders, files and concepts.",
  },
];

const projectFiles = [
  ["app/", "Contains application pages, layouts and routing files."],
  ["app/page.tsx", "Defines the homepage of the application."],
  ["app/layout.tsx", "Defines the common layout shared across pages."],
  ["app/globals.css", "Contains global CSS styles."],
  ["app/favicon.ico", "Defines the website favicon."],
  ["public/", "Stores static assets such as images and icons."],
  ["node_modules/", "Contains installed npm packages and dependencies."],
  ["package.json", "Contains project information, dependencies and scripts."],
  ["package-lock.json", "Locks dependency versions for consistent installations."],
  ["next.config.ts", "Contains Next.js configuration."],
  ["tsconfig.json", "Contains TypeScript configuration."],
  ["eslint.config.mjs", "Contains ESLint configuration."],
  ["postcss.config.mjs", "Contains PostCSS configuration."],
  [".gitignore", "Specifies files and folders Git should ignore."],
  ["README.md", "Contains project documentation."],
];

const appFiles = [
  ["page.tsx", "Displays the UI of a particular route."],
  ["layout.tsx", "Provides a shared layout for multiple pages."],
  ["globals.css", "Defines global styles for the application."],
  ["loading.tsx", "Displays a loading UI while a route is loading."],
  ["error.tsx", "Handles errors in a route segment."],
  ["not-found.tsx", "Displays a custom 404 page."],
  ["route.ts", "Defines API endpoints using route handlers."],
];

const concepts = [
  ["File-based Routing", "Routes are automatically created based on folder and file names."],
  ["Server Component", "A component rendered on the server by default in the App Router."],
  ["Client Component", "A component that uses browser-side interactivity, state or event handlers."],
  ["SSR", "Server-Side Rendering; HTML is generated on the server for a request."],
  ["SSG", "Static Site Generation; pages are generated during the build process."],
  ["API Route Handler", "Allows developers to create backend API endpoints using route.ts."],
];

const viva = [
  ["What is Next.js?", "Next.js is a React framework used to build full-stack web applications with features such as routing, server-side rendering and static generation."],
  ["Which command is used to create a Next.js project?", "npx create-next-app@latest my-next-app"],
  ["What is the purpose of page.tsx?", "It defines the UI of a particular route in the Next.js App Router."],
  ["What is the purpose of layout.tsx?", "It provides a common layout that can be shared across multiple pages."],
  ["What is the purpose of the public folder?", "It stores static assets such as images, icons and other files."],
  ["What is the default port of a Next.js application?", "Port 3000."],
  ["What is the difference between React and Next.js?", "React is a JavaScript library for building user interfaces, whereas Next.js is a React framework that provides routing, rendering strategies and additional full-stack features."],
  ["What is App Router?", "App Router is the file-based routing system introduced in Next.js 13, based on the app directory."],
];

export default function Lab19Page() {
  return (
    <div className="mx-auto max-w-6xl space-y-10">

      {/* HEADER */}
      <div className="rounded-xl bg-indigo-700 p-8 text-white">
        <p className="text-sm font-medium text-indigo-200">
          NEXT.JS PRACTICALS
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Lab 19 - NextJS Setup & Structure
        </h1>

        <p className="mt-3 text-indigo-100">
          Setup Next.js, explore its project structure and
          create your first Next.js application.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <span className="rounded-md bg-indigo-600 px-3 py-2 text-sm">
            4 Practical Tasks
          </span>
          <span className="rounded-md bg-indigo-600 px-3 py-2 text-sm">
            Theory & Examples
          </span>
          <span className="rounded-md bg-indigo-600 px-3 py-2 text-sm">
            8 Viva Questions
          </span>
        </div>
      </div>

      {/* PRACTICAL INDEX */}
      <section>
        <h2 className="text-2xl font-bold text-gray-800">
          Practical Index
        </h2>

        <p className="mt-2 text-gray-500">
          Select any practical to navigate to its content.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {practicals.map((item) => (
            <Link
              key={item.number}
              href={`#${item.id}`}
              className="rounded-xl border border-gray-200 bg-white p-5 transition hover:border-indigo-500 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-100 font-bold text-indigo-700">
                  {item.number}
                </span>

                <span className="text-indigo-600">↗</span>
              </div>

              <h3 className="mt-4 font-semibold text-gray-800">
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {item.description}
              </p>

              <p className="mt-4 text-sm font-semibold text-indigo-600">
                View Practical →
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* PRACTICAL 1 */}
      <section
        id="practical-1"
        className="scroll-mt-8 space-y-5"
      >
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            PRACTICAL 01
          </p>

          <h2 className="mt-1 text-2xl font-bold">
            Setup a NextJS Project
          </h2>

          <p className="mt-2 text-gray-600">
            Setup a NextJS project using
            npx create-next-app@latest command.
          </p>
        </div>

        <div className="space-y-3 rounded-xl border p-5">
          <h3 className="font-semibold">Step 1: Check Node.js and npm</h3>

          <pre className="overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm text-green-400">
{`node -v
npm -v`}
          </pre>

          <h3 className="font-semibold">Step 2: Create Next.js Application</h3>

          <pre className="overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm text-green-400">
{`npx create-next-app@latest my-next-app`}
          </pre>

          <h3 className="font-semibold">Step 3: Configure the Project</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3">Question</th>
                  <th className="p-3">Suggested Answer</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Would you like to use TypeScript?", "Yes"],
                  ["Which linter would you like to use?", "ESLint"],
                  ["Would you like to use React Compiler?", "No"],
                  ["Would you like to use Tailwind CSS?", "Yes"],
                  ["Would you like your code inside a src/ directory?", "No"],
                  ["Would you like to use App Router?", "Yes"],
                  ["Would you like to customize the import alias?", "No"],
                ].map(([q, a]) => (
                  <tr key={q} className="border-t">
                    <td className="p-3">{q}</td>
                    <td className="p-3 font-semibold text-green-700">{a}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="font-semibold">Step 4: Navigate into Project</h3>

          <pre className="rounded-lg bg-gray-900 p-4 text-sm text-green-400">
{`cd my-next-app`}
          </pre>

          <h3 className="font-semibold">Step 5: Start Development Server</h3>

          <pre className="rounded-lg bg-gray-900 p-4 text-sm text-green-400">
{`npm run dev`}
          </pre>

          <div className="rounded-lg bg-green-50 p-4 text-green-800">
            <p className="font-semibold">Expected Result</p>
            Open http://localhost:3000 in your browser.
          </div>
        </div>
      </section>

      <hr />

      {/* PRACTICAL 2 */}
      <section
        id="practical-2"
        className="scroll-mt-8 space-y-5"
      >
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            PRACTICAL 02
          </p>

          <h2 className="mt-1 text-2xl font-bold">
            Explore Default Project Structure
          </h2>

          <p className="mt-2 text-gray-600">
            Explore the default project structure created
            using create-next-app script.
          </p>
        </div>

        <div className="rounded-xl bg-gray-950 p-5 text-sm text-green-400">
          <pre className="overflow-x-auto">
{`my-next-app/
│
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── node_modules/
│
├── public/
│
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── README.md
└── tsconfig.json`}
          </pre>
        </div>

        <h3 className="text-lg font-semibold">
          File and Folder Description
        </h3>

        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">File / Folder</th>
                <th className="p-3">Purpose</th>
              </tr>
            </thead>
            <tbody>
              {projectFiles.map(([file, desc]) => (
                <tr key={file} className="border-t">
                  <td className="p-3 font-mono font-semibold text-indigo-700">
                    {file}
                  </td>
                  <td className="p-3 text-gray-600">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <hr />

      {/* PRACTICAL 3 */}
      <section
        id="practical-3"
        className="scroll-mt-8 space-y-5"
      >
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            PRACTICAL 03
          </p>

          <h2 className="mt-1 text-2xl font-bold">
            Display Hello World
          </h2>

          <p className="mt-2 text-gray-600">
            Update the first page.tsx file to display
            Hello World from Next Application.
          </p>
        </div>

        <div className="rounded-xl border p-5 space-y-4">
          <h3 className="font-semibold">
            Step 1: Open the following file
          </h3>

          <pre className="rounded-lg bg-gray-900 p-4 text-sm text-green-400">
{`my-next-app/app/page.tsx`}
          </pre>

          <h3 className="font-semibold">Step 2: Write the Code</h3>

          <pre className="overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm text-green-400">
{`export default function Home() {
  return (
    <h1>Hello World from Next Application</h1>
  );
}`}
          </pre>

          <h3 className="font-semibold">Expected Output</h3>

          <div className="rounded-lg border bg-gray-50 p-8">
            <h1 className="text-2xl font-bold text-gray-900">
              Hello World from Next Application
            </h1>
          </div>
        </div>
      </section>

      <hr />

      {/* PRACTICAL 4 */}
      <section
        id="practical-4"
        className="scroll-mt-8 space-y-7"
      >
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            PRACTICAL 04
          </p>

          <h2 className="mt-1 text-2xl font-bold">
            Detailed Note on Project Structure
          </h2>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-semibold">
            Introduction to Next.js
          </h3>

          <p className="leading-7 text-gray-600">
            Next.js is an open-source React framework used
            to build modern web applications.
          </p>

          <p className="font-medium">It provides features such as:</p>

          <ol className="list-decimal space-y-2 pl-6 text-gray-600">
            <li>File-based routing.</li>
            <li>Server-side rendering (SSR).</li>
            <li>Static site generation (SSG).</li>
            <li>API routes and route handlers.</li>
            <li>Image optimization.</li>
            <li>Automatic code splitting.</li>
            <li>Server Components and Client Components.</li>
          </ol>

          <p className="leading-7 text-gray-600">
            Next.js helps developers build fast, scalable
            and SEO-friendly web applications.
          </p>
        </div>

        {/* 4.1 */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">
            4.1 Important Folders
          </h3>

          <div className="rounded-lg border p-4 space-y-2">
            <h4 className="font-semibold">1. app/ folder</h4>
            <ul className="list-disc space-y-1 pl-6 text-gray-600">
              <li>It is the main folder used by the App Router.</li>
              <li>It contains pages, layouts, loading screens, error screens and route handlers.</li>
              <li>Folder names define URL segments.</li>
            </ul>

            <pre className="overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm text-green-400">
{`app/
├── page.tsx
├── about/
│   └── page.tsx
└── contact/
    └── page.tsx`}
            </pre>

            <p className="font-semibold">Routes Generated</p>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-2">File</th>
                    <th className="p-2">URL</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="p-2">app/page.tsx</td>
                    <td className="p-2">/</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-2">app/about/page.tsx</td>
                    <td className="p-2">/about</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-2">app/contact/page.tsx</td>
                    <td className="p-2">/contact</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-lg border p-4 space-y-2">
            <h4 className="font-semibold">2. public/ folder</h4>
            <ul className="list-disc space-y-1 pl-6 text-gray-600">
              <li>Stores static files such as images, icons, logos and fonts.</li>
              <li>Files can be accessed directly through their URL.</li>
              <li>No import statement is required for public assets.</li>
            </ul>

            <pre className="rounded-lg bg-gray-900 p-4 text-sm text-green-400">
{`public/
├── logo.png
└── image.jpg`}
            </pre>

            <p className="text-gray-600">Access an image:</p>

            <pre className="rounded-lg bg-gray-900 p-4 text-sm text-green-400">
{`<img src="/logo.png" alt="Logo" />`}
            </pre>
          </div>

          <div className="rounded-lg border p-4 space-y-2">
            <h4 className="font-semibold">3. node_modules/ folder</h4>
            <ul className="list-disc space-y-1 pl-6 text-gray-600">
              <li>Contains all installed packages and dependencies.</li>
              <li>Created automatically when npm installs project dependencies.</li>
              <li>Usually not uploaded to GitHub because it can be regenerated using npm install.</li>
            </ul>
          </div>
        </div>

        {/* 4.2 */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">
            4.2 Important Files Inside the app/ Folder
          </h3>

          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3">File</th>
                  <th className="p-3">Description</th>
                </tr>
              </thead>
              <tbody>
                {appFiles.map(([file, desc]) => (
                  <tr key={file} className="border-t">
                    <td className="p-3 font-mono text-indigo-700">
                      {file}
                    </td>
                    <td className="p-3 text-gray-600">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4.3 */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">
            4.3 Important Root Configuration Files
          </h3>

          <div className="rounded-lg border p-4 space-y-2">
            <h4 className="font-semibold">1. package.json</h4>
            <p className="text-gray-600">
              Contains project metadata, dependencies and scripts.
            </p>

            <pre className="overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm text-green-400">
{`{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  }
}`}
            </pre>

            <p className="font-semibold">Important Commands</p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-2">Command</th>
                    <th className="p-2">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["npm run dev", "Starts development server."],
                    ["npm run build", "Creates production build."],
                    ["npm run start", "Starts production server."],
                    ["npm install", "Installs project dependencies."],
                  ].map(([cmd, desc]) => (
                    <tr key={cmd} className="border-t">
                      <td className="p-2 font-mono text-indigo-700">{cmd}</td>
                      <td className="p-2">{desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {[
            ["2. next.config.ts", "Contains Next.js configuration. Used to customize application behavior. Supports settings such as image domains, redirects and other framework options."],
            ["3. tsconfig.json", "Contains TypeScript compiler settings. Defines how TypeScript code should be checked and compiled. Supports path aliases and strict type checking."],
            ["4. package-lock.json", "Maintains exact dependency versions and helps ensure consistent installations across different systems."],
            ["5. .gitignore", "Specifies files and folders that Git should not track. Commonly ignores node_modules, .next and environment files."],
          ].map(([title, description]) => (
            <div key={title} className="rounded-lg border p-4">
              <h4 className="font-semibold">{title}</h4>
              <p className="mt-2 leading-7 text-gray-600">{description}</p>
            </div>
          ))}
        </div>

        {/* 4.4 */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">
            4.4 Understanding page.tsx and layout.tsx
          </h3>

          <div className="rounded-lg border p-4 space-y-3">
            <h4 className="font-semibold">page.tsx</h4>

            <ul className="list-disc space-y-1 pl-6 text-gray-600">
              <li>Defines the actual content of a route.</li>
              <li>Each route can have its own page.</li>
              <li>It is required to make a route publicly accessible.</li>
            </ul>

            <pre className="overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm text-green-400">
{`export default function About() {
  return <h1>About Us</h1>;
}`}
            </pre>
          </div>

          <div className="rounded-lg border p-4 space-y-3">
            <h4 className="font-semibold">layout.tsx</h4>

            <ul className="list-disc space-y-1 pl-6 text-gray-600">
              <li>Defines a common structure shared between multiple pages.</li>
              <li>Can contain navigation bars, headers and footers.</li>
              <li>Uses the children prop to display the current page.</li>
            </ul>

            <pre className="overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm text-green-400">
{`export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>My Website</header>

        {children}

        <footer>Copyright 2026</footer>
      </body>
    </html>
  );
}`}
            </pre>
          </div>
        </div>

        {/* 4.5 */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">
            4.5 Additional Next.js Concepts
          </h3>

          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3">Concept</th>
                  <th className="p-3">Meaning</th>
                </tr>
              </thead>
              <tbody>
                {concepts.map(([name, meaning]) => (
                  <tr key={name} className="border-t">
                    <td className="p-3 font-semibold text-indigo-700">{name}</td>
                    <td className="p-3 text-gray-600">{meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <hr />

      {/* VIVA QUESTIONS */}
      <section id="viva" className="scroll-mt-8 space-y-5">
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            VIVA PREPARATION
          </p>

          <h2 className="mt-1 text-2xl font-bold">
            Viva Questions and Answers
          </h2>

          <p className="mt-2 text-gray-500">
            Important questions for practical examination.
          </p>
        </div>

        <div className="space-y-3">
          {viva.map(([question, answer], index) => (
            <details
              key={index}
              className="group rounded-lg border bg-white p-4"
            >
              <summary className="cursor-pointer font-semibold text-gray-800">
                {index + 1}. {question}
              </summary>

              <p className="mt-3 border-t pt-3 leading-7 text-gray-600">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* BOTTOM NAVIGATION */}
      <div className="flex items-center justify-between border-t pt-6">
        <Link
          href="/"
          className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-gray-100"
        >
          ← Back to Labs
        </Link>

        <Link
          href="/lab20"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Next: Lab 20 →
        </Link>
      </div>

    </div>
  );
}
