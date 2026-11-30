"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { apiRequest } from "@/lib/api";
import {
  Building2, UtensilsCrossed, Star, TrendingUp, Clock, MapPin,
  PlusCircle, MessageSquare, AlertCircle, ShieldCheck, Eye,
  ArrowUpRight, Zap, Tag, BarChart3, ChevronRight
} from "lucide-react";

function StarDisplay({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span className="text-amber-400 text-sm">
      {"★".repeat(full)}{half ? "½" : ""}{"☆".repeat(5 - full - (half ? 1 : 0))}
    </span>
  );
}

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const DEFAULT_HOURS: Record<string, { open: string; close: string; closed: boolean }> = {
  Monday: { open: "11:00", close: "23:00", closed: false },
  Tuesday: { open: "11:00", close: "23:00", closed: false },
  Wednesday: { open: "11:00", close: "23:00", closed: false },
  Thursday: { open: "11:00", close: "23:30", closed: false },
  Friday: { open: "11:00", close: "23:30", closed: false },
  Saturday: { open: "10:00", close: "00:00", closed: false },
  Sunday: { open: "10:00", close: "23:00", closed: false },
};

export default function BusinessDashboardPage() {
  const { user } = useAuth();
  const [restaurant, setRestaurant] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState<Record<string, string>>({});
  const [showPromoModal, setShowPromoModal] = useState(false);
  const [promoTitle, setPromoTitle] = useState("");
  const [promoDiscount, setPromoDiscount] = useState("");
  const [promotions, setPromotions] = useState([
    { id: "1", title: "Weekend Special – 20% Off", discount: "20%", active: true, ends: "Dec 31, 2026" },
    { id: "2", title: "Early Bird Dinner – 15% Off before 7PM", discount: "15%", active: true, ends: "Jan 15, 2027" },
  ]);

  const isVerified = restaurant?.is_verified ?? false;

  useEffect(() => {
    const load = async () => {
      try {
        const [restResult, revResult] = await Promise.allSettled([
          apiRequest("/restaurants?owner=me"),
          apiRequest("/rankings/reviews?business=me"),
        ]);
        if (restResult.status === "fulfilled") {
          const data = restResult.value;
          setRestaurant(Array.isArray(data) ? data[0] : data);
        }
        if (revResult.status === "fulfilled") {
          setReviews(Array.isArray(revResult.value) ? revResult.value : revResult.value?.reviews ?? []);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const bizName = restaurant?.name ?? "My Restaurant";
  const cuisine = restaurant?.cuisine_type ?? "Multi-Cuisine";
  const avgRating = restaurant?.average_rating ?? 4.8;
  const totalReviews = restaurant?.total_reviews ?? reviews.length;
  const menuCount = restaurant?.menu_items_count ?? 24;
  const profileViews = restaurant?.profile_views ?? 28940;

  const handleAddPromo = () => {
    if (!promoTitle) return;
    setPromotions([{ id: Date.now().toString(), title: promoTitle, discount: promoDiscount, active: true, ends: "Jan 31, 2027" }, ...promotions]);
    setPromoTitle("");
    setPromoDiscount("");
    setShowPromoModal(false);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#0D1511]">
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">

        {/* Verification Warning */}
        {!isVerified && (
          <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            <div className="flex-1 text-sm">
              <span className="font-bold text-amber-800">Business not verified.</span>
              <span className="text-amber-700 ml-1">Submit FSSAI license and GST documents to get the verified badge and unlock promoted listings.</span>
            </div>
            <Link href="/settings/verify" className="shrink-0 text-xs font-bold bg-amber-600 text-white px-3 py-1.5 rounded-xl hover:bg-amber-700 transition">
              Verify Now
            </Link>
          </div>
        )}

        {/* Business Profile Header */}
        <div className="bg-gradient-to-br from-[#9A3412] to-[#C2410C] rounded-3xl p-6 md:p-8 text-white shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-2xl font-black">
                {bizName[0]}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-2xl font-black font-serif">{bizName}</h1>
                  {isVerified && (
                    <span className="inline-flex items-center gap-1 bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                      <ShieldCheck className="w-3 h-3" /> Verified
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-orange-100 text-sm">
                  <span className="flex items-center gap-1"><UtensilsCrossed className="w-3.5 h-3.5" /> {cuisine}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {restaurant?.city ?? "Mumbai"}</span>
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <StarDisplay rating={avgRating} />
                  <span className="text-orange-100 text-xs ml-1">{avgRating.toFixed(1)} ({totalReviews} reviews)</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <Link href="/restaurants" className="inline-flex items-center gap-2 bg-white/20 text-white font-semibold text-sm px-4 py-2 rounded-xl hover:bg-white/30 transition">
                View Public Profile
              </Link>
              <span className="inline-flex items-center gap-2 bg-white text-[#9A3412] font-bold text-sm px-4 py-2 rounded-xl shadow">
                <Clock className="w-4 h-4" /> Open Now
              </span>
            </div>
          </div>
        </div>

        {/* Key Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { label: "Profile Views", value: profileViews.toLocaleString(), icon: Eye, sub: "+18.2% this month", color: "text-[#059669]" },
            { label: "Menu Items", value: String(menuCount), icon: UtensilsCrossed, sub: "Live on digital menu", color: "text-amber-500" },
            { label: "Total Reviews", value: String(totalReviews), icon: MessageSquare, sub: "From verified diners", color: "text-blue-500" },
            { label: "Average Rating", value: avgRating.toFixed(1) + " ★", icon: Star, sub: "Out of 5.0", color: "text-amber-400" },
          ].map(s => {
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

            {/* Recent Reviews */}
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-stone-900 dark:text-white font-serif flex items-center gap-2">
                  <Star className="w-5 h-5 text-amber-400" /> Recent Reviews
                </h2>
              </div>
              {loading ? (
                <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-24 bg-stone-100 dark:bg-stone-800 rounded-xl animate-pulse" />)}</div>
              ) : reviews.length === 0 ? (
                <div className="text-center py-10 text-stone-400">
                  <Star className="w-10 h-10 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">No reviews yet. Share your profile to attract more customers.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.slice(0, 5).map((rev, i) => (
                    <div key={rev.review_id ?? i} className="p-4 rounded-xl border border-stone-100 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 transition">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-[#059669]/10 text-[#059669] font-black text-sm flex items-center justify-center">
                            {(rev.reviewer_name ?? rev.user_name ?? "U")[0]}
                          </div>
                          <span className="font-bold text-stone-900 dark:text-white text-sm">{rev.reviewer_name ?? rev.user_name ?? "Anonymous"}</span>
                          <StarDisplay rating={rev.rating ?? 5} />
                        </div>
                        <span className="text-xs text-stone-400">
                          {rev.created_at ? new Date(rev.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "Recent"}
                        </span>
                      </div>
                      <p className="text-sm text-stone-600 dark:text-stone-300">{rev.comment ?? rev.review_text ?? ""}</p>
                      <div className="mt-2">
                        <input
                          type="text"
                          value={replyText[rev.review_id ?? i] ?? ""}
                          onChange={e => setReplyText(prev => ({ ...prev, [rev.review_id ?? i]: e.target.value }))}
                          placeholder="Write a reply..."
                          className="w-full text-xs px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-[#059669]/30"
                        />
                        <button className="mt-1 text-xs font-bold text-[#059669] hover:underline">
                          Reply →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Business Hours */}
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm p-6">
              <h2 className="text-lg font-bold text-stone-900 dark:text-white font-serif mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#059669]" /> Business Hours
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {DAYS_OF_WEEK.map(day => {
                  const h = DEFAULT_HOURS[day];
                  const today = new Date().toLocaleDateString("en-US", { weekday: "long" }) === day;
                  return (
                    <div key={day} className={`flex items-center justify-between px-4 py-2.5 rounded-xl border text-sm ${today ? "border-[#059669] bg-emerald-50 dark:bg-emerald-900/20" : "border-stone-100 dark:border-stone-700"}`}>
                      <span className={`font-semibold ${today ? "text-[#059669]" : "text-stone-700 dark:text-stone-300"}`}>{day}</span>
                      {h.closed ? (
                        <span className="text-stone-400 text-xs">Closed</span>
                      ) : (
                        <span className="text-stone-600 dark:text-stone-400 text-xs">{h.open} – {h.close}</span>
                      )}
                    </div>
                  );
                })}
              </div>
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
                  { href: "/business/menu", icon: UtensilsCrossed, label: "Edit Menu", color: "bg-emerald-50 text-[#059669] hover:bg-emerald-100" },
                  { href: "#", icon: Tag, label: "Add Promotion", color: "bg-orange-50 text-[#9A3412] hover:bg-orange-100", onClick: () => setShowPromoModal(true) },
                  { href: "/business/analytics", icon: BarChart3, label: "View Analytics", color: "bg-blue-50 text-blue-700 hover:bg-blue-100" },
                  { href: "/business/reviews", icon: MessageSquare, label: "Respond to Reviews", color: "bg-purple-50 text-purple-700 hover:bg-purple-100" },
                ].map(a => {
                  const Icon = a.icon;
                  if ("onClick" in a) {
                    return (
                      <button key={a.label} onClick={a.onClick} className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl font-semibold text-sm transition ${a.color}`}>
                        <Icon className="w-4 h-4" /> {a.label}
                        <ArrowUpRight className="w-3.5 h-3.5 ml-auto" />
                      </button>
                    );
                  }
                  return (
                    <Link key={a.href} href={a.href} className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl font-semibold text-sm transition ${a.color}`}>
                      <Icon className="w-4 h-4" /> {a.label}
                      <ArrowUpRight className="w-3.5 h-3.5 ml-auto" />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Promotions */}
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-stone-900 dark:text-white font-serif flex items-center gap-2">
                  <Tag className="w-4 h-4 text-[#9A3412]" /> Active Promotions
                </h2>
                <button onClick={() => setShowPromoModal(true)} className="text-xs text-[#059669] font-bold hover:underline flex items-center gap-1">
                  <PlusCircle className="w-3.5 h-3.5" /> Add
                </button>
              </div>
              <div className="space-y-3">
                {promotions.filter(p => p.active).map(p => (
                  <div key={p.id} className="p-3 rounded-xl bg-gradient-to-br from-orange-50 to-red-50 dark:from-stone-800 dark:to-stone-700 border border-orange-100 dark:border-stone-600">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-stone-900 dark:text-white text-xs">{p.title}</span>
                      <span className="text-xs font-black text-[#C2410C]">{p.discount}</span>
                    </div>
                    <span className="text-[10px] text-stone-400">Ends {p.ends}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Promotion Modal */}
      {showPromoModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-stone-900 rounded-3xl p-6 w-full max-w-sm shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-stone-900 dark:text-white text-base">Add Promotion</h3>
              <button onClick={() => setShowPromoModal(false)} className="text-stone-400 font-bold text-lg">✕</button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-stone-700 dark:text-stone-300 mb-1 block">Promotion Title</label>
                <input type="text" value={promoTitle} onChange={e => setPromoTitle(e.target.value)} placeholder="e.g. Weekend Special 20% Off"
                  className="w-full px-3 py-2 text-sm rounded-xl border border-stone-200 dark:border-stone-700 focus:outline-none focus:ring-2 focus:ring-[#059669]/30 bg-transparent" />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700 dark:text-stone-300 mb-1 block">Discount</label>
                <input type="text" value={promoDiscount} onChange={e => setPromoDiscount(e.target.value)} placeholder="e.g. 20% or ₹100 off"
                  className="w-full px-3 py-2 text-sm rounded-xl border border-stone-200 dark:border-stone-700 focus:outline-none focus:ring-2 focus:ring-[#059669]/30 bg-transparent" />
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setShowPromoModal(false)} className="flex-1 py-2 rounded-xl border border-stone-200 dark:border-stone-600 text-stone-700 dark:text-stone-300 font-bold text-sm">Cancel</button>
                <button onClick={handleAddPromo} className="flex-1 py-2 rounded-xl bg-[#9A3412] text-white font-bold text-sm hover:bg-[#C2410C] transition">Add Promotion</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
