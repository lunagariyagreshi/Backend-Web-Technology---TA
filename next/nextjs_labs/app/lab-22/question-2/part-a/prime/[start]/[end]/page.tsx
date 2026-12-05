export const instant = false;

export default async function PrimePage({ params }) {
  const { start, end } = await params;

  const first = Number(start);
  const last = Number(end);

  let result = [];

  for (let i = first; i <= last; i++) {
    let isPrime = true;

    if (i < 2) {
      isPrime = false;
    } else {
      for (let j = 2; j < i; j++) {
        if (i % j === 0) {
          isPrime = false;
          break;
        }
      }
    }

    if (isPrime) {
      result.push(i);
    }
  }

  return (
    <div>
      <h1>Prime Numbers</h1>

      <p>Start: {start}</p>
      <p>End: {end}</p>

      <h2>Prime Numbers Between {start} and {end}:</h2>
      <p>{result.join(", ")}</p>
    </div>
  );
}