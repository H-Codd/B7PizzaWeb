import type { Metadata } from "next";
import "./globals.css";
import { Cart } from "@/components/cart/cart";
import { LoginAreaDialog } from "@/components/login-area/login-area-dialog";


export const metadata: Metadata = {
  title: "PizzaWeb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-br"
      style={{ fontFamily: "var(--font-pliant)" }}
      className={"font-pliant h-full antialiased"}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Cart />
        <LoginAreaDialog />
      </body>
    </html>
  );
}
