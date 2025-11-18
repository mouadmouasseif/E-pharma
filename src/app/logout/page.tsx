// app/page.tsx

// Assuming you'll have an image in public/iphones.png and public/dashboard.png
// For this example, I'll use simple image tags.

export default function logout() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-gray-800">
      <h1 className="text-3xl font-bold mb-6 text-green-600">You have been logged out</h1>
      <p className="mb-4">Thank you for using E-Pharma. You have successfully logged out of your account.</p>
      <a href="/signin" className="text-green-500 hover:text-black">Click here to sign in again</a>
    </div>
  
  );
}