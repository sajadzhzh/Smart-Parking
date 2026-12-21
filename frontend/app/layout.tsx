import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "پارکینگ هوشمند",
  description: "محصول تحقیقات سجاد ژیانجو",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`h-full antialiased`}
      scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
