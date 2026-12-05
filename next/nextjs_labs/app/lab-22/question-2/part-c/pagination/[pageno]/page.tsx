export const instant = false;

export default async function PaginationPage({ params }) {
  const { pageNo } = await params;

  const page = Number(pageNo);
  const startIndex = (page - 1) * 10;
  const endIndex = startIndex + 9;

  return (
    <div>
      <h1>Pagination</h1>
      <p>Page Number: {pageNo}</p>
      <p>Start Index: {startIndex}</p>
      <p>End Index: {endIndex}</p>
    </div>
  );
}