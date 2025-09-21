import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Simple Next.js 15 Site",
  description: "A basic Next.js 15 website with Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <nav className="bg-blue-600 text-white p-4 flex gap-6">
          <a href="/" className="hover:underline">Home</a>
          <a href="/about" className="hover:underline">About</a>
          <a href="/contact" className="hover:underline">Contact</a>
        </nav>
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
