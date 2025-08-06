"use client";

export default function SignupPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white">
      <div className="bg-gray-900 p-8 rounded shadow-lg w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Name"
            className="p-2 rounded bg-black border border-gray-700 text-white"
          />
          <input
            type="email"
            placeholder="Email"
            className="p-2 rounded bg-black border border-gray-700 text-white"
          />
          <input
            type="password"
            placeholder="Password"
            className="p-2 rounded bg-black border border-gray-700 text-white"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}
