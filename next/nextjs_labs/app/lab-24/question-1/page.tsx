export const instant = false;
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ pageNo?: string }>;
}) {
  const { pageNo } = await searchParams;

  return (
    <div>
      <h1>Question 1 - Page Number</h1>
      <h2>Page No: {pageNo}</h2>
    </div>
  );
}