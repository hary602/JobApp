"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    const logout = async () => {
      try {
        const res = await fetch("/api/logout", {
          method: "POST",
        });

        if (res.ok) {
          router.push("/login");
        } else {
          console.error("Logout failed.");
        }
      } catch (err) {
        console.error("Error during logout:", err);
      }
    };

    logout();
  }, [router]);

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <p className="text-lg font-medium text-gray-700">Signing you out, please wait...</p>
    </div>
  );
}
