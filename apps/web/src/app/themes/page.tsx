"use client";

import React, { useState } from "react";
import { Palette, Copy, Check, Sliders, Smartphone, CheckSquare, Sparkles, CopyCheck, ArrowRight } from "lucide-react";

// Curated Premium Theme Presets (Full color palette configuration)
const colorPresets = [
  { 
    id: "slate", 
    name: "Nordic Slate", 
    primary: "#3b82f6", 
    surface: "#09090b", 
    border: "#27272a", 
    text: "#fafafa", 
    textMuted: "#a1a1aa", 
    label: "Clean Corporate" 
  },
  { 
    id: "cyberpunk", 
    name: "Tokyo Cyberpunk", 
    primary: "#f43f5e", 
    surface: "#030712", 
    border: "#1f2937", 
    text: "#f9fafb", 
    textMuted: "#9ca3af", 
    label: "Retro Future" 
  },
  { 
    id: "emerald", 
    name: "Emerald Forest", 
    primary: "#10b981", 
    surface: "#022c22", 
    border: "#064e3b", 
    text: "#ecfdf5", 
    textMuted: "#a7f3d0", 
    label: "Organic Wellness" 
  },
  { 
    id: "terracotta", 
    name: "Cozy Terracotta", 
    primary: "#ea580c", 
    surface: "#fafaf9", 
    border: "#e7e5e4", 
    text: "#1c1917", 
    textMuted: "#78716c", 
    label: "Warm Craft" 
  },
  { 
    id: "violet", 
    name: "Default Indigo", 
    primary: "#6366f1", 
    surface: "#09090b", 
    border: "#27272a", 
    text: "#ffffff", 
    textMuted: "#a1a1aa", 
    label: "Indigo Accent" 
  },
  { 
    id: "royal", 
    name: "Royal Navy", 
    primary: "#3b82f6", 
    surface: "#0f172a", 
    border: "#1e293b", 
    text: "#f8fafc", 
    textMuted: "#94a3b8", 
    label: "Modern Dark" 
  },
  { 
    id: "sakura", 
    name: "Sweet Sakura", 
    primary: "#db2777", 
    surface: "#fff1f2", 
    border: "#fecdd3", 
    text: "#4c0519", 
    textMuted: "#9f1239", 
    label: "Soft Floral" 
  },
  { 
    id: "lavender", 
    name: "Lavender Twilight", 
    primary: "#8b5cf6", 
    surface: "#1e1b4b", 
    border: "#312e81", 
    text: "#e0e7ff", 
    textMuted: "#c7d2fe", 
    label: "Dreamy Purple" 
  }
];

const radiusPresets = [
  { id: "square", name: "Sharp (0px)", sm: 0, md: 0, lg: 0 },
  { id: "rounded", name: "Standard (8px)", sm: 4, md: 8, lg: 12 },
  { id: "pill", name: "Pill (999px)", sm: 12, md: 24, lg: 999 }
];

const spacingPresets = [
  { id: "compact", name: "Compact (4/8px)", xs: 2, sm: 4, md: 8, lg: 12 },
  { id: "comfortable", name: "Comfortable (8/16px)", xs: 4, sm: 8, md: 16, lg: 24 }
];

export default function ThemesPage() {
  const [selectedColor, setSelectedColor] = useState(colorPresets[0]);
  const [selectedRadius, setSelectedRadius] = useState(radiusPresets[1]);
  const [selectedSpacing, setSelectedSpacing] = useState(spacingPresets[1]);
  const [activePlatform, setActivePlatform] = useState<"react-native" | "flutter" | "swiftui" | "kotlin-compose" | "uikit">("react-native");
  const [copied, setCopied] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  // Generate tokens code based on options
  const getTokensCode = () => {
    const hexNoHash = selectedColor.primary.replace("#", "");
    const surfaceHex = selectedColor.surface.replace("#", "");
    const borderHex = selectedColor.border.replace("#", "");
    const textHex = selectedColor.text.replace("#", "");
    const textMutedHex = selectedColor.textMuted.replace("#", "");

    switch (activePlatform) {
      case "flutter":
        return `import 'package:flutter/material.dart';

class Tokens {
  static const colorsPrimary = Color(0xFF${hexNoHash.toUpperCase()});
  static const colorsSurface = Color(0xFF${surfaceHex.toUpperCase()});
  static const colorsBorder = Color(0xFF${borderHex.toUpperCase()});
  static const colorsText = Color(0xFF${textHex.toUpperCase()});
  static const colorsTextMuted = Color(0xFF${textMutedHex.toUpperCase()});

  static const spacingXs = ${selectedSpacing.xs}.0;
  static const spacingSm = ${selectedSpacing.sm}.0;
  static const spacingMd = ${selectedSpacing.md}.0;
  static const spacingLg = ${selectedSpacing.lg}.0;

  static const radiusSm = ${selectedRadius.sm}.0;
  static const radiusMd = ${selectedRadius.md}.0;
  static const radiusLg = ${selectedRadius.lg}.0;
  static const radiusFull = 9999.0;
}`;
      case "swiftui":
        return `import SwiftUI

struct Tokens {
    static let primary = Color(hex: "${selectedColor.primary}")
    static let surface = Color(hex: "${selectedColor.surface}")
    static let border = Color(hex: "${selectedColor.border}")
    static let text = Color(hex: "${selectedColor.text}")
    static let textMuted = Color(hex: "${selectedColor.textMuted}")

    static let spacingXs: CGFloat = ${selectedSpacing.xs}
    static let spacingSm: CGFloat = ${selectedSpacing.sm}
    static let spacingMd: CGFloat = ${selectedSpacing.md}
    static let spacingLg: CGFloat = ${selectedSpacing.lg}

    static let radiusSm: CGFloat = ${selectedRadius.sm}
    static let radiusMd: CGFloat = ${selectedRadius.md}
    static let radiusLg: CGFloat = ${selectedRadius.lg}
    static let radiusFull: CGFloat = 9999
}`;
      case "kotlin-compose":
        return `import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

object Tokens {
    val Primary = Color(0xFF${hexNoHash.toUpperCase()})
    val Surface = Color(0xFF${surfaceHex.toUpperCase()})
    val Border = Color(0xFF${borderHex.toUpperCase()})
    val Text = Color(0xFF${textHex.toUpperCase()})
    val TextMuted = Color(0xFF${textMutedHex.toUpperCase()})

    val SpacingXs = ${selectedSpacing.xs}.dp
    val SpacingSm = ${selectedSpacing.sm}.dp
    val SpacingMd = ${selectedSpacing.md}.dp
    val SpacingLg = ${selectedSpacing.lg}.dp

    val RadiusSm = ${selectedRadius.sm}.dp
    val RadiusMd = ${selectedRadius.md}.dp
    val RadiusLg = ${selectedRadius.lg}.dp
    val RadiusFull = 9999.dp
}`;
      case "uikit":
        return `import UIKit

extension UITokens {
    static let primary = UIColor(hex: "${selectedColor.primary}")
    static let surface = UIColor(hex: "${selectedColor.surface}")
    static let border = UIColor(hex: "${selectedColor.border}")
    static let text = UIColor(hex: "${selectedColor.text}")
    static let textMuted = UIColor(hex: "${selectedColor.textMuted}")

    static let spacingXs: CGFloat = ${selectedSpacing.xs}
    static let spacingSm: CGFloat = ${selectedSpacing.sm}
    static let spacingMd: CGFloat = ${selectedSpacing.md}
    static let spacingLg: CGFloat = ${selectedSpacing.lg}

    static let radiusSm: CGFloat = ${selectedRadius.sm}
    static let radiusMd: CGFloat = ${selectedRadius.md}
    static let radiusLg: CGFloat = ${selectedRadius.lg}
    static let radiusFull: CGFloat = 9999
}`;
      case "react-native":
      default:
        return `export const tokens = {
  colors: {
    primary: '${selectedColor.primary}',
    surface: '${selectedColor.surface}',
    border: '${selectedColor.border}',
    text: '${selectedColor.text}',
    textMuted: '${selectedColor.textMuted}',
  },
  spacing: {
    xs: ${selectedSpacing.xs},
    sm: ${selectedSpacing.sm},
    md: ${selectedSpacing.md},
    lg: ${selectedSpacing.lg},
  },
  radius: {
    sm: ${selectedRadius.sm},
    md: ${selectedRadius.md},
    lg: ${selectedRadius.lg},
    full: 9999,
  }
};`;
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getTokensCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-6 py-10">
      {/* Title Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-650 dark:text-indigo-400">
          <Palette className="h-3.5 w-3.5" />
          <span>Interactive Theme Builder</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
          Theme & Token Customizer
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm sm:text-base max-w-2xl">
          Customize design token parameters on-the-fly, preview the visual system live on native phone UI layouts, and copy framework configuration variables directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Controls (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Preset Color Selection */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 p-5 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-bold text-zinc-800 dark:text-zinc-200">
              <Palette className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
              <span>Palette Presets</span>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {colorPresets.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => setSelectedColor(preset)}
                  className={`flex items-center justify-between rounded-lg border p-3 text-left transition-all cursor-pointer ${
                    selectedColor.id === preset.id
                      ? "border-indigo-600 bg-indigo-50/40 dark:border-indigo-500 dark:bg-indigo-950/20 text-zinc-950 dark:text-zinc-50"
                      : "border-zinc-200 bg-zinc-50/50 text-zinc-500 hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-900 dark:bg-zinc-950/60 dark:text-zinc-400 dark:hover:border-zinc-800 dark:hover:bg-zinc-900/50"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-4.5 w-4.5 rounded-full border border-white/10"
                      style={{ backgroundColor: preset.primary }}
                    />
                    <span className="text-xs font-semibold">{preset.name}</span>
                  </div>
                  <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-mono">{preset.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Border Radius Customizer */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 p-5 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-bold text-zinc-800 dark:text-zinc-200">
              <CheckSquare className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
              <span>Border Corners</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {radiusPresets.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => setSelectedRadius(preset)}
                  className={`rounded-lg border py-2.5 px-2 text-center transition-all cursor-pointer ${
                    selectedRadius.id === preset.id
                      ? "border-indigo-600 bg-indigo-50/40 dark:border-indigo-500 dark:bg-indigo-950/20 text-zinc-950 dark:text-zinc-50"
                      : "border-zinc-200 bg-zinc-50/50 text-zinc-500 hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-900 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-800"
                  }`}
                >
                  <span className="text-xs font-bold block">{preset.name.split(" ")[0]}</span>
                  <span className="text-[9px] text-zinc-400 dark:text-zinc-500 block mt-0.5">{preset.md}px</span>
                </button>
              ))}
            </div>
          </div>

          {/* Spacing customizer */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 p-5 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-sm font-bold text-zinc-800 dark:text-zinc-200">
              <Sliders className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
              <span>Spacing Scaling</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {spacingPresets.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => setSelectedSpacing(preset)}
                  className={`rounded-lg border py-2.5 px-3 text-center transition-all cursor-pointer ${
                    selectedSpacing.id === preset.id
                      ? "border-indigo-600 bg-indigo-50/40 dark:border-indigo-500 dark:bg-indigo-950/20 text-zinc-950 dark:text-zinc-50"
                      : "border-zinc-200 bg-zinc-50/50 text-zinc-500 hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-900 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-800"
                  }`}
                >
                  <span className="text-xs font-bold block">{preset.name.split(" ")[0]}</span>
                  <span className="text-[9px] text-zinc-400 dark:text-zinc-500 block mt-0.5">{preset.md}dp spacing</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Center: Live Device Preview (4 cols) */}
        <div className="lg:col-span-4 flex justify-center">
          <div className="w-full max-w-[340px] rounded-[40px] border-[12px] border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 p-6 shadow-2xl relative overflow-hidden aspect-9/18 transition-colors duration-200 select-none">
            {/* Phone Notch/Island */}
            <div className="absolute top-2 inset-x-0 h-6 bg-zinc-200 dark:bg-zinc-850 flex justify-center items-center z-40">
              <div className="h-4 w-28 bg-zinc-300 dark:bg-black rounded-b-xl flex items-center justify-center">
                <div className="h-1.5 w-10 bg-zinc-400 dark:bg-zinc-850 rounded-full" />
              </div>
            </div>
 
            {/* Simulated Live Viewport */}
            <div 
              className="h-full flex flex-col justify-between pt-6 pb-2 relative z-10 p-4 rounded-[24px] border transition-all duration-300"
              style={{
                backgroundColor: selectedColor.surface,
                borderColor: selectedColor.border,
                color: selectedColor.text
              }}
            >
              {/* Header Title */}
              <div className="flex justify-between items-center border-b pb-3" style={{ borderColor: selectedColor.border }}>
                <span className="text-[10px] font-bold" style={{ color: selectedColor.textMuted }}>THEME PREVIEW</span>
                <Smartphone className="h-3.5 w-3.5" style={{ color: selectedColor.textMuted }} />
              </div>

              {/* Components Body List */}
              <div className="flex-1 py-6 space-y-6 overflow-y-auto scrollbar-none">
                {/* 1. Styled Button */}
                <div className="space-y-2">
                  <span className="text-[9px] font-bold tracking-wider" style={{ color: selectedColor.textMuted }}>BUTTON COMPONENT</span>
                  <button
                    className="w-full text-xs font-bold transition-opacity hover:opacity-90 active:scale-98 cursor-default flex items-center justify-center"
                    style={{
                      backgroundColor: selectedColor.primary,
                      color: selectedColor.id === "sakura" || selectedColor.id === "terracotta" ? "#ffffff" : selectedColor.text,
                      borderRadius: `${selectedRadius.md}px`,
                      padding: `${selectedSpacing.sm}px ${selectedSpacing.md}px`,
                      height: "40px"
                    }}
                  >
                    Interactive Action
                  </button>
                </div>

                {/* 2. Styled Card */}
                <div className="space-y-2">
                  <span className="text-[9px] font-bold tracking-wider" style={{ color: selectedColor.textMuted }}>CARD CONTAINER</span>
                  <div
                    className="border"
                    style={{
                      backgroundColor: `${selectedColor.primary}0a`,
                      borderColor: selectedColor.border,
                      borderRadius: `${selectedRadius.lg}px`,
                      padding: `${selectedSpacing.md}px`
                    }}
                  >
                    <h5 className="text-[11px] font-bold" style={{ color: selectedColor.text }}>System Dashboard</h5>
                    <p className="text-[10px] mt-1 leading-relaxed" style={{ color: selectedColor.textMuted }}>
                      Custom elements rendered using local design tokens. Swap presets dynamically.
                    </p>
                  </div>
                </div>

                {/* 3. Styled Badge & Chips */}
                <div className="space-y-2">
                  <span className="text-[9px] font-bold tracking-wider" style={{ color: selectedColor.textMuted }}>CHIPS & STATUS</span>
                  <div className="flex flex-wrap gap-1.5">
                    <span
                      className="text-[9px] font-bold px-2 py-0.5 border"
                      style={{
                        borderColor: selectedColor.primary,
                        color: selectedColor.primary,
                        borderRadius: `${selectedRadius.sm}px`,
                        padding: `${selectedSpacing.xs}px ${selectedSpacing.sm}px`
                      }}
                    >
                      Active Token
                    </span>
                    <span
                      className="text-[9px] font-bold border"
                      style={{
                        backgroundColor: `${selectedColor.border}40`,
                        borderColor: selectedColor.border,
                        color: selectedColor.textMuted,
                        borderRadius: `${selectedRadius.sm}px`,
                        padding: `${selectedSpacing.xs}px ${selectedSpacing.sm}px`
                      }}
                    >
                      Secondary
                    </span>
                  </div>
                </div>

                {/* 4. Styled Input Field */}
                <div className="space-y-2">
                  <span className="text-[9px] font-bold tracking-wider" style={{ color: selectedColor.textMuted }}>TEXT FIELD</span>
                  <div
                    className="w-full border flex items-center justify-between text-[10px]"
                    style={{
                      backgroundColor: `${selectedColor.border}20`,
                      borderColor: selectedColor.border,
                      color: selectedColor.textMuted,
                      borderRadius: `${selectedRadius.sm}px`,
                      padding: `${selectedSpacing.sm}px`
                    }}
                  >
                    <span>Enter text value...</span>
                    <span className="h-3 w-px animate-pulse" style={{ backgroundColor: selectedColor.textMuted }} />
                  </div>
                </div>
              </div>

              {/* Status Bar info */}
              <div className="border-t pt-3 text-center" style={{ borderColor: selectedColor.border }}>
                <span className="text-[9px] font-mono" style={{ color: selectedColor.textMuted }}>MobileUI Live Viewport</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Compiled Code (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 overflow-hidden flex flex-col shadow-xs">
            {/* Headers Platforms */}
            <div className="flex border-b border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-950/60 p-2 overflow-x-auto gap-1">
              {([
                { id: "react-native", label: "React Native" },
                { id: "flutter", label: "Flutter" },
                { id: "swiftui", label: "SwiftUI" },
                { id: "kotlin-compose", label: "Compose" },
                { id: "uikit", label: "UIKit" }
              ] as const).map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActivePlatform(p.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors shrink-0 cursor-pointer ${
                    activePlatform === p.id
                      ? "bg-zinc-200 text-zinc-950 dark:bg-zinc-800 dark:text-zinc-100"
                      : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-300"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Code Body */}
            <div className="p-4 bg-zinc-50/50 dark:bg-zinc-900/30 font-mono text-[11px] text-zinc-850 dark:text-zinc-300 leading-relaxed overflow-x-auto h-[350px] relative">
              <pre>{getTokensCode()}</pre>
            </div>

            {/* Footer actions */}
            <div className="border-t border-zinc-200 dark:border-zinc-900 p-3 bg-zinc-55/60 dark:bg-zinc-950/90 flex justify-between items-center">
              <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-mono">tokens.{activePlatform === "flutter" ? "dart" : activePlatform === "react-native" ? "ts" : activePlatform === "kotlin-compose" ? "kt" : "swift"}</span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 rounded-lg bg-white border border-zinc-200 hover:bg-zinc-100 text-zinc-800 dark:bg-zinc-900 dark:border-zinc-800 dark:hover:bg-zinc-800 dark:text-zinc-200 px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-95 cursor-pointer shadow-xs"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Tokens</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* NEW: Curated UI Color Palettes Section (Colorplate Library) */}
      <div className="border-t border-zinc-200 dark:border-zinc-900 pt-10 space-y-6">
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-indigo-650 dark:text-indigo-400" />
            Curated UI Colorplates
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            Browse high-fidelity design palette colorplates. Hover and click individual color circles to copy their hex values, or apply/copy the entire token config instantly.
          </p>
        </div>

        {/* Palettes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {colorPresets.map((palette) => (
            <div 
              key={palette.id}
              className={`rounded-2xl border p-5 flex flex-col justify-between bg-white dark:bg-zinc-950 transition-all duration-300 shadow-xs relative overflow-hidden ${
                selectedColor.id === palette.id
                  ? "border-indigo-500 ring-1 ring-indigo-500/20 scale-[1.01]"
                  : "border-zinc-200 dark:border-zinc-900 hover:border-zinc-350 dark:hover:border-zinc-800"
              }`}
            >
              {/* Header Info */}
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-bold text-zinc-900 dark:text-white">{palette.name}</h4>
                    <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-medium font-mono">{palette.label}</span>
                  </div>
                  {selectedColor.id === palette.id && (
                    <span className="rounded-full bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 text-[9px] font-bold px-2 py-0.5">
                      Active Preview
                    </span>
                  )}
                </div>

                {/* Color blocks row */}
                <div className="flex gap-2.5 mt-6 mb-6">
                  {([
                    { hex: palette.primary, name: "Primary" },
                    { hex: palette.surface, name: "Surface" },
                    { hex: palette.border, name: "Border" },
                    { hex: palette.text, name: "Text" },
                    { hex: palette.textMuted, name: "Muted" }
                  ]).map((color, cIdx) => (
                    <div 
                      key={cIdx} 
                      onClick={() => handleCopyHex(color.hex)}
                      className="group/circle relative flex flex-col items-center cursor-pointer"
                      title={`Click to copy ${color.name}: ${color.hex}`}
                    >
                      <div 
                        className="h-8 w-8 rounded-full border border-black/10 transition-transform duration-250 group-hover/circle:scale-110 flex items-center justify-center relative shadow-xs"
                        style={{ backgroundColor: color.hex }}
                      >
                        {copiedHex === color.hex ? (
                          <Check className="h-3 w-3 text-white mix-blend-difference" />
                        ) : (
                          <Copy className="h-3 w-3 text-white opacity-0 group-hover/circle:opacity-75 transition-opacity mix-blend-difference" />
                        )}
                      </div>
                      <span className="text-[8px] font-medium text-zinc-400 dark:text-zinc-500 mt-1.5 font-mono">{color.hex.toUpperCase()}</span>
                      
                      {/* Tooltip */}
                      <span className="absolute -top-7 scale-0 group-hover/circle:scale-100 transition-transform duration-200 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-[8px] font-bold px-1.5 py-0.5 rounded shadow-md pointer-events-none whitespace-nowrap z-50">
                        {copiedHex === color.hex ? "Copied!" : color.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-3 border-t border-zinc-100 dark:border-zinc-900">
                <button
                  onClick={() => setSelectedColor(palette)}
                  className="flex-1 flex items-center justify-center gap-1.5 text-[10.5px] font-bold rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-900/50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 py-1.5 transition-colors cursor-pointer"
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  Preview
                </button>
                <button
                  onClick={() => {
                    setSelectedColor(palette);
                    navigator.clipboard.writeText(getTokensCode());
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="flex-1 flex items-center justify-center gap-1.5 text-[10.5px] font-bold rounded-lg bg-indigo-650 hover:bg-indigo-600 text-white py-1.5 transition-colors cursor-pointer"
                >
                  {copied && selectedColor.id === palette.id ? (
                    <>
                      <CopyCheck className="h-3.5 w-3.5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Code
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
