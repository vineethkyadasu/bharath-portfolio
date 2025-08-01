"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const Header = () => {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const currentDark = localStorage.theme === "dark" || (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches);
    html.classList.toggle("dark", currentDark);
    setIsDark(currentDark);
  }, []);

  const toggleDarkMode = () => {
    const html = document.documentElement;
    html.classList.toggle("dark");
    const newMode = html.classList.contains("dark");
    localStorage.theme = newMode ? "dark" : "light";
    setIsDark(newMode);
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="py-4 px-6 shadow-md bg-white dark:bg-zinc-900 sticky top-0 z-50">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Visual Creator</h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-4 items-center">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`hover:underline ${
                pathname === href ? "font-semibold text-blue-600 underline" : ""
              }`}
            >
              {label}
            </Link>
          ))}
          <button
            onClick={toggleDarkMode}
            className="text-sm border px-2 py-1 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            {isDark ? "🌙" : "☀️"}
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center space-x-2">
          <button
            onClick={toggleDarkMode}
            className="text-sm border px-2 py-1 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            {isDark ? "🌙" : "☀️"}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-sm border px-2 py-1 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {menuOpen && (
        <div className="mt-2 md:hidden flex flex-col space-y-2">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`block px-2 py-1 hover:underline ${
                pathname === href ? "font-semibold text-blue-600 underline" : ""
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;