"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const pathname = usePathname();

  const links = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Destination", path: "/destination" },
    { name: "Contact Us", path: "/contact" },
  ];

  // Load theme once
  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  const toggleTheme = () => {
    if (document.documentElement.classList.contains("dark")) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDark(true);
    }
  };

  return (
    <nav
      className="fixed top-0 z-50 w-full
      bg-white dark:bg-black/20
      border-b border-black/10 dark:border-white/15
      transition-colors duration-300"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <span className="absolute top-1 left-6 w-24 h-24 bg-emerald-500/40 rounded-full blur-2xl animate-[floatFast_4s_ease-in-out_infinite]" />

        <span className="absolute top-3 right-10 w-32 h-32 bg-cyan-400/35 rounded-full blur-3xl animate-[floatFastReverse_4s_ease-in-out_infinite]" />

        <span className="absolute bottom-1 left-1/4 w-20 h-20 bg-purple-500/40 rounded-full blur-2xl animate-[floatFast_4s_ease-in-out_infinite]" />

        <span className="absolute bottom-2 right-1/3 w-28 h-28 bg-pink-500/35 rounded-full blur-3xl animate-[floatFastReverse_4s_ease-in-out_infinite]" />

        <span className="absolute top-1/2 left-1/2 w-16 h-16 bg-yellow-400/30 rounded-full blur-xl animate-[floatFast_4s_ease-in-out_infinite]" />

        <span className="absolute -top-6 right-1/4 w-40 h-40 bg-blue-500/30 rounded-full blur-3xl animate-[spinSlow_2s_linear_infinite]" />
      </div>
      <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="text-xl font-bold text-black dark:text-white">
          Travel<span className="text-emerald-400">Guide</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          {links.map((link) => {
            const isActive = pathname === link.path;
            return (
              <li key={link.path} className="relative">
                <Link
                  href={link.path}
                  className={`transition ${
                    isActive
                      ? "text-emerald-400"
                      : "text-gray-600 dark:text-gray-200 hover:text-emerald-400"
                  }`}
                >
                  {link.name}
                </Link>
                {isActive && (
                  <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-emerald-400 rounded-full"></span>
                )}
              </li>
            );
          })}
        </ul>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-14 h-8 rounded-full
            bg-gray-300 dark:bg-gray-700
            relative transition-colors cursor-pointer"
          >
            <span
              className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white
              flex items-center justify-center text-sm
              transition-all duration-300
              ${dark ? "translate-x-6 rotate-180" : ""}`}
            >
              {dark ? "🌙" : "☀️"}
            </span>
          </button>

          <button className="px-5 py-2 rounded-full bg-emerald-400/20 dark:bg-emerald-300/20 backdrop-blur-md border border-emerald-400/30 dark:text-white text-gray-800 hover:bg-emerald-400/30 hover:border-emerald-400/50 transition cursor-pointer font-medium">
            Explore Now
          </button>
        </div>

        {/* Mobile toggle */}
        <div
          className="md:hidden text-2xl cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`${open ? "block" : "hidden"} md:hidden
        bg-white dark:bg-black border-t border-black/10 dark:border-white/10`}
      >
        <ul className="flex flex-col gap-4 px-6 py-4">
          {links.map((link) => (
            <li key={link.path}>
              <Link
                href={link.path}
                onClick={() => setOpen(false)}
                className="text-gray-700 dark:text-gray-300"
              >
                {link.name}
              </Link>
            </li>
          ))}

          <button
            onClick={toggleTheme}
            className="mt-2 py-2 rounded-full bg-gray-200 dark:bg-gray-700"
          >
            {dark ? "Light Mode ☀️" : "Dark Mode 🌙"}
          </button>
        </ul>
      </div>
    </nav>
  );
}
