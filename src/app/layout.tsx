import "./globals.css";
import { Inter } from "next/font/google";
import Header from "@/components/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Visual Creator | Video Editor Portfolio",
  description: "Portfolio of a creative video editor using CapCut and Alight Motion.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-white dark:bg-zinc-900 text-black dark:text-white`}>
        <Header />
        <main>{children}</main>

        <footer className="text-center py-6 px-4 mt-10 border-t dark:border-zinc-800 text-sm sm:text-base">
          <p className="max-w-screen-md mx-auto">
            &copy; {new Date().getFullYear()} Visual Creator. All rights reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}