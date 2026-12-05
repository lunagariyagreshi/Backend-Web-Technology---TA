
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
    {
      cache: "no-store",
    }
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
      <h1>Question 1 - Display All Books</h1>

      <h3>Total Books: {books.length}</h3>

      <table
        border={1}
        cellPadding={10}
        style={{
          borderCollapse: "collapse",
          width: "100%",
          marginTop: "20px",
        }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Book Name</th>
            <th>Author</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Available</th>
          </tr>
        </thead>

        <tbody>
          {books.map((book) => (
            <tr key={book.ID}>
              <td>{book.ID}</td>
              <td>{book.BookName}</td>
              <td>{book.Author}</td>
              <td>{book.Category}</td>
              <td>{book.Quantity}</td>
              <td>{book.Available}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
