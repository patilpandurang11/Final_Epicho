"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { apiRequest } from "@/lib/api";
import {
  BarChart3, Film, Users, TrendingUp, Sparkles, PlusCircle,
  Eye, Heart, MessageSquare, Award, ArrowUpRight, BookOpen,
  ShieldCheck, AlertCircle, Star, CheckCircle2, Zap, Clock
} from "lucide-react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const CHART_DATA = [42, 78, 55, 91, 67, 110, 88];

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-amber-400">
      {"★".repeat(Math.round(rating))}{"☆".repeat(5 - Math.round(rating))}
    </span>
  );
}

export default function CreatorDashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [recipes, setRecipes] = useState<any[]>([]);
  const [reels, setReels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const isVerified = user?.account_tier === "creator_pro";
  const isCreatorPro = user?.account_tier === "creator_pro";

  useEffect(() => {
    const load = async () => {
      try {
        const [r, rl] = await Promise.allSettled([
          apiRequest("/recipes?author=me&limit=10"),
          apiRequest("/reels?author=me&limit=10"),
        ]);
        if (r.status === "fulfilled") setRecipes(Array.isArray(r.value) ? r.value : r.value?.items ?? []);
        if (rl.status === "fulfilled") setReels(Array.isArray(rl.value) ? rl.value : rl.value?.items ?? []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // Computed stats from loaded data
  const totalViews = recipes.reduce((s, r) => s + (r.views_count ?? r.view_count ?? 0), 0)
    + reels.reduce((s, r) => s + (r.views_count ?? r.view_count ?? 0), 0);
  const totalLikes = recipes.reduce((s, r) => s + (r.likes_count ?? r.like_count ?? 0), 0)
    + reels.reduce((s, r) => s + (r.likes_count ?? r.like_count ?? 0), 0);
  const recipesPublished = recipes.filter(r => r.is_published).length || recipes.length;

  // Merge content for recent table
  const allContent = [
    ...recipes.map(r => ({ ...r, _type: "recipe" })),
    ...reels.map(r => ({ ...r, _type: "reel" })),
  ].sort((a, b) => new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime()).slice(0, 8);

  // Top 3 by views
  const topContent = [...allContent]
    .sort((a, b) => (b.views_count ?? b.view_count ?? 0) - (a.views_count ?? a.view_count ?? 0))
    .slice(0, 3);

  const fmt = (n: number) => n >= 1000000 ? (n / 1000000).toFixed(1) + "M" : n >= 1000 ? (n / 1000).toFixed(1) + "K" : String(n);

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#0D1511]">
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">

        {/* Verification Warning Banner */}
        {!isVerified && (
          <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            <div className="flex-1 text-sm">
              <span className="font-bold text-amber-800">Account not verified.</span>
              <span className="text-amber-700 ml-1">Complete profile verification to unlock Creator Pro benefits, priority search placement, and monetization.</span>
            </div>
            <Link href="/settings/verify" className="shrink-0 text-xs font-bold bg-amber-600 text-white px-3 py-1.5 rounded-xl hover:bg-amber-700 transition">
              Get Verified
            </Link>
          </div>
        )}

        {/* Welcome Banner */}
        <div className="bg-gradient-to-br from-[#9A3412] to-[#C2410C] rounded-3xl p-6 md:p-8 text-white shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl md:text-3xl font-black tracking-tight font-serif">
                  Welcome back, {user?.full_name ?? "Chef Creator"} 👋
                </h1>
                {isVerified && (
                  <span className="inline-flex items-center gap-1 bg-white/20 text-white text-xs px-2.5 py-1 rounded-full font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified
                  </span>
                )}
              </div>
              <p className="text-orange-100 text-sm">Your creator studio — manage content, track performance, grow your audience.</p>
            </div>
            {!isCreatorPro && (
              <Link
                href="/settings/upgrade"
                className="shrink-0 inline-flex items-center gap-2 bg-white text-[#9A3412] font-bold text-sm px-5 py-2.5 rounded-2xl hover:bg-orange-50 transition shadow"
              >
                <Sparkles className="w-4 h-4" /> Upgrade to Creator Pro
              </Link>
            )}
          </div>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { label: "Total Views", value: loading ? "—" : fmt(totalViews), icon: Eye, color: "text-[#059669]", sub: "Across recipes & reels" },
            { label: "Total Likes", value: loading ? "—" : fmt(totalLikes), icon: Heart, color: "text-rose-500", sub: "Community engagement" },
            { label: "Recipes Published", value: loading ? "—" : String(recipesPublished), icon: BookOpen, color: "text-amber-500", sub: "Live on platform" },
            { label: "Followers", value: fmt(user?.followers_count ?? 14200), icon: Users, color: "text-blue-500", sub: `${user?.account_tier ?? "Free"} tier` },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="bg-white dark:bg-stone-900 p-5 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm hover:shadow-md transition">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-500">{s.label}</span>
                  <Icon className={`w-4 h-4 ${s.color}`} />
                </div>
                <div className="text-2xl font-black text-stone-900 dark:text-white">{s.value}</div>
                <div className="text-xs text-stone-500 mt-1">{s.sub}</div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">

            {/* Performance Chart */}
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-stone-900 dark:text-white font-serif flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-[#059669]" /> Weekly Views Performance
                </h2>
                <span className="text-xs text-stone-400">Last 7 days</span>
              </div>
              <div className="flex items-end gap-3 h-32">
                {CHART_DATA.map((val, i) => {
                  const max = Math.max(...CHART_DATA);
                  const pct = (val / max) * 100;
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-[9px] text-stone-400 font-semibold">{fmt(val * 420)}</span>
                      <div
                        className="w-full rounded-t-lg bg-gradient-to-t from-[#9A3412] to-[#C2410C] transition-all"
                        style={{ height: `${pct}%`, minHeight: 4 }}
                      />
                      <span className="text-[9px] text-stone-400">{DAYS[i]}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recent Content Table */}
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm p-6">
              <h2 className="text-lg font-bold text-stone-900 dark:text-white font-serif mb-4">Recent Content</h2>
              {loading ? (
                <div className="space-y-3">
                  {[1,2,3].map(i => <div key={i} className="h-12 bg-stone-100 dark:bg-stone-800 rounded-xl animate-pulse" />)}
                </div>
              ) : allContent.length === 0 ? (
                <div className="text-center py-10 text-stone-400">
                  <Film className="w-10 h-10 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">No content published yet. Create your first recipe or reel!</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead>
                      <tr className="border-b border-stone-100 dark:border-stone-700 text-xs text-stone-400 font-bold uppercase">
                        <th className="py-2 pr-4">Title</th>
                        <th className="py-2 pr-4">Type</th>
                        <th className="py-2 pr-4">Views</th>
                        <th className="py-2 pr-4">Likes</th>
                        <th className="py-2">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-50 dark:divide-stone-800">
                      {allContent.map((item, idx) => (
                        <tr key={idx} className="hover:bg-stone-50 dark:hover:bg-stone-800/50">
                          <td className="py-2.5 pr-4 font-semibold text-stone-900 dark:text-white max-w-[200px] truncate">{item.title ?? item.name ?? "Untitled"}</td>
                          <td className="py-2.5 pr-4">
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                              item._type === "recipe" ? "bg-emerald-100 text-emerald-800" :
                              item._type === "reel" ? "bg-purple-100 text-purple-800" :
                              "bg-blue-100 text-blue-800"
                            }`}>
                              {item._type}
                            </span>
                          </td>
                          <td className="py-2.5 pr-4 text-stone-600">{fmt(item.views_count ?? item.view_count ?? 0)}</td>
                          <td className="py-2.5 pr-4 text-rose-500">{fmt(item.likes_count ?? item.like_count ?? 0)}</td>
                          <td className="py-2.5 text-stone-400 text-xs">
                            {item.created_at ? new Date(item.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">

            {/* Quick Actions */}
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm p-6">
              <h2 className="text-base font-bold text-stone-900 dark:text-white font-serif mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-500" /> Quick Actions
              </h2>
              <div className="space-y-2">
                {[
                  { href: "/create-recipe", icon: PlusCircle, label: "Create Recipe", color: "bg-emerald-50 text-[#059669] hover:bg-emerald-100" },
                  { href: "/upload-reel", icon: Film, label: "Upload Reel", color: "bg-purple-50 text-purple-700 hover:bg-purple-100" },
                  { href: "/blogs/create", icon: BookOpen, label: "Write Blog", color: "bg-blue-50 text-blue-700 hover:bg-blue-100" },
                ].map(a => {
                  const Icon = a.icon;
                  return (
                    <Link key={a.href} href={a.href} className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl font-semibold text-sm transition ${a.color}`}>
                      <Icon className="w-4 h-4" /> {a.label}
                      <ArrowUpRight className="w-3.5 h-3.5 ml-auto" />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Top Performing Content */}
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm p-6">
              <h2 className="text-base font-bold text-stone-900 dark:text-white font-serif mb-4 flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-400" /> Top Performing
              </h2>
              {loading ? (
                <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-14 bg-stone-100 dark:bg-stone-800 rounded-xl animate-pulse" />)}</div>
              ) : topContent.length === 0 ? (
                <p className="text-xs text-stone-400 text-center py-4">No content yet</p>
              ) : (
                <div className="space-y-3">
                  {topContent.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-stone-100 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 transition">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#9A3412] to-[#C2410C] text-white text-xs font-black flex items-center justify-center shrink-0">
                        {i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-stone-900 dark:text-white truncate">{item.title ?? item.name ?? "Untitled"}</p>
                        <p className="text-[10px] text-stone-400 flex items-center gap-2 mt-0.5">
                          <Eye className="w-3 h-3" /> {fmt(item.views_count ?? item.view_count ?? 0)}
                          <Heart className="w-3 h-3 text-rose-400" /> {fmt(item.likes_count ?? item.like_count ?? 0)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Creator Milestones */}
            <div className="bg-stone-900 dark:bg-stone-950 text-white rounded-2xl shadow-sm p-6">
              <h2 className="text-base font-bold mb-3 font-serif flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" /> Creator Milestones
              </h2>
              <div className="space-y-3 text-xs">
                {[
                  { label: "Upload 4 Reels / month", current: reels.length, total: 4 },
                  { label: "Publish 2 Recipes", current: recipesPublished, total: 2 },
                  { label: "Reach 100 Followers", current: 68, total: 100 },
                ].map(m => {
                  const pct = Math.min(100, Math.round((m.current / m.total) * 100));
                  return (
                    <div key={m.label}>
                      <div className="flex justify-between mb-1">
                        <span className="text-stone-300">{m.label}</span>
                        <span className={`font-bold ${pct >= 100 ? "text-emerald-400" : "text-amber-400"}`}>
                          {m.current}/{m.total} {pct >= 100 ? "✓" : ""}
                        </span>
                      </div>
                      <div className="w-full bg-stone-800 rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full ${pct >= 100 ? "bg-emerald-400" : "bg-amber-400"}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
