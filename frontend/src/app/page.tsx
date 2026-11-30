"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Flame,
  Film,
  BookOpen,
  UtensilsCrossed,
  Trophy,
  CalendarDays,
  ArrowRight,
  CheckCircle2,
  Star,
  ShieldCheck,
  Clock,
  ChefHat,
  Play,
  Users,
  Heart,
  Zap,
  MapPin,
  Check,
  Quote,
} from "lucide-react";

export default function HomePage() {
  const [demoIngredients] = useState([
    "Paneer",
    "Tomatoes",
    "Capsicum",
    "Garlic",
    "Cream",
  ]);

  return (
    <div className="bg-[#FDFBF7] dark:bg-[#0D1511] min-h-screen">

      {/* ─── 1. HERO SECTION ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-14 pb-24 lg:pt-24 lg:pb-32">
        {/* Background gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFFBEB] via-[#FDFBF7] to-[#F0FDF4] dark:from-[#0D1511] dark:via-[#0D1511] dark:to-[#13211A] -z-10" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#9A3412]/8 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-[#059669]/8 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">

            {/* Left: Text + CTAs */}
            <div className="lg:col-span-7 space-y-7 text-center lg:text-left">

              {/* Animated badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#9A3412]/15 to-[#EA580C]/10 border border-[#9A3412]/25 text-[#9A3412] dark:text-[#EA580C] text-xs font-bold tracking-widest uppercase animate-pulse">
                <Sparkles className="w-3.5 h-3.5 text-[#EA580C]" />
                Next-Gen AI Culinary Ecosystem
              </div>

              {/* Main heading */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-[#0F172A] dark:text-white tracking-tight leading-[1.08]">
                Discover. Create.{" "}
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9A3412] via-[#C2410C] to-[#EA580C]">
                  Cook. Connect.
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-stone-600 dark:text-stone-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Transform pantry ingredients into Michelin-grade recipes with AI.
                Watch 9:16 food Reels, preserve ancestral heritage, and connect
                with India's best verified chefs.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-1">
                <Link
                  href="/ai-kitchen"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-[#9A3412] via-[#C2410C] to-[#EA580C] text-white font-black text-base hover:shadow-xl hover:shadow-[#9A3412]/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-2.5"
                >
                  <Sparkles className="w-5 h-5" />
                  Try AI Kitchen Free
                </Link>
                <Link
                  href="/reels"
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl border-2 border-stone-200 dark:border-[#253D31] bg-white dark:bg-[#13211A] text-stone-800 dark:text-white font-black text-base hover:border-[#C2410C] hover:bg-stone-50 dark:hover:bg-[#1a2e22] transition-all flex items-center justify-center gap-2.5"
                >
                  <Play className="w-5 h-5 text-[#EA580C] fill-[#EA580C]" />
                  Watch Food Reels
                </Link>
              </div>

              {/* Trust badges */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-stone-500 dark:text-stone-400 font-semibold">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#059669]" />
                  <span>Allergen Guard</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                  <span>Verified Chefs</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span>Bayesian Anti-Gaming</span>
                </div>
              </div>
            </div>

            {/* Right: Mock AI Kitchen Card */}
            <div className="lg:col-span-5">
              <div className="relative bg-white dark:bg-[#13211A] rounded-3xl p-6 sm:p-8 shadow-2xl shadow-stone-200/60 dark:shadow-black/40 border border-[#F2E6E2] dark:border-[#253D31] space-y-5">

                {/* Badge */}
                <div className="absolute -top-3.5 -right-3.5 bg-[#059669] text-white text-[10px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-lg shadow-[#059669]/30">
                  ✦ Live AI
                </div>

                {/* Ingredients */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[#9A3412] dark:text-[#EA580C] font-bold text-sm">
                    <ChefHat className="w-5 h-5" />
                    <span>What's in your kitchen?</span>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {demoIngredients.map((ing, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-[#FFFBEB] to-[#FFF7ED] dark:from-[#1a2e22] dark:to-[#1a2e22] text-[#9A3412] dark:text-[#EA580C] text-xs font-semibold border border-[#F2E6E2] dark:border-[#253D31]"
                      >
                        {ing}
                      </span>
                    ))}
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-stone-100 dark:bg-[#1a2e22] text-stone-400 text-xs font-semibold border border-stone-200 dark:border-[#253D31]">
                      + Add more…
                    </span>
                  </div>
                </div>

                {/* Thinking state */}
                <div className="flex items-center gap-2 text-xs text-[#059669] font-semibold">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-[#059669] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-[#059669] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-[#059669] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                  Generating 3 recipes with cross-cuisine fusion…
                </div>

                {/* Recipe preview card */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-[#FFF7F5] to-[#FFF1EE] dark:from-[#1f1510] dark:to-[#1a1210] border border-[#F2E6E2] dark:border-[#3a2010] space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-stone-500 dark:text-stone-400">Top Result</span>
                    <span className="text-[#059669] font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> 100% Cookable
                    </span>
                  </div>
                  <h4 className="font-display font-bold text-[#0F172A] dark:text-white text-base leading-tight">
                    Artisanal Paneer Sauté with Tangy Tomato Glaze
                  </h4>
                  <div className="flex items-center gap-3 text-xs text-stone-500 dark:text-stone-400">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 20 min</span>
                    <span>•</span>
                    <span>340 kcal</span>
                    <span>•</span>
                    <span className="text-[#059669] font-semibold">Nut Free</span>
                  </div>
                  <div className="flex gap-1.5 flex-wrap">
                    {["Vegetarian", "High Protein", "Quick Cook"].map((tag) => (
                      <span key={tag} className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#059669]/10 text-[#059669] border border-[#059669]/20">{tag}</span>
                    ))}
                  </div>
                </div>

                <Link
                  href="/ai-kitchen"
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#0F172A] to-[#1E293B] dark:from-[#059669] dark:to-[#047857] text-white font-black text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <span>Launch Full AI Kitchen Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── 2. STATS BAR ────────────────────────────────────────────── */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-20">
        <div className="rounded-3xl bg-white/80 dark:bg-[#13211A]/90 backdrop-blur-xl border border-white/60 dark:border-[#253D31] shadow-xl shadow-stone-200/50 dark:shadow-black/30 px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
            {[
              { value: "50,000+", label: "Recipes", icon: BookOpen, color: "text-[#C2410C]" },
              { value: "120K+", label: "Food Lovers", icon: Heart, color: "text-[#9A3412]" },
              { value: "200+", label: "Verified Chefs", icon: ChefHat, color: "text-[#059669]" },
              { value: "15K+", label: "Heritage Recipes", icon: Star, color: "text-amber-600" },
            ].map((stat, i) => (
              <div
                key={i}
                className={`flex flex-col items-center text-center px-4 ${i < 3 ? "md:border-r md:border-stone-100 dark:md:border-[#253D31]" : ""}`}
              >
                <stat.icon className={`w-6 h-6 mb-2 ${stat.color}`} />
                <div className={`text-3xl sm:text-4xl font-black ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-sm text-stone-500 dark:text-stone-400 font-semibold mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. CORE FEATURES GRID ───────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#059669]/10 border border-[#059669]/20 text-[#059669] text-xs font-bold uppercase tracking-widest">
            <Zap className="w-3.5 h-3.5" />
            Comprehensive Platform
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#0F172A] dark:text-white tracking-tight">
            Everything Food Lovers Need
          </h2>
          <p className="text-stone-600 dark:text-stone-400 text-base sm:text-lg leading-relaxed">
            From zero-waste AI recipe generation to viral short videos and
            ancestral heritage preservation — all in one ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Sparkles,
              bg: "bg-[#9A3412]/10",
              iconColor: "text-[#9A3412]",
              borderHover: "hover:border-[#9A3412]/30",
              title: "AI Kitchen",
              desc: "Feed in pantry ingredients. Our culinary AI adapts to cooking time, equipment, taste profiles, and performs cross-cuisine fusion with verified allergen checks.",
              link: "/ai-kitchen",
              linkText: "Generate recipes",
              linkColor: "text-[#9A3412] hover:text-[#C2410C]",
            },
            {
              icon: Film,
              bg: "bg-[#C2410C]/10",
              iconColor: "text-[#C2410C]",
              borderHover: "hover:border-[#C2410C]/30",
              title: "EpiCho Reels",
              desc: "Immersive full-screen vertical food videos. Every cooking reel links directly to a structured, downloadable recipe with ingredient list.",
              link: "/reels",
              linkText: "Explore reels",
              linkColor: "text-[#C2410C] hover:text-[#9A3412]",
            },
            {
              icon: CalendarDays,
              bg: "bg-[#059669]/10",
              iconColor: "text-[#059669]",
              borderHover: "hover:border-[#059669]/30",
              title: "Meal Planner",
              desc: "Drag-and-drop weekly meal planning with automatic grocery list generation. Connects to Blinkit, Zepto, and Instamart.",
              link: "/meal-planner",
              linkText: "Plan your week",
              linkColor: "text-[#059669] hover:text-emerald-700",
            },
            {
              icon: BookOpen,
              bg: "bg-amber-500/10",
              iconColor: "text-amber-700",
              borderHover: "hover:border-amber-300",
              title: "Grandmother's Recipes",
              desc: "Preserve sacred family traditions. Document ancestral origin stories with original measurements like 'chutki' and 'katori' — standardized by AI.",
              link: "/heritage",
              linkText: "Browse heritage",
              linkColor: "text-amber-700 hover:text-amber-900",
            },
            {
              icon: UtensilsCrossed,
              bg: "bg-blue-500/10",
              iconColor: "text-blue-700",
              borderHover: "hover:border-blue-300",
              title: "Restaurant Discovery",
              desc: "Discover verified restaurants with live menus, FSSAI-verified ratings, and chef portfolios. Business portals with analytics dashboard.",
              link: "/restaurants",
              linkText: "Discover restaurants",
              linkColor: "text-blue-700 hover:text-blue-900",
            },
            {
              icon: Trophy,
              bg: "bg-purple-500/10",
              iconColor: "text-purple-700",
              borderHover: "hover:border-purple-300",
              title: "Bayesian Rankings",
              desc: "Unbought, unbribed rankings powered by Bayesian scoring. Our algorithm surfaces under-discovered high-quality gems every 48 hours.",
              link: "/rankings",
              linkText: "View leaderboards",
              linkColor: "text-purple-700 hover:text-purple-900",
            },
          ].map((card, i) => (
            <div
              key={i}
              className={`bg-white dark:bg-[#13211A] p-8 rounded-3xl border border-[#F2E6E2] dark:border-[#253D31] ${card.borderHover} hover:shadow-2xl hover:shadow-stone-200/60 dark:hover:shadow-black/40 hover:-translate-y-1 transition-all duration-300 space-y-4 group`}
            >
              <div
                className={`w-12 h-12 rounded-2xl ${card.bg} ${card.iconColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}
              >
                <card.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-[#0F172A] dark:text-white">
                {card.title}
              </h3>
              <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed">
                {card.desc}
              </p>
              <Link
                href={card.link}
                className={`inline-flex items-center gap-1.5 text-sm font-bold ${card.linkColor} transition-colors`}
              >
                {card.linkText} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 4. HOW IT WORKS ─────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-[#F0FDF4] to-[#FDFBF7] dark:from-[#0D1511] dark:to-[#13211A] py-24 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#9A3412]/10 border border-[#9A3412]/20 text-[#9A3412] text-xs font-bold uppercase tracking-widest">
              <Flame className="w-3.5 h-3.5" />
              Simple 3-Step Process
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#0F172A] dark:text-white tracking-tight">
              How AI Kitchen Works
            </h2>
            <p className="text-stone-600 dark:text-stone-400 text-base sm:text-lg max-w-2xl mx-auto">
              From pantry to plate in minutes, powered by cutting-edge AI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-[#9A3412] via-[#C2410C] to-[#059669] opacity-30" />

            {[
              {
                step: "01",
                icon: ChefHat,
                title: "Add Your Ingredients",
                desc: "Type, scan, or voice-input whatever you have in your fridge and pantry. Even partial lists work perfectly.",
                color: "from-[#9A3412] to-[#C2410C]",
                iconBg: "bg-[#9A3412]/10",
                iconColor: "text-[#9A3412]",
              },
              {
                step: "02",
                icon: Sparkles,
                title: "AI Generates Recipes",
                desc: "Our Gemini-powered AI creates personalized recipes with nutrition info, allergen flags, and cross-cuisine fusion options.",
                color: "from-[#C2410C] to-[#EA580C]",
                iconBg: "bg-[#C2410C]/10",
                iconColor: "text-[#C2410C]",
              },
              {
                step: "03",
                icon: Heart,
                title: "Cook, Share & Connect",
                desc: "Follow step-by-step instructions, mark it cooked, share to Reels, and join India's most vibrant culinary community.",
                color: "from-[#059669] to-[#047857]",
                iconBg: "bg-[#059669]/10",
                iconColor: "text-[#059669]",
              },
            ].map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center space-y-5">
                <div className="relative">
                  <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                    <step.icon className="w-9 h-9 text-white" />
                  </div>
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white dark:bg-[#13211A] border-2 border-stone-100 dark:border-[#253D31] flex items-center justify-center">
                    <span className="text-xs font-black text-stone-400">{step.step}</span>
                  </div>
                </div>
                <h3 className="text-xl font-black text-[#0F172A] dark:text-white">{step.title}</h3>
                <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed max-w-xs">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. REELS PREVIEW ────────────────────────────────────────── */}
      <section className="bg-[#0F172A] dark:bg-[#070D0A] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Text */}
            <div className="space-y-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EA580C]/15 border border-[#EA580C]/25 text-[#EA580C] text-xs font-bold uppercase tracking-widest">
                <Play className="w-3.5 h-3.5 fill-current" />
                EpiCho Reels
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                Food Videos That{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA580C] to-amber-400">
                  Cook Themselves
                </span>
              </h2>
              <p className="text-stone-400 text-base sm:text-lg leading-relaxed">
                Every 9:16 reel is paired with a full structured recipe — ingredients,
                steps, nutrition, and variations. Swipe to cook, not just to watch.
              </p>
              <ul className="space-y-3 text-sm text-stone-400">
                {[
                  "Full-screen immersive food cinematography",
                  "Linked cookable recipe with every reel",
                  "Save, share, and remix any video",
                  "Creator monetization & tip system",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#EA580C]/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-[#EA580C]" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/reels"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#EA580C] to-[#C2410C] text-white font-black text-sm hover:opacity-90 hover:scale-[1.02] transition-all shadow-lg shadow-[#EA580C]/20"
              >
                <Play className="w-4 h-4 fill-current" />
                Browse All Reels
              </Link>
            </div>

            {/* Phone mockup with reel cards */}
            <div className="flex justify-center">
              <div className="relative w-56 sm:w-64">
                {/* Phone frame */}
                <div className="bg-[#1E293B] rounded-[2.5rem] p-2.5 shadow-2xl shadow-black/60 border border-[#334155]">
                  <div className="bg-[#0F172A] rounded-[2rem] overflow-hidden" style={{ aspectRatio: "9/19" }}>
                    <div className="relative h-full flex flex-col p-3 space-y-2 overflow-hidden">

                      {/* Reel cards */}
                      {[
                        { title: "Butter Chicken Mastery", chef: "@ChefRaghav", likes: "24.3K", emoji: "🍛" },
                        { title: "5-Min Mango Lassi", chef: "@FoodiePreeti", likes: "18.7K", emoji: "🥭" },
                        { title: "Dosa Art Technique", chef: "@SouthIndianKing", likes: "31.2K", emoji: "🫓" },
                      ].map((reel, i) => (
                        <div
                          key={i}
                          className={`flex-1 rounded-2xl bg-gradient-to-br ${i === 0 ? "from-[#9A3412] to-[#C2410C]" : i === 1 ? "from-[#059669] to-[#047857]" : "from-[#1E40AF] to-[#4338CA]"} p-3 flex flex-col justify-between relative overflow-hidden`}
                        >
                          <div className="text-3xl absolute top-2 right-3 opacity-50">{reel.emoji}</div>
                          <div />
                          <div>
                            <div className="text-white font-bold text-xs leading-tight">{reel.title}</div>
                            <div className="flex items-center justify-between mt-1">
                              <span className="text-white/70 text-[10px] font-semibold">{reel.chef}</span>
                              <div className="flex items-center gap-1 text-white/70 text-[10px]">
                                <Heart className="w-2.5 h-2.5 fill-current" /> {reel.likes}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}

                    </div>
                  </div>
                </div>
                {/* Glow */}
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-t from-[#EA580C]/20 to-transparent blur-2xl -z-10" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── 6. PRICING TEASER ───────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 text-xs font-bold uppercase tracking-widest">
            <Star className="w-3.5 h-3.5" />
            Simple Pricing
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#0F172A] dark:text-white tracking-tight">
            Start Free, Grow Together
          </h2>
          <p className="text-stone-600 dark:text-stone-400 text-base sm:text-lg max-w-2xl mx-auto">
            No credit card required. Upgrade whenever you're ready to unlock the full experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              name: "Free",
              price: "₹0",
              per: "forever",
              desc: "Perfect to explore EpiCho",
              color: "border-stone-200 dark:border-[#253D31]",
              badge: null,
              badgeBg: "",
              ctaStyle: "border-2 border-stone-300 dark:border-[#253D31] text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-[#1a2e22]",
              features: [
                "50 AI recipe generations/mo",
                "Browse all reels",
                "Basic meal planner",
                "Community access",
                "Save 20 recipes",
              ],
            },
            {
              name: "Premium",
              price: "₹149",
              per: "/month",
              desc: "For passionate food lovers",
              color: "border-[#9A3412] shadow-xl shadow-[#9A3412]/15",
              badge: "Most Popular",
              badgeBg: "bg-gradient-to-r from-[#9A3412] to-[#EA580C] text-white",
              ctaStyle: "bg-gradient-to-r from-[#9A3412] to-[#C2410C] text-white hover:shadow-lg hover:shadow-[#9A3412]/30",
              features: [
                "Unlimited AI recipes",
                "Full meal planner + grocery sync",
                "Reels creation & upload",
                "Heritage recipe upload",
                "Priority chef support",
                "Ad-free experience",
              ],
            },
            {
              name: "Creator Pro",
              price: "₹299",
              per: "/month",
              desc: "For chefs & food creators",
              color: "border-[#059669] shadow-lg shadow-[#059669]/10",
              badge: "Best for Creators",
              badgeBg: "bg-gradient-to-r from-[#059669] to-[#047857] text-white",
              ctaStyle: "bg-gradient-to-r from-[#059669] to-[#047857] text-white hover:shadow-lg hover:shadow-[#059669]/30",
              features: [
                "Everything in Premium",
                "Creator dashboard & analytics",
                "Monetization & tips",
                "Verified chef badge",
                "Restaurant portal access",
                "API access + white-label",
              ],
            },
          ].map((plan, i) => (
            <div
              key={i}
              className={`relative bg-white dark:bg-[#13211A] rounded-3xl border-2 ${plan.color} p-8 space-y-6 hover:-translate-y-1 transition-all duration-300`}
            >
              {plan.badge && (
                <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-black whitespace-nowrap ${plan.badgeBg}`}>
                  {plan.badge}
                </div>
              )}

              <div className="space-y-1">
                <h3 className="text-lg font-black text-[#0F172A] dark:text-white">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-[#0F172A] dark:text-white">{plan.price}</span>
                  <span className="text-stone-500 dark:text-stone-400 text-sm font-semibold">{plan.per}</span>
                </div>
                <p className="text-stone-500 dark:text-stone-400 text-sm">{plan.desc}</p>
              </div>

              <ul className="space-y-2.5">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-sm text-stone-700 dark:text-stone-300">
                    <div className="w-4 h-4 rounded-full bg-[#059669]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-[#059669]" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href="/pricing"
                className={`block w-full py-3.5 rounded-2xl text-center font-black text-sm transition-all ${plan.ctaStyle}`}
              >
                Get {plan.name}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 7. TESTIMONIALS ─────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-[#FFFBEB] to-[#FDFBF7] dark:from-[#13211A] dark:to-[#0D1511] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#059669]/10 border border-[#059669]/20 text-[#059669] text-xs font-bold uppercase tracking-widest">
              <Users className="w-3.5 h-3.5" />
              Loved by Foodies
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#0F172A] dark:text-white tracking-tight">
              What Our Community Says
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote: "EpiCho's AI Kitchen completely changed how I cook. I just dump in whatever's in my fridge and get restaurant-worthy recipes in seconds. The allergen check is a lifesaver!",
                name: "Priya Sharma",
                role: "Home Cook · Mumbai",
                initials: "PS",
                rating: 5,
                color: "bg-[#9A3412]",
              },
              {
                quote: "The heritage recipe section is simply magical. I uploaded my nani's handwritten recipes and the AI standardized measurements without losing any of the soul. This is a treasure.",
                name: "Rahul Verma",
                role: "Food Historian · Delhi",
                initials: "RV",
                rating: 5,
                color: "bg-[#059669]",
              },
              {
                quote: "As a chef, the creator portal is exactly what I needed. My Reels get linked recipes automatically, and the Bayesian ranking system actually rewards quality, not just popularity.",
                name: "Chef Anjali Nair",
                role: "Verified Chef · Bengaluru",
                initials: "AN",
                rating: 5,
                color: "bg-[#1E40AF]",
              },
            ].map((t, i) => (
              <div
                key={i}
                className="bg-white dark:bg-[#13211A] rounded-3xl border border-[#F2E6E2] dark:border-[#253D31] p-8 space-y-5 hover:shadow-xl hover:shadow-stone-200/60 dark:hover:shadow-black/40 hover:-translate-y-1 transition-all duration-300"
              >
                <Quote className="w-8 h-8 text-[#F2E6E2] dark:text-[#253D31]" />
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-stone-700 dark:text-stone-300 text-sm leading-relaxed italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white text-sm font-black flex-shrink-0`}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-black text-[#0F172A] dark:text-white">{t.name}</div>
                    <div className="text-xs text-stone-500 dark:text-stone-400 font-medium flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {t.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 8. CTA BANNER ───────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#9A3412] via-[#C2410C] to-[#EA580C] text-white px-10 py-14 sm:px-16 sm:py-20 text-center shadow-2xl shadow-[#9A3412]/30">

          {/* Decorative circles */}
          <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full translate-x-1/3 translate-y-1/3" />

          <div className="relative space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-white/90 text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              Free Forever Plan Available
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight leading-tight max-w-3xl mx-auto">
              Ready to Elevate Your Culinary Journey?
            </h2>

            <p className="text-orange-100 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
              Join 120,000+ home cooks, master chefs, and food lovers across India.
              No credit card required. Start cooking smarter today.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/register"
                className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-white text-[#9A3412] font-black text-base hover:bg-orange-50 hover:scale-[1.02] transition-all shadow-xl shadow-black/20"
              >
                Join EpiCho Free →
              </Link>
              <Link
                href="/pricing"
                className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-black/20 border-2 border-white/30 text-white font-black text-base hover:bg-black/30 hover:border-white/50 transition-all"
              >
                View Premium Plans
              </Link>
            </div>

            <p className="text-orange-200/70 text-xs pt-1">
              No credit card • Cancel anytime • 7-day Premium trial included
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
