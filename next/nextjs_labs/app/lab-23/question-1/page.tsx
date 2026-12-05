import Link from "next/link";

export default function Gallery() {
  return (
    <div>
      <h1>Photo Gallery</h1>

      <p>Click a photo to open it in a modal.</p>

      <Link href="/lab-23/question-1/photo/1">
        <button>Open Photo 1</button>
      </Link>

      <br /><br />

      <Link href="/lab-23/question-1/photo/2">
        <button>Open Photo 2</button>
      </Link>
    </div>
  );
}