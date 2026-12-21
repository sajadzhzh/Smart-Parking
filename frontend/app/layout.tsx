import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/SideBar/sideBar";
import Header from "@/components/Header/Header";

export const metadata: Metadata = {
  title: "پارکینگ هوشمند",
  description: "محصول تحقیقات سجاد ژیانجو",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" scroll-behavior="smooth">
      <body>
        <Sidebar />

        <main className="main-content">
          <Header />
          {children}
        </main>
      </body>
    </html>
  );
}
