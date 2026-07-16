"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Terminal, Code, Sparkles, Layers, Accessibility, Check, Copy } from "lucide-react";

export default function Home() {
  const [selectedFw, setSelectedFw] = useState<"react-native" | "flutter" | "swiftui" | "kotlin-compose" | "uikit">("react-native");
  const [copied, setCopied] = useState(false);

  const showcaseSnippets = {
    "react-native": {
      lang: "tsx",
      filename: "Button.tsx",
      code: `import React from 'react';\nimport { StyleSheet, Text, TouchableOpacity } from 'react-native';\nimport { tokens } from './tokens';\n\nexport const Button = ({ label, onPress }) => (\n  <TouchableOpacity style={styles.btn} onPress={onPress}>\n    <Text style={styles.text}>{label}</Text>\n  </TouchableOpacity>\n);\n\nconst styles = StyleSheet.create({\n  btn: {\n    backgroundColor: tokens.colors.primary,\n    padding: tokens.spacing.md,\n    borderRadius: tokens.radius.md,\n  },\n  text: { color: '#fff', fontWeight: '600' }\n});`
    },
    "flutter": {
      lang: "dart",
      filename: "button.dart",
      code: `import 'package:flutter/material.dart';\nimport 'tokens.dart';\n\nclass Button extends StatelessWidget {\n  final String label;\n  final VoidCallback onPress;\n\n  const Button({required this.label, required this.onPress});\n\n  @override\n  Widget build(BuildContext context) {\n    return ElevatedButton(\n      style: ElevatedButton.styleFrom(\n        backgroundColor: Tokens.colorsPrimary,\n        padding: const EdgeInsets.symmetric(vertical: Tokens.spacingMd),\n      ),\n      onPressed: onPress,\n      child: Text(label),\n    );\n  }\n}`
    },
    "swiftui": {
      lang: "swift",
      filename: "ButtonView.swift",
      code: `import SwiftUI\n\nstruct ButtonView: View {\n    let label: String\n    let action: () -> Void\n\n    var body: some View {\n        Button(action: action) {\n            Text(label)\n                .font(.body)\n                .padding()\n                .background(Tokens.primary)\n                .foregroundColor(.white)\n                .cornerRadius(Tokens.radiusMd)\n        }\n    }\n}`
    },
    "kotlin-compose": {
      lang: "kotlin",
      filename: "Button.kt",
      code: `package dev.mobileui.components\n\nimport androidx.compose.material3.Button\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Modifier\n\n@Composable\nfun ButtonComponent(label: String, onClick: () -> Void) {\n    Button(\n        onClick = onClick,\n        shape = RoundedCornerShape(Tokens.RadiusMd)\n    ) {\n        Text(text = label, color = Tokens.Text)\n    }\n}`
    },
    "uikit": {
      lang: "swift",
      filename: "UIButton.swift",
      code: `import UIKit\n\nclass UIButtonSubclass: UIButton {\n    func configure(label: String) {\n        setTitle(label, for: .normal)\n        setTitleColor(.white, for: .normal)\n        backgroundColor = UITokens.primary\n        layer.cornerRadius = UITokens.radiusMd\n        contentEdgeInsets = UIEdgeInsets(top: 10, left: 16, bottom: 10, right: 16)\n    }\n}`
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative isolate overflow-hidden bg-background text-foreground min-h-screen transition-colors duration-200">
      {/* Dynamic Grid Mesh Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-color)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_75%,transparent_100%)] -z-10 opacity-70" />

      {/* Background Gradients */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <div
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-violet-600/30 to-indigo-600/30 opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>

      {/* Hero Section */}
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 sm:pt-32 lg:px-8 lg:py-40">
        <div className="mx-auto max-w-3xl text-center flex flex-col items-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 backdrop-blur-md mb-6 animate-pulse">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Fully Public & 100% Free Copy-Paste Components</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-6xl bg-gradient-to-b from-zinc-900 via-zinc-800 to-zinc-700 dark:from-white dark:via-zinc-100 dark:to-zinc-400 bg-clip-text text-transparent">
            The shadcn/ui for <span className="bg-gradient-to-r from-violet-500 via-indigo-500 to-indigo-600 dark:from-violet-400 dark:via-indigo-400 dark:to-indigo-500 bg-clip-text text-transparent">Mobile Developers</span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-zinc-650 dark:text-zinc-400 max-w-2xl">
            A framework-agnostic component registry for mobile apps. Select your target framework, copy source code directly into your files, and customize styles with design tokens.
          </p>

          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/components/button"
              className="group flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:bg-indigo-500 hover:shadow-indigo-600/30 active:scale-95"
            >
              Browse Components
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#cli"
              className="text-base font-semibold leading-6 text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white transition-colors"
            >
              Learn the CLI <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Interactive Showcase Section */}
        <div className="mx-auto mt-24 max-w-5xl border border-zinc-200 dark:border-zinc-900 bg-zinc-50/60 dark:bg-zinc-950/60 rounded-3xl p-8 backdrop-blur-xl shadow-2xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900">
            <div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <Code className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                Dynamic Registry Preview
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Select your platform to view the compiled copy-paste output.</p>
            </div>
            
            {/* Framework Switcher tabs */}
            <div className="flex flex-wrap gap-1.5 bg-zinc-150/60 dark:bg-zinc-900/60 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800">
              {(["react-native", "flutter", "swiftui", "kotlin-compose", "uikit"] as const).map((fw) => (
                <button
                  key={fw}
                  onClick={() => setSelectedFw(fw)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    selectedFw === fw
                      ? "bg-indigo-600 text-white shadow"
                      : "text-zinc-550 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                >
                  {fw.replace("-", " ")}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* File Info & Code block */}
            <div className="lg:col-span-8 flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 overflow-hidden min-h-[360px]">
              <div className="flex items-center justify-between px-4 py-3 bg-zinc-100/40 dark:bg-zinc-900/40 border-b border-zinc-200 dark:border-zinc-900">
                <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-semibold">{showcaseSnippets[selectedFw].filename}</span>
                <button
                  onClick={() => handleCopy(showcaseSnippets[selectedFw].code)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Code
                    </>
                  )}
                </button>
              </div>
              <div className="flex-1 p-6 font-mono text-xs text-zinc-750 dark:text-zinc-350 overflow-x-auto leading-5 bg-zinc-50/80 dark:bg-zinc-950/80">
                <pre>{showcaseSnippets[selectedFw].code}</pre>
              </div>
            </div>

            {/* Design Tokens Explainer */}
            <div className="lg:col-span-4 rounded-2xl border border-zinc-200 dark:border-zinc-900 bg-zinc-50/40 dark:bg-zinc-950/40 p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="rounded bg-indigo-650/10 dark:bg-indigo-600/10 px-2 py-0.5 text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                  Design Tokens
                </span>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white">Centralized Styling</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-5">
                  All components use local reference tokens instead of hardcoded hex values. Swap your colors, font weights, and border corners in one file to reskin the entire app.
                </p>
              </div>
              
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 p-4 space-y-3">
                <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-bold uppercase block">Token Variable</span>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-indigo-650 dark:text-indigo-300">primaryColor</span>
                  <span className="text-zinc-450 dark:text-zinc-500">#6366f1</span>
                </div>
                <div className="h-px bg-zinc-200 dark:bg-zinc-900" />
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-indigo-650 dark:text-indigo-300">borderRadius</span>
                  <span className="text-zinc-450 dark:text-zinc-500">8.0 dp / pt</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive CLI Widget */}
        <div id="cli" className="mx-auto mt-24 max-w-4xl">
          <div className="relative rounded-2xl border border-zinc-200 dark:border-zinc-850 bg-zinc-100/40 dark:bg-zinc-900/40 p-1.5 backdrop-blur-lg shadow-2xl">
            {/* Window bar */}
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-rose-500/70" />
                <div className="h-3 w-3 rounded-full bg-amber-500/70" />
                <div className="h-3 w-3 rounded-full bg-emerald-500/70" />
              </div>
              <div className="flex items-center gap-1.5 text-xs text-zinc-450 dark:text-zinc-500">
                <Terminal className="h-3.5 w-3.5" />
                <span>bash — npx mobileui</span>
              </div>
              <div className="w-12" />
            </div>

            {/* Terminal contents */}
            <div className="overflow-x-auto p-6 font-mono text-sm text-zinc-700 dark:text-zinc-300 leading-6 bg-zinc-50/80 dark:bg-zinc-950/80 rounded-b-xl">
              <div className="flex items-center gap-2 text-zinc-450 dark:text-zinc-500">
                <span>$</span>
                <span className="text-zinc-800 dark:text-zinc-200">npx mobileui init</span>
              </div>
              <div className="text-indigo-650 dark:text-indigo-400 mt-1">✔ Detected project framework: <span className="font-semibold text-zinc-900 dark:text-white">React Native</span></div>
              <div className="text-zinc-500 dark:text-zinc-400">✔ Created mobileui.config.json</div>
              <div className="text-zinc-500 dark:text-zinc-400">✔ Saved spacing and colors tokens to src/components/tokens.ts</div>
              
              <div className="flex items-center gap-2 text-zinc-450 dark:text-zinc-500 mt-4">
                <span>$</span>
                <span className="text-zinc-800 dark:text-zinc-200">npx mobileui add button</span>
              </div>
              <div className="text-emerald-600 dark:text-emerald-400 mt-1">✔ Downloading button component...</div>
              <div className="text-zinc-500 dark:text-zinc-400">✔ Wrote src/components/Button.tsx</div>
              <div className="text-zinc-450 dark:text-zinc-500 mt-2">Ready to use:</div>
              <div className="text-zinc-650 dark:text-zinc-450 bg-zinc-100/60 dark:bg-zinc-900/60 p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 mt-1.5 overflow-x-auto text-xs">
                <span className="text-violet-650 dark:text-violet-400">import</span> {"{"} Button {"}"} <span className="text-violet-650 dark:text-violet-400">from</span> <span className="text-emerald-600 dark:text-emerald-400">&apos;./components/Button&apos;</span>;<br />
                <br />
                <span className="text-zinc-450 dark:text-zinc-500">{"// inside your Screen component:"}</span><br />
                &lt;<span className="text-indigo-600 dark:text-indigo-400">Button</span> label=<span className="text-emerald-600 dark:text-emerald-400">&quot;Get Started&quot;</span> onPress={"{"}() =&gt; console.log(<span className="text-emerald-400">&apos;Pressed!&apos;</span>){"}"} /&gt;
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-32">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-indigo-650 dark:text-indigo-500">Fast development</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            Why developers choose copy-paste UI
          </p>
          <p className="mt-6 text-lg leading-8 text-zinc-650 dark:text-zinc-400">
            Get code templates directly into your source folder. No bloated node_modules packages, no abstraction black-boxes, no version mismatch issues.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 p-8 shadow-md">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-zinc-900 dark:text-white">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600/10 text-indigo-600 dark:text-indigo-400">
                  <Code className="h-6 w-6" />
                </div>
                You Own The Code
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-zinc-550 dark:text-zinc-400">
                <p className="flex-auto">
                  Copy components directly. Edit them whenever you want to match your unique design system. Delete MobileUI later if you want; the code stays yours.
                </p>
              </dd>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 p-8 shadow-md">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-zinc-900 dark:text-white">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600/10 text-indigo-600 dark:text-indigo-400">
                  <Layers className="h-6 w-6" />
                </div>
                Framework-Agnostic Tokens
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-zinc-555 dark:text-zinc-400">
                <p className="flex-auto">
                  Standardized token configuration for spacing, border radii, colors, and typography styles. Reskin the whole app across platforms by updating one file.
                </p>
              </dd>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 p-8 shadow-md">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-zinc-900 dark:text-white">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600/10 text-indigo-600 dark:text-indigo-400">
                  <Accessibility className="h-6 w-6" />
                </div>
                Accessibility Baked In
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-zinc-555 dark:text-zinc-400">
                <p className="flex-auto">
                  Built to meet accessibility guidelines: minimum touch target of 44x44 for touch interaction, correct screen reader labels, and strong color contrast.
                </p>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Decorative Gradient Ellipse */}
      <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
        <div
          className="relative left-[calc(50%+3rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 bg-gradient-to-tr from-indigo-500 to-violet-600 opacity-15 sm:left-[calc(50%+36rem)] sm:w-[72rem]"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>
    </div>
  );
}
