import React from "react";
import Link from "next/link";
import { Smartphone, Menu, BookOpen, Palette, LayoutGrid } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/70 dark:border-zinc-800/80 dark:bg-zinc-950/70 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-90">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 shadow-lg shadow-indigo-500/25">
              <Smartphone className="h-5 w-5 text-white" />
            </div>
            <span className="bg-gradient-to-r from-zinc-900 via-zinc-850 to-zinc-700 dark:from-zinc-50 dark:via-zinc-100 dark:to-zinc-300 bg-clip-text text-xl font-bold tracking-tight text-transparent">
              Mobile<span className="text-indigo-500">UI</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-500 dark:text-zinc-400">
            <Link href="/components/button" className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50 flex items-center gap-1.5">
              <LayoutGrid className="h-4 w-4" />
              Components
            </Link>
            <span className="h-4 w-px bg-zinc-200 dark:bg-zinc-800"></span>
            <Link href="/docs" className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50 flex items-center gap-1.5">
              <BookOpen className="h-4 w-4" />
              Docs
            </Link>
            <span className="h-4 w-px bg-zinc-200 dark:bg-zinc-800"></span>
            <Link href="/themes" className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50 flex items-center gap-1.5">
              <Palette className="h-4 w-4" />
              Themes
            </Link>
            <span className="h-4 w-px bg-zinc-200 dark:bg-zinc-800"></span>
            <Link href="/templates" className="transition-colors hover:text-zinc-950 dark:hover:text-zinc-50 flex items-center gap-1.5">
              <Smartphone className="h-4 w-4" />
              Templates
            </Link>
          </nav>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <ThemeToggle />



          <Link
            href="/components/button"
            className="flex h-9 items-center justify-center rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white shadow-lg shadow-indigo-600/15 transition-all hover:bg-indigo-500 hover:shadow-indigo-600/25 active:scale-95"
          >
            Browse UI
          </Link>

          <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100/50 text-zinc-500 hover:bg-zinc-200 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 md:hidden">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
