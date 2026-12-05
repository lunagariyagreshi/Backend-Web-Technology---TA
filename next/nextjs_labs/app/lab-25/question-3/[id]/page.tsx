
import Link from "next/link";
import { notFound } from "next/navigation";

type Book = {
  BookName: string;
  Author: string;
  Category: string;
  Quantity: number;
  Available: number;
  ID: string;
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const response = await fetch(
    `https://6881bc4766a7eb81224bb3f9.mockapi.io/studentapi/${id}`,
    { cache: "no-store" }
  );

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error("Failed to fetch book");
  }

  const book: Book = await response.json();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Book Details</h1>

      <div
        style={{
          border: "1px solid gray",
          padding: "20px",
          width: "350px",
          marginTop: "20px",
        }}
      >
        <h2>{book.BookName}</h2>

        <p><b>ID:</b> {book.ID}</p>
        <p><b>Author:</b> {book.Author}</p>
        <p><b>Category:</b> {book.Category}</p>
        <p><b>Quantity:</b> {book.Quantity}</p>
        <p><b>Available:</b> {book.Available}</p>

        <Link href="/lab-25/question-3">
          Back to All Books
        </Link>
      </div>
    </div>
  );
}
