"use client";

export default function LogoutPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white">
      <div className="bg-gray-900 p-8 rounded shadow-lg w-full max-w-sm text-center">
        <h2 className="text-2xl font-bold mb-6">You have been logged out</h2>
        <p className="mb-4">Thank you for visiting. See you again soon!</p>
        <a href="/login" className="text-blue-400 underline">Login again</a>
      </div>
    </div>
  );
}
