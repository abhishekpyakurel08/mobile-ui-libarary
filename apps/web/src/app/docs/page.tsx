"use client";

import React from "react";
import Link from "next/link";
import { Terminal, Sparkles, Layers, BookOpen, Cpu, Shield, ArrowRight } from "lucide-react";

export default function DocsPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 gap-12 px-6 py-12">
      {/* Mini sticky docs navigation sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 space-y-8 sticky top-24 self-start">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-455 mb-3">Getting Started</h4>
          <ul className="space-y-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <li>
              <a href="#introduction" className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">Introduction</a>
            </li>
            <li>
              <a href="#shadcn-philosophy" className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">shadcn/ui Philosophy</a>
            </li>
            <li>
              <a href="#installation" className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">Installation</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-455 mb-3">CLI Reference</h4>
          <ul className="space-y-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <li>
              <a href="#cli-init" className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">npx mobileui init</a>
            </li>
            <li>
              <a href="#cli-add" className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">npx mobileui add</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-455 mb-3">Architecture</h4>
          <ul className="space-y-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <li>
              <a href="#design-tokens" className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">Design Tokens</a>
            </li>
            <li>
              <a href="#accessibility" className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">Accessibility (A11y)</a>
            </li>
          </ul>
        </div>
      </aside>

      {/* Main Documentation Area */}
      <main className="flex-1 max-w-3xl space-y-12">
        {/* Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-650 dark:text-indigo-400">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Developer Documentation</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            Getting Started with MobileUI
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 leading-8">
            An open-source registry of copy-paste mobile components designed to match {"shadcn/ui's"} control and developer freedom.
          </p>
        </div>

        <hr className="border-zinc-200 dark:border-zinc-900" />

        {/* Section: Introduction */}
        <section id="introduction" className="space-y-4 scroll-mt-24">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Sparkles className="h-5.5 w-5.5 text-indigo-600 dark:text-indigo-400" />
            Introduction
          </h2>
          <p className="text-zinc-650 dark:text-zinc-400 leading-7">
            MobileUI is **not** an npm package or library that you install as a node dependency. Instead, it is a compilation registry. You pick a component, select your framework target, and copy the source code directly into your codebase.
          </p>
          <p className="text-zinc-650 dark:text-zinc-400 leading-7">
            This approach ensures that you have **100% control** over the components. If you need to make changes to support a custom design pattern or layout, you can edit the files directly without waiting for upstream package releases.
          </p>
        </section>

        {/* Section: shadcn/ui Philosophy */}
        <section id="shadcn-philosophy" className="space-y-4 scroll-mt-24">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Layers className="h-5.5 w-5.5 text-indigo-600 dark:text-indigo-400" />
            shadcn/ui Philosophy on Mobile
          </h2>
          <p className="text-zinc-650 dark:text-zinc-400 leading-7">
            Web developers have fell in love with shadcn/ui due to the lack of dependency locks, performance overheads, and bloated bundles. MobileUI brings this exact mindset to cross-platform mobile apps:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 p-5 space-y-2 shadow-xs">
              <h4 className="text-sm font-bold text-zinc-900 dark:text-white">No bloated node_modules</h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-5">
                Keep your native app light. Components only require standard core packages (like `react-native`, {"Flutter's"} `material.dart`, or SwiftUI).
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 p-5 space-y-2 shadow-xs">
              <h4 className="text-sm font-bold text-zinc-900 dark:text-white font-mono">You Own the Code</h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-5">
                The generated code becomes a native part of your project. Edit structures, behaviors, and layout styles immediately.
              </p>
            </div>
          </div>
        </section>

        {/* Section: Installation */}
        <section id="installation" className="space-y-4 scroll-mt-24">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Terminal className="h-5.5 w-5.5 text-indigo-600 dark:text-indigo-400" />
            Installation
          </h2>
          <p className="text-zinc-650 dark:text-zinc-400 leading-7">
            The easiest way to initialize MobileUI is using our interactive CLI engine. Start by running the initialization workflow at the root of your mobile workspace:
          </p>
          <div className="rounded-lg bg-zinc-50 dark:bg-zinc-900 px-4 py-3 font-mono text-sm text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 shadow-xs">
            npx mobileui init
          </div>
        </section>

        {/* Section: CLI - npx mobileui init */}
        <section id="cli-init" className="space-y-4 scroll-mt-24 pl-4 border-l border-zinc-200 dark:border-zinc-900">
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white">npx mobileui init</h3>
          <p className="text-zinc-650 dark:text-zinc-400 leading-7">
            The `init` command analyzes your project to detect the active framework (React Native, Flutter, etc.), prompts you for folder layout choices, writes `mobileui.config.json`, and installs your platform-specific style tokens.
          </p>
        </section>

        {/* Section: CLI - npx mobileui add */}
        <section id="cli-add" className="space-y-4 scroll-mt-24 pl-4 border-l border-zinc-200 dark:border-zinc-900">
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white">npx mobileui add [component]</h3>
          <p className="text-zinc-650 dark:text-zinc-400 leading-7">
            Downloads a component from the registry database and places it inside the configured components directory.
          </p>
          <div className="rounded-lg bg-zinc-50 dark:bg-zinc-900 px-4 py-3 font-mono text-sm text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 shadow-xs">
            npx mobileui add button
          </div>
        </section>

        {/* Section: Design Tokens */}
        <section id="design-tokens" className="space-y-4 scroll-mt-24">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Cpu className="h-5.5 w-5.5 text-indigo-600 dark:text-indigo-400" />
            Design Tokens & Styling
          </h2>
          <p className="text-zinc-650 dark:text-zinc-400 leading-7">
            Instead of hardcoding colors and layout details inside components, MobileUI generates a local theme tokens file (e.g. `tokens.ts`, `tokens.dart`, or `Tokens.swift`).
          </p>
          <p className="text-zinc-650 dark:text-zinc-400 leading-7">
            All code blocks reference these variables, giving you a centralized way to update themes (like swapping dark/light colors, customizing border corners, and adjusting default padding) instantly across your entire screen layouts.
          </p>
        </section>

        {/* Section: Accessibility */}
        <section id="accessibility" className="space-y-4 scroll-mt-24">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Shield className="h-5.5 w-5.5 text-indigo-600 dark:text-indigo-400" />
            Accessibility-First Targets
          </h2>
          <p className="text-zinc-650 dark:text-zinc-400 leading-7">
            MobileUI is built from the ground up for high accessibility metrics. Every component contains predefined native semantic tags:
          </p>
          <ul className="list-disc list-inside space-y-2 text-zinc-650 dark:text-zinc-400 pl-4 text-sm leading-6">
            <li>Interactive items have minimum touch boundaries matching **iOS (44x44pt)** and **Android (48x48dp)** guidelines.</li>
            <li>Role mappings map cleanly to screen readers (VoiceOver/TalkBack).</li>
            <li>Contrast ratios are kept high according to WCAG contrast standards.</li>
          </ul>
        </section>

        <hr className="border-zinc-200 dark:border-zinc-900" />

        {/* CTA link to component library */}
        <div className="flex items-center justify-between rounded-2xl border border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 p-6 shadow-xs">
          <div>
            <h4 className="text-sm font-bold text-zinc-900 dark:text-white">Ready to copy components?</h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Explore all 42 components, interactive simulations, and native code previews.</p>
          </div>
          <Link
            href="/components/button"
            className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors"
          >
            Go to Components
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </main>
    </div>
  );
}
