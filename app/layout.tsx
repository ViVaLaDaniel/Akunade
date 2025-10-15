import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnimationWrapper from "@/components/AnimationWrapper";
import FloatingActionButton from "@/components/FloatingActionButton";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kinder Bubbe",
  description: "Cozy beach vibes, delicious treats.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className}`}>
        <Header />
        <main>
          <AnimationWrapper>{children}</AnimationWrapper>
        </main>
        <Footer />
        <FloatingActionButton />
      </body>
    </html>
  );
}
