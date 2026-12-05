
import Link from "next/link";

type Book = {
  BookName: string;
  Author: string;
  Category: string;
  Quantity: number;
  Available: number;
  ID: string;
};

async function getBooks(): Promise<Book[]> {
  const response = await fetch(
    "https://6881bc4766a7eb81224bb3f9.mockapi.io/studentapi",
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch books");
  }

  return response.json();
}

export default async function Page() {
  const books = await getBooks();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Question 3 - All Books</h1>

      <table
        border={1}
        cellPadding={10}
        style={{ borderCollapse: "collapse", width: "100%" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Book Name</th>
            <th>Author</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {books.map((book) => (
            <tr key={book.ID}>
              <td>{book.ID}</td>
              <td>{book.BookName}</td>
              <td>{book.Author}</td>
              <td>
                <Link href={`/lab-25/question-3/${book.ID}`}>
                  View Details
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
