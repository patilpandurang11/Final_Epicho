"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  Heart,
  ShieldCheck,
  Users,
  Lightbulb,
  Globe,
  ArrowRight,
  Mail,
  ChefHat,
  BookOpen,
  Star,
  Share2,
  Video,
  MessageCircle,
} from "lucide-react";

const stats = [
  { label: "Active Users", value: "120K+" },
  { label: "Recipes Shared", value: "50K+" },
  { label: "Cities Covered", value: "180+" },
  { label: "Countries", value: "32" },
];

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    desc: "We harness the power of Google Gemini AI and Bayesian statistics to push culinary discovery beyond the ordinary — from intelligent recipe generation to fair restaurant rankings.",
    bg: "bg-amber-100 dark:bg-amber-900/30",
    color: "text-amber-700 dark:text-amber-400",
  },
  {
    icon: BookOpen,
    title: "Heritage",
    desc: "Centuries of oral heirloom recipes, regional dialects, and ancestral cooking techniques are archived on EpiCho before they are lost to time — a living library of food culture.",
    bg: "bg-rose-100 dark:bg-rose-900/30",
    color: "text-rose-700 dark:text-rose-400",
  },
  {
    icon: Users,
    title: "Community",
    desc: "EpiCho is built by food lovers, for food lovers. Creators, home cooks, certified chefs, and neighbourhood restaurant owners all share the same stage here.",
    bg: "bg-emerald-100 dark:bg-emerald-900/30",
    color: "text-emerald-700 dark:text-emerald-400",
  },
  {
    icon: ShieldCheck,
    title: "Safety",
    desc: "FSSAI-compliant menus, USDA-verified nutrition data, allergen filtering, and IDA-certified dietitian integrations mean every bite you discover is one you can trust.",
    bg: "bg-blue-100 dark:bg-blue-900/30",
    color: "text-blue-700 dark:text-blue-400",
  },
];

const team = [
  {
    initials: "PR",
    name: "Pankaj Rawat",
    role: "Founder & CEO",
    desc: "Food technologist and AI researcher passionate about preserving culinary heritage while making it accessible to everyone.",
    color: "bg-[#9A3412]",
  },
  {
    initials: "AS",
    name: "Ananya Singh",
    role: "Head of Product",
    desc: "Former UX lead at a top food-tech startup, Ananya crafts the seamless discovery experiences EpiCho users love.",
    color: "bg-[#059669]",
  },
  {
    initials: "RK",
    name: "Rahul Kumar",
    role: "Lead AI Engineer",
    desc: "PhD in machine learning. Rahul designed the multi-step culinary engine and Bayesian ranking system at the heart of EpiCho.",
    color: "bg-amber-700",
  },
  {
    initials: "MV",
    name: "Meera Varma",
    role: "Heritage Curator",
    desc: "Ethnographer and food anthropologist. Meera travels across India documenting oral recipes and regional cooking traditions.",
    color: "bg-blue-700",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#FDFBF7] dark:bg-[#0D1511] min-h-screen">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-[#9A3412]/10 via-transparent to-[#059669]/10 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#9A3412] bg-[#9A3412]/10 px-4 py-1.5 rounded-full">
            <ChefHat className="w-3.5 h-3.5" /> Our Story
          </span>
          <h1 className="font-display text-5xl md:text-6xl font-black text-stone-900 dark:text-[#F0EBE3] leading-tight tracking-tight">
            About <span className="text-[#9A3412]">EpiCho</span>
          </h1>
          <p className="text-xl text-stone-600 dark:text-[#A7B8AE] max-w-2xl mx-auto leading-relaxed">
            Where centuries of culinary heritage meet cutting-edge AI — a platform built to preserve, discover, and celebrate food culture from every corner of the world.
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-2">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold text-sm shadow-md transition"
            >
              Join EpiCho Free <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/ai-kitchen"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#E7DFD3] dark:border-[#253D31] bg-white dark:bg-[#13211A] text-stone-800 dark:text-[#F0EBE3] font-bold text-sm hover:border-[#059669] transition"
            >
              <Sparkles className="w-4 h-4 text-[#059669]" /> Try AI Kitchen
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="border-y border-[#E7DFD3] dark:border-[#253D31] bg-white dark:bg-[#13211A]">
        <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-4xl font-black text-[#9A3412]">{s.value}</p>
              <p className="text-sm text-stone-500 dark:text-[#A7B8AE] mt-1 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Brand Story ── */}
      <section className="max-w-5xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-5">
          <span className="text-xs font-bold uppercase tracking-widest text-[#059669]">How We Started</span>
          <h2 className="font-display text-3xl md:text-4xl font-black text-stone-900 dark:text-[#F0EBE3] leading-tight">
            Food Culture Preservation Meets AI Innovation
          </h2>
          <p className="text-stone-600 dark:text-[#A7B8AE] leading-relaxed">
            EpiCho was born from a simple fear — that the recipe our grandmother whispered while stirring her clay pot would one day be forgotten. As Indian families moved to cities and generations lost touch with their roots, thousands of unique regional recipes began disappearing with their keepers.
          </p>
          <p className="text-stone-600 dark:text-[#A7B8AE] leading-relaxed">
            We set out to fix that. By combining rigorous ethnographic fieldwork with Google Gemini AI, we built a platform that not only archives heirloom recipes in their full cultural context, but also generates new dishes respecting those traditions — with allergen safety, nutritional accuracy, and community trust baked in from day one.
          </p>
          <p className="text-stone-600 dark:text-[#A7B8AE] leading-relaxed">
            Today, EpiCho is home to 50,000+ recipes, 15,000+ heritage dishes, Bayesian restaurant rankings that surface authentic neighbourhood gems, and a creator economy that rewards chefs and food storytellers for sharing their craft.
          </p>
        </div>
        <div className="relative">
          <div className="bg-gradient-to-br from-[#9A3412]/15 to-[#059669]/15 rounded-3xl p-10 flex flex-col items-center justify-center gap-6 border border-[#E7DFD3] dark:border-[#253D31]">
            <div className="w-20 h-20 rounded-full bg-[#9A3412]/10 flex items-center justify-center">
              <Heart className="w-10 h-10 text-[#9A3412]" />
            </div>
            <blockquote className="text-center text-stone-700 dark:text-[#C8D8C8] italic text-sm leading-relaxed max-w-xs">
              "Every dish carries a story. EpiCho is where those stories live forever."
            </blockquote>
            <p className="text-xs font-bold text-[#059669]">— Pankaj Rawat, Founder</p>
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section className="bg-white dark:bg-[#13211A] border-y border-[#E7DFD3] dark:border-[#253D31] py-20 px-4">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#9A3412]">What We Stand For</span>
            <h2 className="font-display text-3xl md:text-4xl font-black text-stone-900 dark:text-[#F0EBE3]">
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="bg-[#FDFBF7] dark:bg-[#0D1511] p-8 rounded-2xl border border-[#E7DFD3] dark:border-[#253D31] space-y-4 hover:border-[#059669] transition"
                >
                  <div className={`w-12 h-12 rounded-2xl ${v.bg} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${v.color}`} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-stone-900 dark:text-[#F0EBE3]">{v.title}</h3>
                  <p className="text-stone-600 dark:text-[#A7B8AE] text-sm leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="max-w-5xl mx-auto px-4 py-20 space-y-10">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#059669]">The People Behind EpiCho</span>
          <h2 className="font-display text-3xl md:text-4xl font-black text-stone-900 dark:text-[#F0EBE3]">
            Meet the Team
          </h2>
          <p className="text-stone-500 dark:text-[#A7B8AE] text-sm max-w-xl mx-auto">
            A passionate crew of food lovers, technologists, and cultural researchers united by one mission.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white dark:bg-[#13211A] rounded-2xl border border-[#E7DFD3] dark:border-[#253D31] p-6 text-center space-y-4 hover:border-[#059669] transition"
            >
              <div
                className={`w-16 h-16 rounded-full ${member.color} text-white flex items-center justify-center font-display text-xl font-bold mx-auto`}
              >
                {member.initials}
              </div>
              <div>
                <h3 className="font-bold text-stone-900 dark:text-[#F0EBE3] text-sm">{member.name}</h3>
                <p className="text-xs text-[#059669] font-semibold mt-0.5">{member.role}</p>
              </div>
              <p className="text-xs text-stone-500 dark:text-[#A7B8AE] leading-relaxed">{member.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Contact / Social ── */}
      <section className="bg-gradient-to-br from-[#9A3412] via-[#C2410C] to-[#EA580C] py-20 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="font-display text-3xl md:text-4xl font-black text-white">
            Get in Touch
          </h2>
          <p className="text-orange-100 leading-relaxed max-w-xl mx-auto">
            Have a heritage recipe to share? Want to partner with EpiCho? Or just want to say hello? We'd love to hear from you.
          </p>
          <a
            href="mailto:hello@epicho.in"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-white text-[#9A3412] font-bold text-sm hover:bg-orange-50 transition shadow-lg"
          >
            <Mail className="w-4 h-4" /> hello@epicho.in
          </a>
          <div className="flex justify-center gap-6 pt-2">
            {[
              { Icon: Share2, href: "https://twitter.com/epicho_in", label: "Twitter / X" },
              { Icon: MessageCircle, href: "https://instagram.com/epicho_in", label: "Instagram" },
              { Icon: Video, href: "https://youtube.com/@epicho", label: "YouTube" },
              { Icon: Globe, href: "https://epicho.in", label: "Website" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition"
                aria-label={label}
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          <div className="pt-4 flex flex-wrap gap-4 justify-center">
            <Link
              href="/register"
              className="px-6 py-3 rounded-xl bg-white text-[#9A3412] font-bold text-sm hover:bg-orange-50 transition"
            >
              Create Free Account
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl border border-white/40 text-white font-bold text-sm hover:bg-white/10 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
