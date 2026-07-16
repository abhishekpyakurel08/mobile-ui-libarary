"use client";

import React, { useState } from "react";
import { useParams, notFound, useSearchParams } from "next/navigation";
import { registry, tokenCodes } from "@/registry/registry";
import { Copy, Check, Terminal, Keyboard, Sparkles, Sliders, Star, User, AlertCircle, X, ChevronRight, Bell, Eye, EyeOff, Mail, Home, Trash2, Settings, Calendar, MapPin, Shield, Volume2, Filter, Search } from "lucide-react";

export default function ComponentPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const name = params?.name as string;

  // Read active platform from search parameter, default to react-native
  const activePlatform = searchParams.get("platform") || "react-native";

  // Tabs / Clipboard states
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");
  const [copiedText, setCopiedText] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);

  // General Simulation states
  const [deviceLogs, setDeviceLogs] = useState<string[]>([]);
  
  // Stateful component preview states
  const [switchOn, setSwitchOn] = useState(false);
  const [checked, setChecked] = useState(false);
  const [selectedRadio, setSelectedRadio] = useState("option1");
  const [selectedChip, setSelectedChip] = useState("active");
  const [rating, setRating] = useState(4);
  const [sliderVal, setSliderVal] = useState(60);
  const [stepperStep, setStepperStep] = useState(1);
  const [segmentedIndex, setSegmentedIndex] = useState(0);
  
  // Overlays
  const [modalOpen, setModalOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  
  // Inputs
  const [inputValue, setInputValue] = useState("");
  const [inputError, setInputError] = useState(false);
  const [inputDisabled, setInputDisabled] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const [loginPassVisible, setLoginPassVisible] = useState(false);

  const copyToClipboard = (text: string, type: "code" | "cli") => {
    navigator.clipboard.writeText(text);
    if (type === "code") {
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } else {
      setCopiedCli(true);
      setTimeout(() => setCopiedCli(false), 2000);
    }
  };

  const addLog = (msg: string) => {
    setDeviceLogs((prev) => [...prev.slice(-3), `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const getPlatformLabel = (slug: string) => {
    switch (slug) {
      case "flutter": return "Flutter";
      case "swiftui": return "SwiftUI";
      case "kotlin-compose": return "Kotlin/Compose";
      case "uikit": return "UIKit";
      case "react-native":
      default: return "React Native";
    }
  };

  const getPlatformCliCommand = (compName: string, slug: string) => {
    if (slug === "react-native") {
      return `npx mobileui add ${compName}`;
    }
    return `npx mobileui add ${compName} --platform=${slug}`;
  };

  // 1. Handle design tokens special page
  if (name === "tokens") {
    const activeTokenCode = tokenCodes[activePlatform] || tokenCodes["react-native"];
    const tokenFilename = activePlatform === "flutter" ? "tokens.dart" 
                        : activePlatform === "swiftui" ? "tokens.swift"
                        : activePlatform === "kotlin-compose" ? "Tokens.kt"
                        : activePlatform === "uikit" ? "UITokens.swift"
                        : "tokens.ts";
    
    const cliCommand = "npx mobileui init";
    return (
      <div className="space-y-8 animate-fadeIn">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded bg-indigo-500/10 px-2.5 py-1 text-xs font-semibold text-indigo-650 dark:text-indigo-400">
              Design System
            </span>
            <span className="h-4 w-px bg-zinc-200 dark:bg-zinc-800"></span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400 font-semibold">{getPlatformLabel(activePlatform)}</span>
          </div>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            Design Tokens (<code className="text-indigo-650 dark:text-indigo-400 text-2xl font-mono">{tokenFilename}</code>)
          </h1>
          <p className="mt-2 text-base text-zinc-550 dark:text-zinc-400">
            {"The single source of truth for your mobile application's design system. Modifying variables here refreshes components across the app."}
          </p>
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-950 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-zinc-850 dark:text-white flex items-center gap-2">
            <Terminal className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            Initialization CLI
          </h2>
          <div className="flex items-center justify-between rounded-lg bg-zinc-100 dark:bg-zinc-900 px-4 py-3 font-mono text-sm text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800">
            <span>{cliCommand}</span>
            <button
              onClick={() => copyToClipboard(cliCommand, "cli")}
              className="text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-50 transition-colors cursor-pointer"
            >
              {copiedCli ? <Check className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-zinc-850 dark:text-white">Source Code ({tokenFilename})</h3>
            <button
              onClick={() => copyToClipboard(activeTokenCode, "code")}
              className="flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer"
            >
              {copiedText ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy {tokenFilename}
                </>
              )}
            </button>
          </div>
          <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-350 leading-5">
            <pre className="max-h-[500px] overflow-y-auto pr-4">
              {activeTokenCode.split("\n").map((line: string, i: number) => (
                <div key={i} className="table-row">
                  <span className="table-cell pr-4 text-right text-zinc-400 dark:text-zinc-700 select-none w-8">{i + 1}</span>
                  <span className="table-cell">{line}</span>
                </div>
              ))}
            </pre>
          </div>
        </div>
      </div>
    );
  }

  // 2. Fetch component metadata
  const component = registry.find((c) => c.name === name);
  if (!component) {
    return notFound();
  }

  const currentFw = component.frameworks[activePlatform] || component.frameworks["react-native"];
  const currentFile = currentFw.files[0];
  const cliCommand = getPlatformCliCommand(component.name, activePlatform);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Info */}
      <div>
        <div className="flex items-center gap-2">
          <span className="rounded bg-indigo-500/10 px-2.5 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase">
            {component.category}
          </span>
          <span className="h-4 w-px bg-zinc-200 dark:bg-zinc-800"></span>
          <span className="text-xs text-indigo-650 dark:text-indigo-400 font-semibold">{getPlatformLabel(activePlatform)} Source Code</span>
        </div>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl capitalize">
          {component.name.replace("-", " ")}
        </h1>
        <p className="mt-2 text-base text-zinc-550 dark:text-zinc-400">{component.description}</p>
      </div>

      {/* Tabs Menu */}
      <div className="flex border-b border-zinc-200 dark:border-zinc-900">
        <button
          onClick={() => setActiveTab("preview")}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
            activeTab === "preview"
              ? "border-indigo-650 text-indigo-600 dark:border-indigo-500 dark:text-indigo-400 font-semibold"
              : "border-transparent text-zinc-400 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
          }`}
        >
          Interactive Preview
        </button>
        <button
          onClick={() => setActiveTab("code")}
          className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
            activeTab === "code"
              ? "border-indigo-650 text-indigo-600 dark:border-indigo-500 dark:text-indigo-400 font-semibold"
              : "border-transparent text-zinc-400 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
          }`}
        >
          Code View
        </button>
      </div>

      {/* Tab Panels */}
      {activeTab === "preview" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Phone Frame Simulator */}
          <div className="lg:col-span-6 flex justify-center bg-zinc-100/40 dark:bg-zinc-950/40 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-900 backdrop-blur-md">
            <div className="relative mx-auto h-[600px] w-[300px] shrink-0 rounded-[40px] border-[12px] border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 shadow-2xl overflow-hidden flex flex-col select-none transition-colors duration-200">
              
              {/* Notch */}
              <div className="absolute top-0 inset-x-0 h-6 bg-zinc-200 dark:bg-zinc-850 flex justify-center items-center z-40">
                <div className="h-4 w-28 bg-zinc-300 dark:bg-black rounded-b-xl flex items-center justify-center">
                  <div className="h-1.5 w-10 bg-zinc-450 dark:bg-zinc-800 rounded-full" />
                  <div className="ml-2 h-2 w-2 bg-indigo-500 dark:bg-indigo-900 rounded-full" />
                </div>
              </div>

              {/* Status bar */}
              <div className="h-10 pt-6 px-6 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400 font-medium select-none z-30">
                <span>9:41</span>
                <div className="flex items-center gap-1.5">
                  <span>5G</span>
                  <div className="h-3 w-5 border border-zinc-400 dark:border-zinc-500 rounded-sm p-0.5 flex items-center">
                    <div className="h-full w-full bg-emerald-500 rounded-[1px]" />
                  </div>
                </div>
              </div>

              {/* Screen Content */}
              <div className="flex-1 bg-white dark:bg-zinc-950 p-5 flex flex-col justify-between overflow-y-auto text-zinc-900 dark:text-zinc-100 relative transition-colors duration-200">
                <div className="space-y-4 pt-2 flex-1">
                  
                  {/* Dynamic Simulation based on component name */}

                  {/* Core: Button */}
                  {name === "button" && (
                    <div className="space-y-3">
                      <button onClick={() => addLog("Clicked Primary Button")} className="w-full h-10 rounded-xl bg-indigo-600 text-xs font-bold text-white flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md shadow-indigo-600/20 cursor-pointer">
                        <Sparkles className="h-4 w-4" /> Primary Action
                      </button>
                      <button onClick={() => addLog("Clicked Secondary Button")} className="w-full h-10 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-bold text-zinc-800 dark:text-zinc-200 flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer">
                        <Settings className="h-4 w-4 text-zinc-500 dark:text-zinc-400" /> Settings Configuration
                      </button>
                      <button onClick={() => addLog("Clicked Destructive Button")} className="w-full h-10 rounded-xl bg-red-600 text-xs font-bold text-white flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md shadow-red-600/20 cursor-pointer">
                        <Trash2 className="h-4 w-4" /> Delete Database
                      </button>
                      <button onClick={() => addLog("Clicked Ghost Button")} className="w-full h-10 rounded-xl bg-transparent text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center justify-center gap-2 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 active:scale-95 transition-all cursor-pointer">
                        <span>Continue</span> <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  {/* Core: Input */}
                  {name === "input" && (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-extrabold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">Email Address</label>
                        <div className="relative">
                          <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => { setInputValue(e.target.value); addLog(`Typed: ${e.target.value}`); }}
                            disabled={inputDisabled}
                            placeholder="name@example.com"
                            className={`w-full h-10 border rounded-xl pl-9 pr-3 text-xs bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-150 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all ${
                              inputError ? "border-red-500 focus:ring-red-500/20 focus:border-red-500 text-red-600 dark:text-red-400" : "border-zinc-200 dark:border-zinc-800"
                            } ${inputDisabled ? "bg-zinc-200 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-500 cursor-not-allowed" : ""}`}
                          />
                          <Mail className={`absolute left-3 top-3 h-4 w-4 ${inputError ? "text-red-400" : "text-zinc-400 dark:text-zinc-500"}`} />
                        </div>
                        {inputError && <span className="text-[10px] text-red-500 dark:text-red-400 block">Invalid email format.</span>}
                      </div>
                    </div>
                  )}

                  {/* Core: Card */}
                  {name === "card" && (
                    <div className="space-y-4">
                      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-850 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                        <div className="h-28 w-full bg-indigo-50 dark:bg-indigo-950/20 relative">
                          <img
                            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80"
                            alt="Mockup Card Cover"
                            className="h-full w-full object-cover"
                          />
                          <span className="absolute top-3 right-3 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-sm text-zinc-800 dark:text-zinc-200 text-[8px] font-bold px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1 border border-zinc-100 dark:border-zinc-800">
                            <MapPin className="h-2.5 w-2.5 text-indigo-500" /> Maldives
                          </span>
                        </div>
                        <div className="p-4 space-y-1">
                          <span className="text-[9px] font-bold text-indigo-650 dark:text-indigo-400 uppercase tracking-widest block">Premium Resort</span>
                          <h4 className="text-sm font-bold text-zinc-900 dark:text-white leading-tight">Maldive Sand Villas</h4>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed mt-1">Experience underwater suites and custom sunset dinners with standard access.</p>
                          <div className="flex justify-between items-center pt-2.5 mt-2 border-t border-zinc-100 dark:border-zinc-850">
                            <span className="text-xs font-black text-zinc-900 dark:text-white">$340 <span className="text-[9.5px] text-zinc-400 dark:text-zinc-500 font-normal">/ night</span></span>
                            <span className="text-[10px] text-indigo-650 dark:text-indigo-400 font-bold flex items-center gap-0.5 cursor-pointer">Book Now <ChevronRight className="h-3 w-3" /></span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Core: Badge */}
                  {name === "badge" && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider">Status Badges</h4>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50 flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" /> Active
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-indigo-900/50 flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Completed
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-650 dark:text-amber-400 border border-amber-100 dark:border-indigo-900/50 flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> Pending
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 border border-red-100 dark:border-indigo-900/50 flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-red-500" /> Error
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Core: Avatar */}
                  {name === "avatar" && (
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider">User Avatars</h4>
                      <div className="flex items-center gap-4">
                        {/* Overlapping Stack */}
                        <div className="flex -space-x-2">
                          <span className="h-9 w-9 rounded-full bg-indigo-600 border-2 border-white dark:border-zinc-950 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">JD</span>
                          <span className="h-9 w-9 rounded-full bg-emerald-600 border-2 border-white dark:border-zinc-950 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">MC</span>
                          <span className="h-9 w-9 rounded-full bg-zinc-200 dark:bg-zinc-800 border-2 border-white dark:border-zinc-950 flex items-center justify-center text-[9px] font-bold text-zinc-650 dark:text-zinc-350 shadow-sm">+3</span>
                        </div>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">5 active contributors</span>
                      </div>
                      
                      <div className="flex items-center gap-3 bg-zinc-50 dark:bg-zinc-900 p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800">
                        <div className="relative">
                          <span className="h-10 w-10 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-400 shadow">
                            <User className="h-5 w-5" />
                          </span>
                          <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-white dark:border-zinc-900" />
                        </div>
                        <div>
                          <span className="text-xs font-bold block text-zinc-800 dark:text-zinc-200">Guest User</span>
                          <span className="text-[9px] text-zinc-400 dark:text-zinc-500 block">Online</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Core: Switch */}
                  {name === "switch" && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider">Settings toggles</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-3 rounded-xl border border-zinc-200 dark:border-zinc-850 bg-zinc-50 dark:bg-zinc-900">
                          <div className="flex items-center gap-2.5">
                            <Bell className="h-4.5 w-4.5 text-indigo-500" />
                            <div>
                              <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 block">Push Notifications</span>
                              <span className="text-[9px] text-zinc-400 dark:text-zinc-500 block">Alert on new replies</span>
                            </div>
                          </div>
                          <button
                            onClick={() => { setSwitchOn(!switchOn); addLog(`Toggled push notifications: ${!switchOn}`); }}
                            className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 focus:outline-none cursor-pointer ${switchOn ? "bg-indigo-650" : "bg-zinc-250 dark:bg-zinc-800"}`}
                          >
                            <div className={`w-5 h-5 rounded-full bg-white shadow transform transition-transform duration-200 ${switchOn ? "translate-x-5" : "translate-x-0"}`} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Core: Checkbox */}
                  {name === "checkbox" && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider">Check list</h4>
                      <div className="space-y-2">
                        <div className="flex items-start gap-3 p-3 rounded-xl border border-zinc-200 dark:border-zinc-850 bg-zinc-50 dark:bg-zinc-900 cursor-pointer" onClick={() => { setChecked(!checked); addLog(`Toggled Checkbox: ${!checked}`); }}>
                          <div className={`h-5 w-5 rounded border flex items-center justify-center transition-colors shrink-0 mt-0.5 ${checked ? "bg-indigo-600 border-indigo-600" : "border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950"}`}>
                            {checked && <Check className="h-3.5 w-3.5 text-white" />}
                          </div>
                          <div>
                            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 block">Accept Terms of Service</span>
                            <span className="text-[9px] text-zinc-400 dark:text-zinc-500 block leading-normal mt-0.5">By checking this, you agree to our privacy policy and automatic billing terms.</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Core: Radio */}
                  {name === "radio" && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider">Select payment method</h4>
                      {["credit", "paypal"].map((opt) => (
                        <div
                          key={opt}
                          className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                            selectedRadio === opt ? "border-indigo-600 bg-indigo-50/20 dark:bg-indigo-950/25" : "border-zinc-200 dark:border-zinc-850 bg-zinc-50 dark:bg-zinc-900"
                          }`}
                          onClick={() => { setSelectedRadio(opt); addLog(`Selected: ${opt}`); }}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 capitalize">{opt} Card</span>
                          </div>
                          <div className={`h-5 w-5 rounded-full border flex items-center justify-center transition-colors ${selectedRadio === opt ? "border-indigo-600" : "border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950"}`}>
                            {selectedRadio === opt && <div className="h-2.5 w-2.5 rounded-full bg-indigo-600" />}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Core: Chip */}
                  {name === "chip" && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider">Filter Tags</h4>
                      <div className="flex flex-wrap gap-2">
                        {["active", "completed", "archived"].map((chip) => (
                          <button
                            key={chip}
                            onClick={() => { setSelectedChip(chip); addLog(`Chip selected: ${chip}`); }}
                            className={`px-3 py-1.5 rounded-full text-[10px] font-bold border transition-all flex items-center gap-1 cursor-pointer ${
                              selectedChip === chip
                                ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                                : "bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300"
                            }`}
                          >
                            <Filter className="h-3 w-3" />
                            {chip.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Core: Divider */}
                  {name === "divider" && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider">Dividers</h4>
                      <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl bg-zinc-50 dark:bg-zinc-900 overflow-hidden divide-y divide-zinc-200 dark:divide-zinc-800">
                        <div className="p-3 text-xs font-bold text-zinc-800 dark:text-zinc-200">Top Content Node</div>
                        <div className="p-3 text-xs font-bold text-zinc-800 dark:text-zinc-200">Middle Content Node</div>
                        <div className="p-3 text-xs font-bold text-zinc-800 dark:text-zinc-200">Bottom Content Node</div>
                      </div>
                    </div>
                  )}

                  {/* Core: Skeleton Loader */}
                  {name === "skeleton-loader" && (
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider">Skeleton shimmer</h4>
                      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 bg-zinc-50 dark:bg-zinc-900 space-y-4 animate-pulse">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 bg-zinc-200 dark:bg-zinc-800 rounded-full" />
                          <div className="flex-1 space-y-2">
                            <div className="h-3.5 bg-zinc-200 dark:bg-zinc-800 rounded w-2/3" />
                            <div className="h-2.5 bg-zinc-200 dark:bg-zinc-800 rounded w-1/3" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded w-full" />
                          <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded w-5/6" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Core: Toast & Snackbar */}
                  {name === "toast-snackbar" && (
                    <div className="space-y-3">
                      <button onClick={() => { setToastOpen(true); addLog("Opened notification toast"); }} className="w-full h-10 rounded-xl bg-indigo-600 text-xs font-bold text-white flex items-center justify-center gap-2 cursor-pointer">
                        <Bell className="h-4 w-4" /> Trigger Toast Notification
                      </button>
                      
                      {toastOpen && (
                        <div className="absolute bottom-16 inset-x-4 bg-zinc-900 border border-zinc-800 text-white rounded-xl p-3 shadow-lg flex items-center justify-between text-xs animate-fadeIn">
                          <div className="flex items-center gap-2">
                            <Check className="h-4.5 w-4.5 text-emerald-450" />
                            <span className="font-medium">Settings saved!</span>
                          </div>
                          <button onClick={() => setToastOpen(false)} className="text-zinc-400 hover:text-white p-1 cursor-pointer">
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Composite: Modal */}
                  {name === "modal" && (
                    <div className="space-y-3">
                      <button onClick={() => { setModalOpen(true); addLog("Opened Modal Dialogue"); }} className="w-full h-10 rounded-xl bg-indigo-600 text-xs font-bold text-white flex items-center justify-center gap-2 cursor-pointer">
                        <Shield className="h-4 w-4" /> Open Confirmation Dialog
                      </button>

                      {modalOpen && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-6 z-50 animate-fadeIn">
                          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 shadow-2xl w-full max-w-[240px] space-y-4 border border-zinc-100 dark:border-zinc-800">
                            <div className="h-9 w-9 rounded-full bg-red-50 dark:bg-red-950/40 flex items-center justify-center text-red-550 dark:text-red-400">
                              <AlertCircle className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-bold text-sm text-zinc-900 dark:text-white">Are you sure?</h4>
                              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-normal mt-1">This action cannot be undone. All configured records will be removed.</p>
                            </div>
                            <div className="flex gap-2">
                              <button onClick={() => setModalOpen(false)} className="flex-1 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-[10px] font-bold text-zinc-700 dark:text-zinc-300 cursor-pointer">Cancel</button>
                              <button onClick={() => { setModalOpen(false); addLog("Confirmed action!"); }} className="flex-1 h-8 rounded-lg bg-red-655 text-[10px] font-bold text-white cursor-pointer">Confirm</button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Composite: Bottom Sheet */}
                  {name === "bottom-sheet" && (
                    <div className="space-y-3">
                      <button onClick={() => { setSheetOpen(true); addLog("Opened Bottom Sheet"); }} className="w-full h-10 rounded-xl bg-indigo-600 text-xs font-bold text-white flex items-center justify-center gap-2 cursor-pointer">
                        <Sliders className="h-4 w-4" /> Trigger Bottom Drawer
                      </button>

                      {sheetOpen && (
                        <div className="absolute inset-0 bg-black/30 z-50 flex items-end">
                          <div className="bg-white dark:bg-zinc-900 w-full rounded-t-2xl p-5 shadow-2xl animate-fadeIn space-y-3 border-t border-zinc-100 dark:border-zinc-850">
                            <div className="h-1.5 w-12 bg-zinc-300 dark:bg-zinc-700 rounded-full mx-auto" />
                            <div>
                              <h4 className="font-extrabold text-sm text-zinc-900 dark:text-white mt-2">Filter Category</h4>
                              <p className="text-[10px] text-zinc-450 dark:text-zinc-500 mt-0.5">Select a sorting method below</p>
                            </div>
                            <div className="space-y-1 text-xs">
                              {["Relevance Sorting", "High Rating Stars", "Newly Added"].map((opt) => (
                                <button key={opt} onClick={() => { setSheetOpen(false); addLog(`Selected: ${opt}`); }} className="w-full text-left py-2.5 border-b border-zinc-100 dark:border-zinc-850 last:border-0 hover:bg-zinc-55/50 dark:hover:bg-zinc-850/50 px-1 font-semibold text-zinc-700 dark:text-zinc-300 flex justify-between items-center cursor-pointer">
                                  <span>{opt}</span>
                                  <ChevronRight className="h-4 w-4 text-zinc-450 dark:text-zinc-500" />
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Composite: Navigation */}
                  {name === "navigation" && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider">Bottom Navigation</h4>
                      <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl p-3 bg-zinc-50 dark:bg-zinc-900 flex justify-around items-center text-[10px] font-extrabold text-zinc-500 dark:text-zinc-450 shadow-sm">
                        <div className="flex flex-col items-center gap-0.5 text-indigo-600 dark:text-indigo-400 cursor-pointer">
                          <Home className="h-4 w-4" />
                          <span>Home</span>
                        </div>
                        <div className="flex flex-col items-center gap-0.5 cursor-pointer">
                          <Search className="h-4 w-4" />
                          <span>Explore</span>
                        </div>
                        <div className="flex flex-col items-center gap-0.5 relative cursor-pointer">
                          <Bell className="h-4 w-4" />
                          <span className="h-1.5 w-1.5 rounded-full bg-red-500 absolute top-0 right-1" />
                          <span>Alerts</span>
                        </div>
                        <div className="flex flex-col items-center gap-0.5 cursor-pointer">
                          <User className="h-4 w-4" />
                          <span>Profile</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Composite: Stepper */}
                  {name === "stepper" && (
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider">Progress steps</h4>
                      <div className="flex items-center justify-between px-6 relative py-2">
                        <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-0.5 bg-zinc-100 dark:bg-zinc-800 z-0" />
                        {[1, 2, 3].map((step) => (
                          <div key={step} className="flex items-center relative z-10">
                            <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                              stepperStep >= step ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-450 dark:text-zinc-500"
                            }`}>
                              {stepperStep > step ? <Check className="h-3.5 w-3.5" /> : step}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <button disabled={stepperStep === 1} onClick={() => setStepperStep(s => s - 1)} className="flex-1 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-850 text-[10px] font-bold disabled:opacity-50 text-zinc-700 dark:text-zinc-300 cursor-pointer">Back</button>
                        <button disabled={stepperStep === 3} onClick={() => setStepperStep(s => s + 1)} className="flex-1 h-8 rounded-lg bg-indigo-600 text-[10px] font-bold text-white disabled:opacity-50 cursor-pointer">Next</button>
                      </div>
                    </div>
                  )}

                  {/* Composite: Segmented Control */}
                  {name === "segmented-control" && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider">Segment Selector</h4>
                      <div className="flex p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                        {["Inbox", "Archived", "Trash"].map((tab, idx) => (
                          <button
                            key={tab}
                            onClick={() => { setSegmentedIndex(idx); addLog(`Selected segment: ${tab}`); }}
                            className={`flex-1 text-center py-2 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                              segmentedIndex === idx ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm" : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-450 dark:hover:text-zinc-200"
                            }`}
                          >
                            {tab}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Composite: Search Bar */}
                  {name === "search-bar" && (
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider block">Global Search</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={searchVal}
                          onChange={(e) => { setSearchVal(e.target.value); addLog(`Search query: ${e.target.value}`); }}
                          placeholder="Search files, channels..."
                          className="w-full h-10 border border-zinc-200 dark:border-zinc-800 rounded-full pl-9 pr-8 text-xs bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-150 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        />
                        <Search className="absolute left-3.5 top-3.5 h-3.5 w-3.5 text-zinc-450 dark:text-zinc-500" />
                        <Filter className="absolute right-3.5 top-3.5 h-3.5 w-3.5 text-zinc-450 dark:text-zinc-500 cursor-pointer hover:text-indigo-650" />
                      </div>
                    </div>
                  )}

                  {/* Composite: Rating */}
                  {name === "rating" && (
                    <div className="space-y-3 text-center">
                      <h4 className="text-xs font-bold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider block">Rate service quality</h4>
                      <div className="flex gap-2 justify-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button key={star} onClick={() => { setRating(star); addLog(`Rated: ${star} Stars`); }} className="hover:scale-110 transition-transform cursor-pointer">
                            <Star className={`h-7 w-7 ${rating >= star ? "fill-amber-400 text-amber-400" : "text-zinc-200 dark:text-zinc-800"}`} />
                          </button>
                        ))}
                      </div>
                      <span className="text-[10px] text-zinc-450 dark:text-zinc-500 font-bold block mt-1">{rating}.0 / 5.0 Average Rating</span>
                    </div>
                  )}

                  {/* Composite: Slider */}
                  {name === "slider" && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider">Volume Level</h4>
                      <div className="flex items-center gap-3 p-3 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl">
                        <Volume2 className="h-4 w-4 text-indigo-500 shrink-0" />
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={sliderVal}
                          onChange={(e) => { const v = parseInt(e.target.value); setSliderVal(v); addLog(`Slider: ${v}%`); }}
                          className="flex-1 accent-indigo-600 cursor-pointer"
                        />
                        <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 w-8 text-right">{sliderVal}%</span>
                      </div>
                    </div>
                  )}

                  {/* Composite: Date Time Picker */}
                  {name === "date-time-picker" && (
                    <div className="space-y-3">
                      <button onClick={() => { setDatePickerOpen(true); addLog("Opened DateTime picker"); }} className="w-full h-10 rounded-xl bg-indigo-600 text-xs font-bold text-white flex items-center justify-center gap-2 cursor-pointer">
                        <Calendar className="h-4 w-4" /> Pick Appointment Date
                      </button>
                      
                      {datePickerOpen && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-6 z-50 animate-fadeIn">
                          <div className="bg-white dark:bg-zinc-900 rounded-2xl p-5 shadow-2xl w-full max-w-[240px] text-center space-y-3 border border-zinc-105 dark:border-zinc-800">
                            <h4 className="font-bold text-xs text-zinc-850 dark:text-zinc-200">Select Date</h4>
                            <div className="grid grid-cols-7 gap-1 text-[8.5px] text-zinc-450 dark:text-zinc-500 font-extrabold border-t border-b border-zinc-100 dark:border-zinc-800 py-2">
                              {["S","M","T","W","T","F","S"].map((d, i) => <div key={i}>{d}</div>)}
                              {Array.from({ length: 28 }).map((_, i) => (
                                <button key={i} onClick={() => { setDatePickerOpen(false); addLog(`Picked Date: July ${i+1}`); }} className="h-6.5 w-6.5 rounded-full hover:bg-indigo-50 dark:hover:bg-indigo-950/50 font-bold text-zinc-700 dark:text-zinc-300 cursor-pointer">{i + 1}</button>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Composite: Breadcrumb */}
                  {name === "breadcrumb" && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-zinc-550 dark:text-zinc-400 uppercase tracking-wider">Breadcrumbs</h4>
                      <div className="flex items-center gap-1.5 text-[10px] font-extrabold text-zinc-500 dark:text-zinc-450 flex-wrap p-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl">
                        <span className="hover:text-zinc-900 dark:hover:text-zinc-350 cursor-pointer">Projects</span>
                        <ChevronRight className="h-3 w-3" />
                        <span className="hover:text-zinc-900 dark:hover:text-zinc-350 cursor-pointer">Design</span>
                        <ChevronRight className="h-3 w-3" />
                        <span className="text-indigo-600 dark:text-indigo-400">Tokens</span>
                      </div>
                    </div>
                  )}

                  {/* Domain: Profile Card */}
                  {name === "profile-card" && (
                    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 flex items-center gap-3.5 shadow-sm">
                       <div className="h-11 w-11 rounded-full bg-indigo-600 text-white font-extrabold flex items-center justify-center text-xs shadow-inner">JD</div>
                      <div>
                        <h4 className="text-xs font-extrabold text-zinc-900 dark:text-white leading-tight">Jane Doe</h4>
                        <p className="text-[9.5px] text-zinc-400 dark:text-zinc-500 mt-0.5">Lead Design Consultant</p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="text-[8px] bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400 font-bold px-1.5 py-0.5 rounded">Admin</span>
                          <span className="text-[8px] text-zinc-450 dark:text-zinc-500 flex items-center gap-0.5"><MapPin className="h-2 w-2" /> Canada</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Domain: Product Card */}
                  {name === "product-card" && (
                    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-sm">
                      <div className="h-28 w-full bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center text-zinc-300 relative">
                        <Sparkles className="h-10 w-10 text-indigo-400 animate-pulse" />
                        <span className="absolute bottom-2 left-2 bg-emerald-500 text-white font-bold px-1.5 py-0.5 rounded text-[8px]">In Stock</span>
                      </div>
                      <div className="p-3.5 space-y-1">
                        <span className="text-[8.5px] text-zinc-450 dark:text-zinc-500 font-bold block">Sneakers</span>
                        <h4 className="text-xs font-extrabold text-zinc-900 dark:text-white leading-tight">AirMax Premium Series</h4>
                        <div className="flex justify-between items-center pt-2">
                          <span className="text-xs font-black text-zinc-900 dark:text-white">$189.00</span>
                          <span className="text-[9px] text-indigo-600 dark:text-indigo-400 font-bold flex items-center gap-0.5 cursor-pointer">Buy now <ChevronRight className="h-3 w-3" /></span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Domain: Chat Bubble */}
                  {name === "chat-bubble" && (
                    <div className="space-y-3">
                      <div className="flex justify-start items-start gap-2">
                        <div className="h-7 w-7 rounded-full bg-indigo-600 flex items-center justify-center text-[10px] font-bold text-white">SC</div>
                        <div className="rounded-2xl rounded-tl-none bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 p-2.5 text-xs max-w-[200px] leading-relaxed shadow-sm">
                          Hey! Have you seen the new component updates?
                        </div>
                      </div>
                      <div className="flex justify-end items-start gap-2">
                        <div className="rounded-2xl rounded-tr-none bg-indigo-600 text-white p-2.5 text-xs max-w-[200px] leading-relaxed shadow-md">
                          Yeah! The layout looks absolutely stunning.
                        </div>
                        <div className="h-7 w-7 rounded-full bg-zinc-250 dark:bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-650 dark:text-zinc-350 shadow-sm">
                          <User className="h-4.5 w-4.5" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Domain: Notification Item */}
                  {name === "notification-item" && (
                    <div className="space-y-2">
                      <div className="flex gap-3 items-start p-3.5 rounded-2xl bg-indigo-50/20 dark:bg-indigo-950/20 border border-indigo-100/30 dark:border-indigo-900/30 shadow-sm">
                        <div className="h-8 w-8 rounded-full bg-indigo-600/10 flex items-center justify-center text-indigo-600 shrink-0">
                          <Bell className="h-4.5 w-4.5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-center">
                            <h4 className="text-xs font-bold text-zinc-900 dark:text-white">New Login Detected</h4>
                            <span className="text-[8px] text-zinc-400 dark:text-zinc-500">12:30 PM</span>
                          </div>
                          <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1 leading-normal">A new device was logged into your profile credentials from Toronto, Canada.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Domain: Empty State */}
                  {name === "empty-state" && (
                    <div className="text-center p-6 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl space-y-4 bg-zinc-50/50 dark:bg-zinc-900/30">
                      <div className="h-12 w-12 rounded-full bg-zinc-100 dark:bg-zinc-850 flex items-center justify-center text-zinc-450 dark:text-zinc-500 mx-auto shadow-inner">
                        <AlertCircle className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200">No directories found</h4>
                        <p className="text-[10px] text-zinc-450 dark:text-zinc-500 mt-1 leading-relaxed">Create your first directory folder to start organizing design styles.</p>
                      </div>
                      <button onClick={() => addLog("Created first directory")} className="h-8 px-4 bg-indigo-600 rounded-xl text-[10px] font-bold text-white shadow-md shadow-indigo-600/10 hover:scale-105 active:scale-95 transition-all cursor-pointer">
                        Create Folder
                      </button>
                    </div>
                  )}

                  {/* Screen: Login Screen */}
                  {name === "login-screen" && (
                    <div className="space-y-4 pt-4">
                      <div className="text-center space-y-1">
                        <h3 className="text-base font-extrabold text-zinc-900 dark:text-white">Welcome Back</h3>
                        <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Sign in to sync your custom tokens</p>
                      </div>
                      <div className="space-y-2.5">
                        <div className="relative">
                          <input type="text" placeholder="Email Address" className="w-full h-9.5 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-9 text-xs bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-150" />
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-zinc-400 dark:text-zinc-550" />
                        </div>
                        <div className="relative">
                          <input type={loginPassVisible ? "text" : "password"} placeholder="Password" className="w-full h-9.5 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-9 pr-8 text-xs bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-150" />
                          <Shield className="absolute left-3 top-3 h-4 w-4 text-zinc-400 dark:text-zinc-550" />
                          <button onClick={() => setLoginPassVisible(!loginPassVisible)} className="absolute right-2.5 top-3 text-zinc-400 hover:text-zinc-700 dark:text-zinc-550 dark:hover:text-zinc-300 cursor-pointer">
                            {loginPassVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>
                      <button onClick={() => addLog("Simulated login submission")} className="w-full h-9.5 rounded-xl bg-indigo-600 text-xs font-bold text-white shadow-md shadow-indigo-600/10 cursor-pointer">Log In</button>
                    </div>
                  )}

                  {/* Screen: Register Screen */}
                  {name === "register-screen" && (
                    <div className="space-y-4 pt-4">
                      <div className="text-center space-y-1">
                        <h3 className="text-base font-extrabold text-zinc-900 dark:text-white">Create Account</h3>
                        <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Get access to components first</p>
                      </div>
                      <div className="space-y-2.5">
                        <input type="text" placeholder="Full Name" className="w-full h-9 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 text-xs bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-150" />
                        <input type="text" placeholder="Email Address" className="w-full h-9 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 text-xs bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-150" />
                        <input type="password" placeholder="Choose Password" className="w-full h-9 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 text-xs bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-150" />
                      </div>
                      <button onClick={() => addLog("Simulated signup submission")} className="w-full h-9 rounded-xl bg-indigo-600 text-xs font-bold text-white shadow-md shadow-indigo-600/10 cursor-pointer">Register</button>
                    </div>
                  )}

                  {/* Screen: OTP Screen */}
                  {name === "otp-screen" && (
                    <div className="space-y-4 pt-4 text-center">
                      <h3 className="text-base font-extrabold text-zinc-900 dark:text-white">Verification</h3>
                      <p className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-relaxed">Enter the 4-digit code sent to your registered phone number.</p>
                      <div className="flex gap-3 justify-center">
                        {Array.from({ length: 4 }).map((_, i) => (
                          <input key={i} type="text" maxLength={1} className="h-10 w-10 border border-zinc-300 dark:border-zinc-700 rounded-xl text-center font-bold text-sm bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" />
                        ))}
                      </div>
                      <button onClick={() => addLog("Verified OTP code")} className="w-full h-9.5 rounded-xl bg-indigo-600 text-xs font-bold text-white shadow-md shadow-indigo-600/10 mt-2 cursor-pointer">Verify & Proceed</button>
                    </div>
                  )}

                  {/* Screen: Forgot Password Screen */}
                  {name === "forgot-password-screen" && (
                    <div className="space-y-4 pt-4">
                      <div className="text-center space-y-1">
                        <h3 className="text-base font-extrabold text-zinc-900 dark:text-white">Reset Password</h3>
                        <p className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-normal">Enter your email address to receive recovery instructions.</p>
                      </div>
                      <input type="text" placeholder="Email Address" className="w-full h-9.5 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 text-xs bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-150" />
                      <button onClick={() => addLog("Sent recovery code link")} className="w-full h-9.5 rounded-xl bg-indigo-600 text-xs font-bold text-white shadow-md shadow-indigo-600/10 cursor-pointer">Send Instructions</button>
                    </div>
                  )}

                  {/* Screen: Onboarding Screen */}
                  {name === "onboarding-screen" && (
                    <div className="space-y-4 pt-4 text-center">
                      <div className="h-32 w-full bg-indigo-50 dark:bg-indigo-950/40 rounded-2xl flex items-center justify-center text-indigo-505 dark:text-indigo-400">
                        <Sparkles className="h-12 w-12 animate-bounce" />
                      </div>
                      <div>
                        <h3 className="text-sm font-extrabold text-zinc-900 dark:text-white">Design Custom Tokens</h3>
                        <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1 leading-normal">Style all layout variables centrally inside your codebase config.</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => addLog("Skipped Onboarding")} className="flex-1 h-8.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-[10px] font-bold text-zinc-700 dark:text-zinc-300 cursor-pointer">Skip</button>
                        <button onClick={() => addLog("Completed Onboarding")} className="flex-1 h-8.5 rounded-xl bg-indigo-600 text-[10px] font-bold text-white cursor-pointer">Get Started</button>
                      </div>
                    </div>
                  )}

                  {/* Screen: Settings Screen */}
                  {name === "settings-screen" && (
                    <div className="space-y-3">
                      <h3 className="text-xs font-bold text-zinc-550 dark:text-zinc-405 uppercase tracking-wider">Account Settings</h3>
                      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden divide-y divide-zinc-100 dark:divide-zinc-800 text-xs font-semibold">
                        {["Profile Settings", "Privacy & Tokens", "Connected Devices", "Help Center"].map((s) => (
                          <div key={s} onClick={() => addLog(`Navigated to: ${s}`)} className="p-3.5 flex justify-between items-center cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                            <span>{s}</span>
                            <ChevronRight className="h-4 w-4 text-zinc-400 dark:text-zinc-500" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Screen: Profile Screen */}
                  {name === "profile-screen" && (
                    <div className="space-y-4 pt-2">
                      <div className="text-center">
                        <div className="h-16 w-16 rounded-full bg-indigo-600 text-white font-extrabold flex items-center justify-center text-base mx-auto shadow-md">JD</div>
                        <h4 className="text-xs font-bold text-zinc-900 dark:text-white mt-2">Jane Doe</h4>
                        <p className="text-[10px] text-zinc-400 dark:text-zinc-500">jane.doe@example.com</p>
                      </div>
                      <div className="space-y-2">
                        <input type="text" defaultValue="Jane Doe" className="w-full h-8.5 border border-zinc-200 dark:border-zinc-800 rounded-lg px-2.5 text-xs bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-150" />
                        <input type="text" defaultValue="Lead Designer" className="w-full h-8.5 border border-zinc-200 dark:border-zinc-800 rounded-lg px-2.5 text-xs bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-150" />
                      </div>
                      <button onClick={() => addLog("Saved Profile updates")} className="w-full h-8.5 rounded-lg bg-indigo-600 text-xs font-bold text-white shadow-sm cursor-pointer">Save Changes</button>
                    </div>
                  )}

                  {/* Screen: Search Results Screen */}
                  {name === "search-results-screen" && (
                    <div className="space-y-3">
                      <div className="relative">
                        <input type="text" defaultValue="AirMax" className="w-full h-9 border border-zinc-200 dark:border-zinc-800 rounded-full pl-8 text-xs bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-150 focus:outline-none" />
                        <Search className="absolute left-3 top-3 h-3.5 w-3.5 text-zinc-450 dark:text-zinc-500" />
                      </div>
                      <div className="space-y-2 text-xs font-semibold">
                        <div className="p-3 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 flex justify-between items-center cursor-pointer">
                          <span>AirMax Premium Sneakers</span>
                          <ChevronRight className="h-4 w-4 text-zinc-450 dark:text-zinc-500" />
                        </div>
                        <div className="p-3 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 flex justify-between items-center cursor-pointer">
                          <span>AirMax Lite Running Shoes</span>
                          <ChevronRight className="h-4 w-4 text-zinc-450 dark:text-zinc-500" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Screen: Notifications Screen */}
                  {name === "notifications-screen" && (
                    <div className="space-y-3">
                      <h3 className="text-xs font-bold text-zinc-550 dark:text-zinc-450 uppercase tracking-wider">Alerts History</h3>
                      <div className="space-y-2.5">
                        <div className="flex gap-3 items-start p-3 border border-indigo-100/30 dark:border-indigo-900/30 rounded-xl bg-indigo-50/20 dark:bg-indigo-950/20">
                          <Bell className="h-4.5 w-4.5 text-indigo-605 dark:text-indigo-400 mt-0.5" />
                          <div className="text-[10px]">
                            <h4 className="font-bold text-zinc-900 dark:text-white">Updates installed</h4>
                            <p className="text-zinc-500 dark:text-zinc-400 mt-0.5">The application configuration is fully synced to version 0.1.0.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Screen: Dashboards */}
                  {name.startsWith("dashboard-") && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] text-zinc-550 dark:text-zinc-450 font-extrabold uppercase tracking-wider">{name.replace("dashboard-", "")} Feed</span>
                        <span className="h-7 w-7 rounded-full bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-150 dark:border-indigo-900/50 flex items-center justify-center text-[10px] font-bold text-indigo-600 dark:text-indigo-400">JD</span>
                      </div>
                      
                      {name === "dashboard-banking" && (
                        <div className="space-y-3">
                          <div className="rounded-2xl bg-linear-to-br from-indigo-950 to-zinc-900 border border-zinc-850/50 p-4 text-white shadow-md relative overflow-hidden">
                            <span className="text-[8.5px] text-indigo-300 font-bold uppercase tracking-wider">Total balance</span>
                            <div className="text-xl font-black mt-1">$14,892.40</div>
                            <div className="mt-3 flex justify-between items-center text-[9px] text-indigo-200">
                              <span>•••• 4820</span>
                              <span>08/28</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {name === "dashboard-food-delivery" && (
                        <div className="space-y-3">
                          <div className="relative">
                            <input type="text" placeholder="Search pizza, burger..." className="w-full h-8 border border-zinc-200 dark:border-zinc-800 rounded-full pl-8 text-[10px] bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-150" />
                            <Search className="absolute left-3 top-2.5 h-3 w-3 text-zinc-400 dark:text-zinc-500" />
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-[10px] font-bold text-zinc-700 dark:text-zinc-300">
                            <div className="p-2 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-zinc-50 dark:bg-zinc-900 text-center flex items-center justify-center gap-1.5 cursor-pointer">🍕 Fast Food</div>
                            <div className="p-2 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-zinc-50 dark:bg-zinc-900 text-center flex items-center justify-center gap-1.5 cursor-pointer">🥤 Beverages</div>
                          </div>
                        </div>
                      )}

                      {name === "dashboard-chat" && (
                        <div className="space-y-2">
                          {["Sarah Connor", "John Doe", "Alex Mercer"].map((u) => (
                            <div key={u} onClick={() => addLog(`Chatting with ${u}`)} className="flex items-center gap-3 p-2.5 border-b border-zinc-100 dark:border-zinc-850 last:border-0 cursor-pointer hover:bg-zinc-55/40 dark:hover:bg-zinc-850/50">
                              <div className="h-8.5 w-8.5 rounded-full bg-indigo-600 text-white font-extrabold flex items-center justify-center text-[10px] shadow-sm">{u.charAt(0)}</div>
                              <div className="flex-1">
                                <div className="flex justify-between items-center">
                                  <h4 className="text-[10.5px] font-bold text-zinc-900 dark:text-white">{u}</h4>
                                  <span className="text-[8px] text-zinc-400 dark:text-zinc-500 font-medium">10:32 AM</span>
                                </div>
                                <p className="text-[9px] text-zinc-400 dark:text-zinc-550 truncate mt-0.5">Let&apos;s check the files later...</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {name === "dashboard-ecommerce" && (
                        <div className="space-y-3">
                          <div className="h-24 bg-linear-to-tr from-rose-500 to-amber-500 rounded-2xl p-4.5 text-white flex flex-col justify-between shadow-md">
                            <span className="bg-black/20 text-white text-[8px] font-bold px-2 py-0.5 rounded-full w-max">SUMMER SALE</span>
                            <div>
                              <span className="text-xs font-black block">25% OFF</span>
                              <span className="text-[9px] text-white/80 block">On premium sports catalog items</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {name === "dashboard-healthcare" && (
                        <div className="space-y-3">
                          <div className="p-3.5 border border-zinc-200 dark:border-zinc-800 rounded-2xl bg-zinc-50 dark:bg-zinc-900 flex items-start gap-2.5">
                            <Calendar className="h-4.5 w-4.5 text-indigo-500 mt-0.5" />
                            <div>
                              <span className="text-[9px] text-zinc-400 dark:text-zinc-500 font-bold block uppercase tracking-wider">Next Appointment</span>
                              <div className="text-xs font-extrabold text-zinc-800 dark:text-zinc-200 mt-1">Dr. Alex Mercer (10:30 AM)</div>
                              <span className="text-[9px] text-indigo-650 dark:text-indigo-400 font-bold block mt-1.5 cursor-pointer">View directions</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {name === "dashboard-ride-sharing" && (
                        <div className="space-y-3">
                          <div className="h-20 bg-zinc-100 dark:bg-zinc-900 rounded-2xl flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-550 text-[10px] font-bold border border-zinc-200 dark:border-zinc-800">
                            <MapPin className="h-5 w-5 text-indigo-500 animate-bounce" />
                            <span>Locating drivers...</span>
                          </div>
                          <button onClick={() => addLog("Requesting Ride sharing details")} className="w-full h-8.5 rounded-xl bg-indigo-600 text-[10px] font-bold text-white shadow-md shadow-indigo-600/10 cursor-pointer">Request Ride</button>
                        </div>
                      )}
                    </div>
                  )}

                </div>
              </div>

              {/* Home indicator bar */}
              <div className="h-5 bg-white dark:bg-zinc-950 flex justify-center items-center pb-2 transition-colors duration-200">
                <div className="h-1 w-28 bg-zinc-305 dark:bg-zinc-700 rounded-full" />
              </div>
            </div>
          </div>            {/* Interactive controls */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Live Demo Instructions */}
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 p-6 space-y-4 shadow-xs">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
                <Sliders className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                Live Demo Controls
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Interact with the mobile screen simulation. Clicking actions, typing, and toggles will display events dynamically inside the device console.
              </p>

              {/* Console Logs Display */}
              <div className="rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 font-mono text-[11px] text-zinc-700 dark:text-zinc-300 min-h-[90px] flex flex-col justify-end space-y-1">
                <span className="text-[9px] text-zinc-400 dark:text-zinc-500 font-bold uppercase tracking-wider block mb-1">Console Logs</span>
                {deviceLogs.length === 0 ? (
                  <span className="text-zinc-400 dark:text-zinc-500 italic">No events logged yet. Try interacting with the preview.</span>
                ) : (
                  deviceLogs.map((log, idx) => (
                    <div key={idx} className="truncate text-indigo-600 dark:text-indigo-400">
                      {log}
                    </div>
                  ))
                )}
              </div>

              {/* Custom options togglers */}
              {name === "input" && (
                <div className="flex flex-wrap gap-3">
                  <button onClick={() => setInputError(!inputError)} className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${inputError ? "bg-rose-500/20 text-rose-600 dark:text-rose-455 border-rose-500/30" : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50"}`}>Toggle Error State</button>
                  <button onClick={() => setInputDisabled(!inputDisabled)} className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${inputDisabled ? "bg-amber-500/20 text-amber-600 dark:text-amber-455 border-amber-500/30" : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50"}`}>Toggle Disabled State</button>
                </div>
              )}
            </div>

            {/* Specifications sheet */}
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 p-6 space-y-4 shadow-xs">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
                <Keyboard className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                Specifications & Accessibility
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-lg bg-zinc-50 dark:bg-zinc-900/50 p-3 border border-zinc-150/40 dark:border-transparent">
                  <span className="text-xs text-zinc-500">Accessibility Role</span>
                  <div className="mt-1 font-semibold text-zinc-700 dark:text-zinc-300 font-mono">{component.a11y.role}</div>
                </div>
                {component.a11y.min_touch_target && (
                  <div className="rounded-lg bg-zinc-50 dark:bg-zinc-900/50 p-3 border border-zinc-150/40 dark:border-transparent">
                    <span className="text-xs text-zinc-500">Min Touch Target</span>
                    <div className="mt-1 font-semibold text-zinc-700 dark:text-zinc-300 font-mono">
                      {component.a11y.min_touch_target}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <span className="text-xs text-zinc-500 block mb-2">Consumed Design Tokens</span>
                <div className="flex flex-wrap gap-1.5">
                  {component.design_tokens.map((token) => (
                    <span
                      key={token}
                      className="rounded bg-zinc-50 dark:bg-zinc-905 border border-zinc-200 dark:border-zinc-800 px-2.5 py-0.5 text-xs font-semibold font-mono text-indigo-650 dark:text-indigo-300"
                    >
                      {token}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* CLI instruction */}
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-900 bg-white dark:bg-zinc-950 p-6 space-y-4 shadow-xs">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
                <Terminal className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                Installation CLI
              </h3>
              <div className="flex items-center justify-between rounded-lg bg-zinc-50 dark:bg-zinc-900 px-4 py-3 border border-zinc-200 dark:border-zinc-800 font-mono text-sm text-zinc-800 dark:text-zinc-200">
                <span>{cliCommand}</span>
                <button
                  onClick={() => copyToClipboard(cliCommand, "cli")}
                  className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50 transition-colors cursor-pointer"
                >
                  {copiedCli ? (
                    <Check className="h-4.5 w-4.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-4.5 w-4.5" />
                  )}
                </button>
              </div>
            </div>

          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 p-1 border border-zinc-200 dark:border-zinc-800">
              <span className="px-3 py-1.5 text-xs font-semibold text-zinc-800 dark:text-white bg-white dark:bg-zinc-800 rounded-md border border-zinc-200 dark:border-zinc-700 shadow-xs">
                {currentFile.name}
              </span>
            </div>

            <button
              onClick={() => copyToClipboard(currentFile.code, "code")}
              className="flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-50 cursor-pointer"
            >
              {copiedText ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                  Copied Code!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy component
                </>
              )}
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-700 dark:text-zinc-300 leading-5">
            <pre className="max-h-[600px] overflow-y-auto pr-4">
              {currentFile.code.split("\n").map((line: string, i: number) => (
                <div key={i} className="table-row">
                  <span className="table-cell pr-4 text-right text-zinc-400 dark:text-zinc-700 select-none w-8">{i + 1}</span>
                  <span className="table-cell">{line}</span>
                </div>
              ))}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
