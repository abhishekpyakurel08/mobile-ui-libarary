"use client";

import React, { useState } from "react";
import { Smartphone, Terminal, Copy, Check, ArrowRight, Search, Heart, User, Home, Briefcase, MessageSquare, ChevronRight } from "lucide-react";

// Templates data based on the uploaded images
const templates = [
  {
    id: "frutia",
    name: "Frutia — Beverage E-Commerce",
    category: "Store / Catalog",
    badgeColor: "bg-red-500/10 text-red-400 border-red-500/20",
    description: "Vibrant and punchy e-commerce app mockup designed for beverage brand cataloging, fruit details, and slide-to-confirm checkout actions.",
    screens: ["Splash Landing", "Product Detail", "Interactive Shopping Cart"],
    composedOf: ["button", "card", "avatar", "chip", "slider"],
    cliCommand: "npx mobileui add template-frutia",
    primaryColor: "#f43f5e",
    codeSnippets: {
      "react-native": `// React Native: FrutiaApp.tsx
import React from 'react';
import { View, ScrollView, Image, Text, TouchableOpacity } from 'react-native';
import { Button, Card, Chip } from './components';

export default function FrutiaApp() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#800000' }}>
      <View style={{ padding: 24, alignItems: 'center' }}>
        <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#fff' }}>Fuel Your Energy.</Text>
        <Image source={{ uri: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97' }} style={{ width: 220, height: 300, marginVertical: 32 }} />
        <Button label="Add to Cart" onPress={() => console.log('Added')} variant="primary" />
      </View>
    </ScrollView>
  );
}`,
      "flutter": `// Flutter: frutia_app.dart
import 'package:flutter/material.dart';
import 'components/button.dart';

class FrutiaApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Color(0xFF800000),
      body: SingleChildScrollView(
        child: Padding(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            children: [
              Text('Fuel Your Energy.', style: TextStyle(fontSize: 28, color: Colors.white, fontWeight: FontWeight.bold)),
              Image.network('https://images.unsplash.com/photo-1622483767028-3f66f32aef97', height: 300),
              MobileButton(label: 'Add to Cart', onPressed: () => print('Cart')),
            ],
          ),
        ),
      ),
    );
  }
}`
    }
  },
  {
    id: "fitlife",
    name: "FitLife — Wellness Dashboard",
    category: "Fitness / Health",
    badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    description: "Compact fitness tracking dashboard outlining daily goals, caloric tracking grids, calendar schedules, and detailed exercise lists.",
    screens: ["Daily Challenge", "Profile Progress Statistics", "Yoga Session Detail"],
    composedOf: ["card", "avatar", "segmented-control", "divider", "stepper"],
    cliCommand: "npx mobileui add template-fitlife",
    primaryColor: "#a855f7",
    codeSnippets: {
      "react-native": `// React Native: FitLifeApp.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { Card, SegmentedControl, Stepper } from './components';

export default function FitLifeApp() {
  return (
    <View style={{ flex: 1, backgroundColor: '#f5f3ff', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Daily Challenge</Text>
      <Card style={{ marginVertical: 15 }}>
        <Text>Start Weight: 53.3kg</Text>
        <Text>Goal: 50.0kg</Text>
      </Card>
      <SegmentedControl options={['Today', 'Week', 'Month']} />
    </View>
  );
}`,
      "flutter": `// Flutter: fitlife_app.dart
import 'package:flutter/material.dart';
import 'components/card.dart';

class FitLifeApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Color(0xFFF5F3FF),
      body: Padding(
        padding: const EdgeInsets.all(20.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Daily Challenge', style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
            MobileCard(
              child: Column(
                children: [
                  Text('Start Weight: 53.3kg'),
                  Text('Goal: 50.0kg'),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}`
    }
  },
  {
    id: "workly",
    name: "Workly — Jobs Finder",
    category: "Professional / Social",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    description: "Professional job board directory layout. Displays active job search cards, salary ranges, candidate profile headers, and direct messenger feeds.",
    screens: ["User Profile Settings", "Design Jobs Search Feed", "Chat Messenger Panel"],
    composedOf: ["card", "button", "input", "chip", "chat-bubble"],
    cliCommand: "npx mobileui add template-workly",
    primaryColor: "#10b981",
    codeSnippets: {
      "react-native": `// React Native: WorklyApp.tsx
import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { Card, Chip, Button } from './components';

export default function WorklyApp() {
  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff', padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Popular Jobs</Text>
      <Card style={{ padding: 16, marginTop: 12 }}>
        <Text style={{ fontWeight: 'bold' }}>UX Designer</Text>
        <Text style={{ color: '#10b981' }}>$3K - $4K / month</Text>
        <Button label="Apply Now" onPress={() => {}} />
      </Card>
    </View>
  );
}`,
      "flutter": `// Flutter: workly_app.dart
import 'package:flutter/material.dart';
import 'components/card.dart';
import 'components/button.dart';

class WorklyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          children: [
            Text('Popular Jobs', style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
            MobileCard(
              child: Column(
                children: [
                  Text('UX Designer', style: TextStyle(fontWeight: FontWeight.bold)),
                  Text('\$3K - \$4K', style: TextStyle(color: Colors.green)),
                  MobileButton(label: 'Apply', onPressed: () {}),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}`
    }
  },
  {
    id: "nobank",
    name: "NoBank — Neo-Fintech Onboarding",
    category: "Fintech / Banking",
    badgeColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    description: "Ultra-minimalist modern banking system layout. Focuses on graphic onboarding displays, pricing cards, and simple action entry points.",
    screens: ["Fintech Onboarding Onramps", "Account Plan Selector", "Completion Portal"],
    composedOf: ["button", "card", "divider", "empty-state"],
    cliCommand: "npx mobileui add template-nobank",
    primaryColor: "#6366f1",
    codeSnippets: {
      "react-native": `// React Native: NoBankApp.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { Button, Card } from './components';

export default function NoBankApp() {
  return (
    <View style={{ flex: 1, backgroundColor: '#fafafa', padding: 24, justifyContent: 'center' }}>
      <Text style={{ fontSize: 26, fontWeight: '800', textAlign: 'center' }}>The first bank without a bank</Text>
      <Card style={{ marginVertical: 32, padding: 20 }}>
        <Text style={{ fontWeight: 'bold' }}>noblack plan</Text>
        <Text style={{ color: '#6366f1' }}>4.99/mo</Text>
      </Card>
      <Button label="Enter Account" onPress={() => {}} />
    </View>
  );
}`,
      "flutter": `// Flutter: nobank_app.dart
import 'package:flutter/material.dart';
import 'components/button.dart';

class NoBankApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Color(0xFFFAFAFA),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Text('The first bank without a bank', style: TextStyle(fontSize: 26, fontWeight: FontWeight.w800)),
              MobileButton(label: 'Enter Account', onPressed: () {}),
            ],
          ),
        ),
      ),
    );
  }
}`
    }
  },
  {
    id: "orbix",
    name: "Orbix — Real Estate Booking",
    category: "Real Estate / Travel",
    badgeColor: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    description: "Highly polished apartment searching layout complete with visual card details, calendar-based reservation triggers, and card payment screens.",
    screens: ["Property Detail Guide", "Calendar Booking Matrix", "Credit Card Payment Details"],
    composedOf: ["card", "button", "input", "date-time-picker", "toast-snackbar"],
    cliCommand: "npx mobileui add template-orbix",
    primaryColor: "#ea580c",
    codeSnippets: {
      "react-native": `// React Native: OrbixApp.tsx
import React from 'react';
import { View, Text, Image } from 'react-native';
import { Button, Card, DateTimePicker } from './components';

export default function OrbixApp() {
  return (
    <View style={{ flex: 1, backgroundColor: '#fcfcfc', padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Property Details</Text>
      <Card style={{ marginVertical: 16 }}>
        <Image source={{ uri: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6' }} style={{ height: 180, borderRadius: 12 }} />
        <Text style={{ fontWeight: 'bold', marginTop: 8 }}>Romance Living Rooms</Text>
        <Text>$5,864.00</Text>
      </Card>
      <Button label="Book Now" onPress={() => {}} />
    </View>
  );
}`,
      "flutter": `// Flutter: orbix_app.dart
import 'package:flutter/material.dart';
import 'components/button.dart';
import 'components/card.dart';

class OrbixApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Color(0xFFFCFCFC),
      body: Padding(
        padding: const EdgeInsets.all(20.0),
        child: Column(
          children: [
            Text('Property Details', style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
            MobileCard(
              child: Column(
                children: [
                  Text('Romance Living Rooms'),
                  Text('\$5,864.00'),
                ],
              ),
            ),
            MobileButton(label: 'Book Now', onPressed: () {}),
          ],
        ),
      ),
    );
  }
}`
    }
  }
];

export default function TemplatesPage() {
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0]);
  const [activePlatform, setActivePlatform] = useState<"react-native" | "flutter">("react-native");
  const [copied, setCopied] = useState(false);

  const handleCopyCmd = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper to render the live mobile preview matching the user reference design images
  const renderDeviceMock = () => {
    switch (selectedTemplate.id) {
      case "frutia":
        return (
          <div className="h-full flex flex-col justify-between pt-6 pb-2 text-white bg-gradient-to-b from-red-950 via-rose-900 to-red-950">
            {/* Header */}
            <div className="px-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-[10px]">AS</span>
                <div>
                  <span className="text-[7px] text-zinc-400 block leading-tight">Good Morning</span>
                  <span className="text-[9px] font-bold block leading-tight">Alex Sam</span>
                </div>
              </div>
              <span className="h-6 w-6 rounded-full bg-white/10 flex items-center justify-center text-xs">🔔</span>
            </div>

            {/* Welcome title */}
            <div className="px-4 mt-4">
              <h3 className="text-sm font-extrabold font-serif text-white leading-tight">Welcome Back</h3>
              {/* Search input mock */}
              <div className="mt-2.5 flex items-center gap-1 bg-white/10 rounded-lg px-2.5 py-1.5 border border-white/5 text-[9px] text-zinc-350">
                <Search className="h-3 w-3 text-zinc-400" />
                <span>Search energizing drinks...</span>
              </div>
            </div>

            {/* Categories */}
            <div className="px-4 mt-3 flex gap-1.5">
              <span className="bg-black/60 border border-white/10 px-2 py-1 rounded-full text-[8px] font-bold text-rose-400">🥤 Energy Drinks</span>
              <span className="bg-white/5 px-2 py-1 rounded-full text-[8px] text-zinc-350">☕ Coffee</span>
            </div>

            {/* Products grid */}
            <div className="px-4 mt-4 flex-1 space-y-3">
              <span className="text-[8px] font-bold text-zinc-400 tracking-wider">POPULAR DRINKS</span>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white/5 border border-white/5 rounded-xl p-2 flex flex-col items-center">
                  <div className="h-16 w-8 bg-gradient-to-tr from-rose-500 to-orange-500 rounded-md relative flex items-center justify-center text-[8px] font-black text-white italic">CAN</div>
                  <span className="text-[9px] font-bold mt-2 text-zinc-200">Soda pack</span>
                  <span className="text-[8px] text-rose-400 font-bold mt-0.5">$15.0</span>
                </div>
                <div className="bg-white/5 border border-white/5 rounded-xl p-2 flex flex-col items-center">
                  <div className="h-16 w-8 bg-gradient-to-tr from-orange-400 to-amber-500 rounded-md relative flex items-center justify-center text-[8px] font-black text-white italic">JUICE</div>
                  <span className="text-[9px] font-bold mt-2 text-zinc-200">Orange Juice</span>
                  <span className="text-[8px] text-rose-400 font-bold mt-0.5">$12.0</span>
                </div>
              </div>
            </div>

            {/* Bottom Nav Bar */}
            <div className="border-t border-white/10 bg-black/40 backdrop-blur px-6 py-2.5 flex justify-between items-center rounded-b-[32px]">
              <Home className="h-4.5 w-4.5 text-rose-400" />
              <Heart className="h-4.5 w-4.5 text-zinc-500" />
              <User className="h-4.5 w-4.5 text-zinc-500" />
            </div>
          </div>
        );

      case "fitlife":
        return (
          <div className="h-full flex flex-col justify-between pt-6 pb-2 text-zinc-100 bg-zinc-950">
            {/* Top header */}
            <div className="px-4 flex justify-between items-center">
              <div>
                <span className="text-[8px] text-zinc-500 block">Today is 25 Nov</span>
                <span className="text-[10px] font-bold block text-white">Hello, Sandra Glam</span>
              </div>
              <span className="h-6 w-6 rounded-full bg-zinc-800 flex items-center justify-center text-xs">🧘‍♀️</span>
            </div>

            {/* Daily stats card */}
            <div className="px-4 mt-3">
              <div className="bg-gradient-to-r from-purple-950 to-indigo-950 border border-purple-900/40 rounded-xl p-3 space-y-2">
                <span className="text-[8px] text-purple-400 font-bold block uppercase tracking-wider">Daily challenge</span>
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-[7px] text-zinc-400 block">Goal: 740 kcal</span>
                    <span className="text-sm font-black text-white block mt-0.5">50.0 kg</span>
                  </div>
                  <span className="text-[8px] text-zinc-400">Start: 53.3kg</span>
                </div>
              </div>
            </div>

            {/* Calendar list */}
            <div className="px-4 mt-3 space-y-1.5">
              <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-wider block">Your Plan</span>
              <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
                {["22", "23", "24", "25"].map((d, idx) => (
                  <div
                    key={d}
                    className={`flex-1 min-w-[36px] py-1.5 rounded-lg flex flex-col items-center border ${
                      idx === 3 ? "bg-purple-600 border-purple-500 text-white" : "bg-zinc-900 border-zinc-800 text-zinc-400"
                    }`}
                  >
                    <span className="text-[6px] uppercase font-bold text-zinc-500">Wed</span>
                    <span className="text-[9px] font-extrabold">{d}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Plan boxes */}
            <div className="px-4 flex-1 space-y-2.5 mt-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-amber-500/10 border border-amber-500/20 p-2.5 rounded-xl space-y-1">
                  <span className="text-[9px] font-bold text-amber-300 block">Yoga Group</span>
                  <span className="text-[7px] text-zinc-400 block">25 Nov • 14:00</span>
                  <div className="h-1 bg-amber-500 rounded-full w-2/3 mt-2" />
                </div>
                <div className="bg-sky-500/10 border border-sky-500/20 p-2.5 rounded-xl space-y-1">
                  <span className="text-[9px] font-bold text-sky-300 block">Balance</span>
                  <span className="text-[7px] text-zinc-400 block">28 Nov • 16:00</span>
                  <div className="h-1 bg-sky-500 rounded-full w-1/3 mt-2" />
                </div>
              </div>
            </div>

            {/* Bottom Nav Bar */}
            <div className="border-t border-zinc-900 bg-zinc-950/80 px-6 py-2.5 flex justify-between items-center rounded-b-[32px]">
              <Home className="h-4.5 w-4.5 text-purple-400" />
              <Briefcase className="h-4.5 w-4.5 text-zinc-600" />
              <User className="h-4.5 w-4.5 text-zinc-600" />
            </div>
          </div>
        );

      case "workly":
        return (
          <div className="h-full flex flex-col justify-between pt-6 pb-2 text-zinc-300 bg-zinc-950">
            {/* Top profile Header */}
            <div className="px-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="h-7 w-7 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-xs">👩‍💻</span>
                <div>
                  <span className="text-[10px] font-bold text-white block">Maria Gouse</span>
                  <span className="text-[7px] text-zinc-500 block">Toronto, Canada</span>
                </div>
              </div>
              <span className="text-xs">📤</span>
            </div>

            {/* Main Job Seek Card */}
            <div className="px-4 mt-4 space-y-3 flex-1">
              <span className="text-[8px] font-bold text-zinc-500 tracking-wider">POPULAR JOBS</span>
              
              {/* Spotify Card */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold text-white block">UX Designer</span>
                    <span className="text-[8px] text-zinc-400 block">Spotify • Remote</span>
                  </div>
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[7px] font-bold px-1.5 py-0.5 rounded">Full-time</span>
                </div>
                <div className="flex justify-between items-center pt-1">
                  <span className="text-[9px] font-bold text-emerald-400">$3K - $4K /mo</span>
                  <span className="text-[8px] text-zinc-500">2 days ago</span>
                </div>
              </div>

              {/* Reddit Card */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold text-white block">Product Designer</span>
                    <span className="text-[8px] text-zinc-400 block">Reddit • Hybrid</span>
                  </div>
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[7px] font-bold px-1.5 py-0.5 rounded">Full-time</span>
                </div>
                <div className="flex justify-between items-center pt-1">
                  <span className="text-[9px] font-bold text-emerald-400">$2K - $3K /mo</span>
                  <span className="text-[8px] text-zinc-500">1 week ago</span>
                </div>
              </div>
            </div>

            {/* Bottom Nav Bar */}
            <div className="border-t border-zinc-900 bg-zinc-950/80 px-6 py-2.5 flex justify-between items-center rounded-b-[32px]">
              <Home className="h-4.5 w-4.5 text-zinc-500" />
              <Briefcase className="h-4.5 w-4.5 text-emerald-400" />
              <MessageSquare className="h-4.5 w-4.5 text-zinc-500" />
            </div>
          </div>
        );

      case "nobank":
        return (
          <div className="h-full flex flex-col justify-between pt-6 pb-6 text-zinc-950 bg-zinc-50">
            {/* Header logo */}
            <div className="px-6 flex justify-between items-center">
              <span className="text-[8px] font-extrabold text-zinc-400 tracking-wider">NOBANK</span>
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-950" />
            </div>

            {/* Graphic Illustration Onboarding */}
            <div className="px-6 mt-6 flex-1 flex flex-col justify-center space-y-4">
              <div className="h-28 w-full rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex flex-col items-center justify-center p-4 relative overflow-hidden">
                <span className="text-2xl">💳</span>
                <span className="text-[9px] text-indigo-600 font-bold mt-2">Zero Account Fees</span>
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-black tracking-tight leading-tight text-zinc-950">
                  The first bank without a bank
                </h3>
                <p className="text-[9.5px] text-zinc-400 leading-relaxed">
                  Join the nobank experience, entirely online, no hidden rules.
                </p>
              </div>
            </div>

            {/* Pricing details */}
            <div className="px-6 space-y-2 mt-4">
              <div className="flex justify-between items-center bg-white border border-zinc-200 p-2.5 rounded-xl">
                <div>
                  <span className="text-[10px] font-bold block text-zinc-900">noblack plan</span>
                  <span className="text-[8px] text-zinc-400 block">Unlimited spaces</span>
                </div>
                <span className="text-[9px] font-black text-indigo-600">4.99€ /mo</span>
              </div>
            </div>

            {/* Action button */}
            <div className="px-6 mt-4">
              <button className="w-full h-9 bg-zinc-950 text-white rounded-lg text-xs font-bold transition-all active:scale-95">
                Enter Onboarding
              </button>
            </div>
          </div>
        );

      case "orbix":
        return (
          <div className="h-full flex flex-col justify-between pt-6 pb-2 text-zinc-800 bg-slate-50">
            {/* Top header welcome */}
            <div className="px-4 flex justify-between items-center">
              <div>
                <span className="text-[8px] text-zinc-400 block leading-tight">NYC, United States 📍</span>
                <span className="text-[10px] font-black block text-zinc-900 leading-tight">Hey Orbix 👋</span>
              </div>
              <span className="h-6 w-6 rounded-full bg-zinc-200 flex items-center justify-center text-xs">🔔</span>
            </div>

            {/* Categories filter */}
            <div className="px-4 mt-3 flex gap-1">
              <span className="bg-zinc-900 text-white text-[7.5px] font-bold px-2 py-0.5 rounded-full">Rent</span>
              <span className="bg-zinc-200 text-zinc-600 text-[7.5px] font-semibold px-2 py-0.5 rounded-full">Buy</span>
              <span className="bg-zinc-200 text-zinc-600 text-[7.5px] font-semibold px-2 py-0.5 rounded-full">Sell</span>
            </div>

            {/* Listing item card details */}
            <div className="px-4 mt-3 flex-1 space-y-2">
              <div className="bg-white border border-zinc-100 rounded-2xl p-2 space-y-2 shadow-sm">
                <div className="h-20 w-full bg-slate-300 rounded-lg relative flex items-center justify-center text-zinc-500 text-[10px]">
                  [ Romance Living Room ]
                  <span className="absolute top-1 right-1 bg-black/60 px-1 rounded text-[7px] text-white">⭐ 4.8</span>
                </div>
                <div>
                  <h4 className="text-[9px] font-bold text-zinc-900">Romance Living Rooms</h4>
                  <span className="text-[7.5px] text-zinc-400 block">32 W 32nd St, New York</span>
                  <div className="flex justify-between items-center mt-2 pt-1.5 border-t border-zinc-50">
                    <span className="text-[9px] font-black text-zinc-900">$5,864.00</span>
                    <span className="text-[7px] text-zinc-500">1200 sq.ft</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Book Now trigger */}
            <div className="px-4 pb-2">
              <button className="w-full h-8 bg-zinc-950 text-white rounded-lg text-[9px] font-bold flex items-center justify-center gap-1">
                Book Visit <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col lg:flex-row gap-8 px-6 py-10">
      {/* 1. Left Side Directory (4 cols) */}
      <div className="w-full lg:w-4/12 space-y-6 shrink-0">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-650 dark:text-indigo-400">
            <Smartphone className="h-3.5 w-3.5" />
            <span>Premium Mocks</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            Screen Templates
          </h1>
          <p className="text-zinc-550 dark:text-zinc-400 text-xs sm:text-sm">
            Copy complete mobile app screens built by combining MobileUI design tokens and native components. Inspired by modern user experiences.
          </p>
        </div>

        <div className="space-y-4">
          {templates.map((tpl) => (
            <button
              key={tpl.id}
              onClick={() => setSelectedTemplate(tpl)}
              className={`w-full text-left rounded-xl border p-4.5 transition-all flex flex-col gap-3 group cursor-pointer ${
                selectedTemplate.id === tpl.id
                  ? "border-zinc-950 bg-zinc-100 dark:border-zinc-300 dark:bg-zinc-900/60"
                  : "border-zinc-200 bg-zinc-50 hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-900 dark:bg-zinc-950 dark:hover:border-zinc-800 dark:hover:bg-zinc-900/30"
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${tpl.badgeColor}`}>
                  {tpl.category}
                </span>
                <span className="text-[10px] text-zinc-500 flex items-center gap-1 group-hover:text-zinc-900 dark:group-hover:text-zinc-300 transition-colors">
                  View Source <ArrowRight className="h-3 w-3" />
                </span>
              </div>

              <div>
                <h3 className="text-sm font-bold text-zinc-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400 transition-colors">
                  {tpl.name}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                  {tpl.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-zinc-200 dark:border-zinc-900/60">
                {tpl.composedOf.map((comp) => (
                  <span key={comp} className="bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400 text-[9px] font-mono px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800">
                    {comp}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Center: Phone Viewport Preview (4 cols) */}
      <div className="w-full lg:w-4/12 flex justify-center shrink-0">
        <div className="w-full max-w-[340px] rounded-[40px] border-8 border-zinc-200 bg-zinc-100 dark:border-zinc-900 dark:bg-zinc-950 p-5 shadow-2xl relative overflow-hidden aspect-[9/18]">
          {/* Phone Notch/Island */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 h-5 w-28 rounded-full bg-zinc-200 dark:bg-zinc-900 z-20 flex items-center justify-center">
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-300 dark:bg-zinc-800 absolute right-4" />
          </div>

          {/* Simulated Device Viewport */}
          <div className="h-full relative z-10 rounded-[28px] overflow-hidden">
            {renderDeviceMock()}
          </div>
        </div>
      </div>

      {/* 3. Right Side: CLI & Code Snippet (4 cols) */}
      <div className="flex-1 space-y-4">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-950 p-5 space-y-5 flex flex-col justify-between h-full">
          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block">Components Composed</span>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {selectedTemplate.composedOf.map((comp) => (
                  <span key={comp} className="bg-zinc-100 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 text-[10px] font-mono px-2.5 py-1 rounded border border-zinc-200 dark:border-zinc-800">
                    {comp}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block">CLI Installation Command</span>
              <div className="rounded-lg bg-zinc-100 p-3 border border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2 overflow-hidden">
                  <Terminal className="h-4 w-4 text-zinc-450 dark:text-zinc-500 shrink-0" />
                  <code className="text-xs font-mono text-zinc-800 dark:text-zinc-300 truncate">{selectedTemplate.cliCommand}</code>
                </div>
                <button
                  onClick={() => handleCopyCmd(selectedTemplate.cliCommand)}
                  className="flex items-center gap-1 rounded bg-white border border-zinc-200 hover:bg-zinc-100 dark:bg-zinc-950 dark:border-zinc-800 dark:hover:bg-zinc-800 px-3 py-1.5 text-[11px] font-semibold text-zinc-800 dark:text-zinc-300 transition-all active:scale-95 cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="border-t border-zinc-200 dark:border-zinc-900 pt-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block">Source Code Preview</span>
                <div className="flex items-center gap-1 bg-zinc-100/50 border border-zinc-200 dark:bg-zinc-900/50 dark:border-zinc-800 p-1 rounded-lg">
                  <button
                    onClick={() => setActivePlatform("react-native")}
                    className={`px-2.5 py-1 text-[10.5px] font-semibold rounded transition-colors cursor-pointer ${
                      activePlatform === "react-native"
                        ? "bg-zinc-200 text-zinc-950 dark:bg-zinc-800 dark:text-zinc-100"
                        : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-550 dark:hover:text-zinc-300"
                    }`}
                  >
                    RN
                  </button>
                  <button
                    onClick={() => setActivePlatform("flutter")}
                    className={`px-2.5 py-1 text-[10.5px] font-semibold rounded transition-colors cursor-pointer ${
                      activePlatform === "flutter"
                        ? "bg-zinc-200 text-zinc-950 dark:bg-zinc-800 dark:text-zinc-100"
                        : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-550 dark:hover:text-zinc-300"
                    }`}
                  >
                    Flutter
                  </button>
                </div>
              </div>

              {/* Source code preview box */}
              <div className="border border-zinc-200 dark:border-zinc-900 rounded-lg overflow-hidden flex flex-col">
                <div className="bg-zinc-100/80 dark:bg-zinc-950/80 px-4 py-1.5 text-[10px] font-mono text-zinc-500 border-b border-zinc-200 dark:border-zinc-900 flex justify-between items-center">
                  <span>{activePlatform === "flutter" ? `${selectedTemplate.id}_app.dart` : `${selectedTemplate.id.charAt(0).toUpperCase() + selectedTemplate.id.slice(1)}App.tsx`}</span>
                </div>
                <div className="p-4 bg-zinc-100/10 dark:bg-zinc-900/10 font-mono text-[10.5px] text-zinc-800 dark:text-zinc-450 leading-relaxed overflow-x-auto h-[230px]">
                  <pre>{selectedTemplate.codeSnippets[activePlatform]}</pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
