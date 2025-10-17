import type { Metadata } from "next";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "E-Commerce Store",
  description: "Browse and purchase quality products",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <CartProvider>
          <nav className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 py-4">
              <h1 className="text-2xl font-bold text-gray-800">Store</h1>
            </div>
          </nav>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
