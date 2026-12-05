//it tells Next.js that the page should use blocking rendering instead of trying to prerender the page immediately with Cache Components.
//Next.js needs to read the dynamic id from the URL.
// But your project has Cache Components enabled.
// Next.js tries to prerender pages for better performance. However, it cannot know every possible dynamic ID in advance.
// That's why it displayed the prerendering error.

// It tells Next.js:
// - Don't require this page to be immediately prerendered.
// - Allow blocking rendering for runtime data.
// - Wait for the dynamic route data before rendering the page.


// In short : 
// export const instant = false is a Next.js route configuration that allows a page to use blocking rendering rather than requiring immediate prerendering when runtime data is accessed.

export const instant = false;

export default async function StudentPage({ params }) {
  const { id } = await params;

  return (
    <div>
      <h1>Student ID: {id}</h1>
    </div>
  );
}