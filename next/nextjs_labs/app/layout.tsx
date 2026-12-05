
import './globals.css';
import Link from 'next/link';


export const metadata = {
  title: 'Next.js Labs Hub (Lab 19 – Lab 30)',
  description: 'All Next.js practical solutions in one unified application',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {

  interface LabItem {
  number: number;
  path: string;
  title: string;
  summary: string;
}
  const LABS: LabItem[] = [
  { number: 19, path: 'lab-19', title: 'NextJS Setup & Structure', summary: 'Hello World page.tsx & detailed project structure note' },
  { number: 20, path: 'lab-20', title: 'Basic Routing & Navigation', summary: 'Home, About, Contact pages, shared Layout & Bootstrap styling' },
  { number: 21, path: 'lab-21', title: 'Apply CSS & Templates', summary: 'Custom CSS styling & 3 switchable HTML/CSS templates' },
  { number: 22, path: 'lab-22', title: 'Route Groups & Dynamic Routes', summary: '(auth)/(admin)/(client) layouts + [id], [start]/[end], [pageNo]' },
  { number: 23, path: 'lab-23', title: 'Intercepting Routes & API', summary: '(.)photo modal interception & array CRUD Route Handler' },
  { number: 24, path: 'lab-24', title: 'Middleware & Next Config', summary: 'Default pageNo=0, token auth redirect & token refresh' },
  { number: 25, path: 'lab-25', title: 'Fetching Data from MockAPI', summary: 'getAll & getByID across multiple MockAPI resources' },
  { number: 26, path: 'lab-26', title: 'Direct Database Connections', summary: 'MySQL, PostgreSQL & MongoDB queries + User/Task filters' },
  { number: 27, path: 'lab-27', title: 'Prisma ORM Queries', summary: 'Prisma schema + getAll, getByID, search & getTasksByUserID' },
  { number: 28, path: 'lab-28', title: 'Server Actions & Validation', summary: 'Inline & external Server Actions with form validation' },
  { number: 29, path: 'lab-29', title: 'Client Components & Delete', summary: 'Interactive Calculator, Snake Game & Prisma delete operation' },
  { number: 30, path: 'lab-30', title: 'Prisma Mutations & Testing', summary: 'Register, Add/Edit Task, Change Password + Vitest/Jest/Playwright' },
];

  return (
    <html lang="en">
      <body className="flex min-h-screen bg-slate-50 text-slate-900">
        <aside className="w-64 shrink-0 border-r border-slate-200 bg-white p-4">
          <Link href="/" className="mb-4 block text-lg font-bold text-indigo-600">
            Next.js Labs Home Page(19–30)
          </Link>
          <nav className="space-y-1">
            {LABS.map((lab) => (
              <Link
                key={lab.path}
                href={`/${lab.path}`}
                className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
              >
                Lab {lab.number}: {lab.title}
                <p className="block text-xs text-slate-500">
                  Summary: {lab.summary}
                </p>
              </Link>
            ))}
          </nav>
        </aside>
        <main className="flex-1 p-8">{children}</main>
      </body>
    </html>
  );
}
