"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { registry } from "@/registry/registry";
import { Search, Type, Settings, Layers, Box, Compass, Monitor } from "lucide-react";

export default function ComponentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Read active platform from search parameter, default to react-native
  const activePlatform = searchParams.get("platform") || "react-native";
  const [searchQuery, setSearchQuery] = useState("");

  const frameworks = [
    { name: "React Native", slug: "react-native" },
    { name: "Flutter", slug: "flutter" },
    { name: "SwiftUI", slug: "swiftui" },
    { name: "Kotlin/Compose", slug: "kotlin-compose" },
    { name: "UIKit", slug: "uikit" },
  ];

  const handlePlatformChange = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("platform", slug);
    router.push(`${pathname}?${params.toString()}`);
  };

  // Group components by category
  const filteredComponents = registry.filter((comp) =>
    comp.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = [
    { id: "core", label: "Core Components", icon: Box },
    { id: "composite", label: "Composite Components", icon: Layers },
    { id: "domain", label: "Domain Components", icon: Compass },
    { id: "screen", label: "Full Screens", icon: Monitor },
  ];

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-stretch px-6 md:flex-row md:gap-8 py-8">
      {/* Sidebar Navigation */}
      <aside className="w-full shrink-0 md:w-68 border-b border-zinc-900 pb-6 md:border-b-0 md:border-r md:border-zinc-900 md:pb-0 md:pr-8">
        {/* Framework Selector */}
        <div className="mb-6">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Target Platform
          </label>
          <div className="mt-2 flex flex-col gap-1.5">
            {frameworks.map((fw) => (
              <button
                key={fw.slug}
                onClick={() => handlePlatformChange(fw.slug)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                  fw.slug === activePlatform
                    ? "bg-indigo-600/15 text-indigo-400 border border-indigo-500/20"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-50 border border-transparent"
                }`}
              >
                <span>{fw.name}</span>
              </button>
            ))}
          </div>
        </div>

        <hr className="my-5 border-zinc-900" />

        {/* Live Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search components..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 rounded-lg border border-zinc-800 bg-zinc-900/40 pl-9 pr-4 text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        {/* Sidebar Sections */}
        <div className="space-y-6 max-h-[500px] md:max-h-[600px] overflow-y-auto pr-2 scrollbar-thin">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 flex items-center gap-1.5 mb-2.5">
              <Settings className="h-3.5 w-3.5" />
              Theme Setup
            </h3>
            <ul className="space-y-1">
              <li>
                <Link
                  href={`/components/tokens?platform=${activePlatform}`}
                  className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    pathname === "/components/tokens"
                      ? "bg-zinc-900 text-white font-semibold"
                      : "text-zinc-400 hover:bg-zinc-900/50 hover:text-zinc-200"
                  }`}
                >
                  <Type className="h-4 w-4 shrink-0" />
                  tokens (Design tokens)
                </Link>
              </li>
            </ul>
          </div>

          {categories.map((cat) => {
            const compsInCat = filteredComponents.filter((c) => c.category === cat.id);
            if (compsInCat.length === 0) return null;
            const Icon = cat.icon;

            return (
              <div key={cat.id}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 flex items-center gap-1.5 mb-2.5">
                  <Icon className="h-3.5 w-3.5" />
                  {cat.label}
                </h3>
                <ul className="space-y-1">
                  {compsInCat.map((item) => {
                    const href = `/components/${item.name}?platform=${activePlatform}`;
                    const isActive = pathname === `/components/${item.name}`;
                    return (
                      <li key={item.name}>
                        <Link
                          href={href}
                          className={`flex items-center justify-between rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                            isActive
                              ? "bg-zinc-900 text-white font-semibold"
                              : "text-zinc-400 hover:bg-zinc-900/50 hover:text-zinc-200"
                          }`}
                        >
                          <span className="capitalize">{item.name.replace("-", " ")}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 md:pl-4 mt-8 md:mt-0">{children}</main>
    </div>
  );
}
