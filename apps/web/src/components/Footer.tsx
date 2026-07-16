import React from "react";
import Link from "next/link";
import { Smartphone } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-950 py-12 text-zinc-500 transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-600/20 text-indigo-650 dark:text-indigo-400">
            <Smartphone className="h-3.5 w-3.5" />
          </div>
          <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-400">MobileUI</span>
          <span className="text-xs text-zinc-400 dark:text-zinc-600">v0.1.0</span>
        </div>
        <p className="text-center text-xs leading-5 text-zinc-500 md:order-1">
          &copy; {new Date().getFullYear()} MobileUI. Fully free, open-source, and licensed under MIT.
        </p>
        <div className="flex gap-6 text-xs text-zinc-600 dark:text-zinc-400">
          <Link href="/" className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">
            Home
          </Link>
          <Link href="/components/button" className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">
            Components
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};
