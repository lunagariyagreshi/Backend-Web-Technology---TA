export default function ProtectedPage() {
  return (
    <div>
      <h1>Question 2 - Protected Page</h1>
      <p>You have successfully accessed the protected page.</p>
    </div>
  );
}


// 1. Open http://localhost:3000/lab-24/question-2.
// 2. Since no token cookie exists, you should be redirected to the login page.
// 3. To test the token-present case, open browser Developer Tools → Application → Cookies and add:
// Name	Value
// token	demo123