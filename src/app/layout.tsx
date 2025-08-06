import "./globals.css";
import React from "react";
import { Inter } from "next/font/google";
import ThemeContext from "@/components/context/theme-context";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeContext>{children}</ThemeContext>
      </body>
    </html>
  );
}
