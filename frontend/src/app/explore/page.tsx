"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { apiRequest } from "@/lib/api";
import {
  Search,
  Star,
  Bookmark,
  Play,
  UtensilsCrossed,
  Film,
  Store,
  BookOpen,
  Landmark,
  Compass,
  Clock,
  User,
  X,
} from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────
type TabKey = "recipes" | "reels" | "restaurants" | "blogs" | "heritage";

const TABS: { key: TabKey; label: string; Icon: React.ElementType }[] = [
  { key: "recipes", label: "Recipes", Icon: UtensilsCrossed },
  { key: "reels", label: "Reels", Icon: Film },
  { key: "restaurants", label: "Restaurants", Icon: Store },
  { key: "blogs", label: "Blogs", Icon: BookOpen },
  { key: "heritage", label: "Heritage", Icon: Landmark },
];

// ── Skeleton ──────────────────────────────────────────────────────────
function SkeletonCard({ tall = false }: { tall?: boolean }) {
  return (
    <div className="bg-white dark:bg-[#13211A] rounded-2xl border border-[#E7DFD3] dark:border-[#253D31] overflow-hidden animate-pulse">
      <div className={`${tall ? "h-56" : "h-40"} bg-stone-200 dark:bg-[#1E3028]`} />
      <div className="p-4 space-y-2">
        <div className="h-3 bg-stone-200 dark:bg-[#1E3028] rounded w-1/3" />
        <div className="h-4 bg-stone-200 dark:bg-[#1E3028] rounded w-4/5" />
        <div className="h-3 bg-stone-200 dark:bg-[#1E3028] rounded w-2/4" />
      </div>
    </div>
  );
}

function SkeletonRow() {
  return (
    <div className="bg-white dark:bg-[#13211A] rounded-2xl border border-[#E7DFD3] dark:border-[#253D31] p-4 animate-pulse flex items-center gap-4">
      <div className="w-16 h-16 rounded-xl bg-stone-200 dark:bg-[#1E3028] shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-4 bg-stone-200 dark:bg-[#1E3028] rounded w-1/2" />
        <div className="h-3 bg-stone-200 dark:bg-[#1E3028] rounded w-3/4" />
      </div>
      <div className="h-6 w-16 bg-stone-200 dark:bg-[#1E3028] rounded-full" />
    </div>
  );
}

// ── Empty State ────────────────────────────────────────────────────────
function EmptyState({ tab }: { tab: TabKey }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
      <svg
        className="w-16 h-16 text-stone-300 dark:text-[#253D31]"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="2" />
        <path
          d="M22 38c2.5-4 11-9 20-2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="26" r="2.5" fill="currentColor" />
        <circle cx="40" cy="26" r="2.5" fill="currentColor" />
      </svg>
      <div>
        <p className="font-bold text-stone-700 dark:text-[#C8D8C8]">No {tab} found</p>
        <p className="text-sm text-stone-400 dark:text-[#A7B8AE] mt-1">
          Try a different search term or browse all {tab}.
        </p>
      </div>
      <Link
        href={`/${tab}`}
        className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#059669] hover:underline"
      >
        Browse All {tab.charAt(0).toUpperCase() + tab.slice(1)} →
      </Link>
    </div>
  );
}

// ── Rating Stars ───────────────────────────────────────────────────────
function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${
            i <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "text-stone-300 dark:text-[#253D31]"
          }`}
        />
      ))}
    </span>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────
export default function ExplorePage() {
  const [activeTab, setActiveTab] = useState<TabKey>("recipes");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Debounce search
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => setDebouncedSearch(search), 400);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [search]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setItems([]);
    const q = debouncedSearch ? `?search=${encodeURIComponent(debouncedSearch)}` : "";
    const endpointMap: Record<TabKey, string> = {
      recipes: `/recipes${q}`,
      reels: `/reels?limit=12${debouncedSearch ? `&search=${encodeURIComponent(debouncedSearch)}` : ""}`,
      restaurants: `/restaurants${q}`,
      blogs: `/blogs${q}`,
      heritage: `/recipes?heritage=true${debouncedSearch ? `&search=${encodeURIComponent(debouncedSearch)}` : ""}`,
    };
    try {
      const data = await apiRequest(endpointMap[activeTab]);
      setItems(Array.isArray(data) ? data : data.items || data.recipes || data.results || []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [activeTab, debouncedSearch]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const toggleSave = async (id: string) => {
    setSaved((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
    await apiRequest(`/recipes/${id}/save`, { method: "POST" }).catch(() => {});
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#0D1511]">
      {/* ── Hero / Search ── */}
      <div className="bg-white dark:bg-[#13211A] border-b border-[#E7DFD3] dark:border-[#253D31] py-10 px-4">
        <div className="max-w-4xl mx-auto space-y-5">
          <div className="flex items-center gap-2 text-sm font-bold text-[#059669]">
            <Compass className="w-4 h-4" />
            <span className="uppercase tracking-widest text-xs">Discover</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-black text-stone-900 dark:text-[#F0EBE3]">
            Explore EpiCho
          </h1>
          <p className="text-stone-500 dark:text-[#A7B8AE] text-base max-w-xl">
            Search across recipes, reels, restaurants, blogs, and heritage dishes all in one place.
          </p>
          {/* Search bar */}
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${activeTab}...`}
              className="w-full pl-12 pr-10 py-3.5 rounded-2xl border border-[#E7DFD3] dark:border-[#253D31] bg-[#FDFBF7] dark:bg-[#0D1511] text-stone-900 dark:text-[#F0EBE3] placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#059669]/40 text-sm transition"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="sticky top-0 z-10 bg-[#FDFBF7]/95 dark:bg-[#0D1511]/95 backdrop-blur border-b border-[#E7DFD3] dark:border-[#253D31] px-4">
        <div className="max-w-4xl mx-auto flex gap-1 overflow-x-auto scrollbar-hide py-2">
          {TABS.map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm whitespace-nowrap transition ${
                activeTab === key
                  ? "bg-[#059669] text-white shadow"
                  : "text-stone-600 dark:text-[#A7B8AE] hover:bg-stone-100 dark:hover:bg-[#1A2E24]"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Content ── */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Recipes tab */}
        {activeTab === "recipes" && (
          <>
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : items.length === 0 ? (
              <EmptyState tab="recipes" />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {items.map((r) => (
                  <div
                    key={r.recipe_id}
                    className="bg-white dark:bg-[#13211A] rounded-2xl border border-[#E7DFD3] dark:border-[#253D31] overflow-hidden hover:border-[#059669] transition group flex flex-col"
                  >
                    {/* Image placeholder */}
                    <div className="relative h-44 bg-gradient-to-br from-stone-200 to-stone-300 dark:from-[#1A2E24] dark:to-[#253D31]">
                      {r.image_url ? (
                        <img
                          src={r.image_url}
                          alt={r.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <UtensilsCrossed className="w-10 h-10 text-stone-300 dark:text-[#253D31]" />
                        </div>
                      )}
                      <button
                        onClick={() => toggleSave(r.recipe_id)}
                        className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 dark:bg-[#13211A]/90 flex items-center justify-center shadow hover:scale-105 transition"
                      >
                        <Bookmark
                          className={`w-4 h-4 ${saved.has(r.recipe_id) ? "fill-[#9A3412] text-[#9A3412]" : "text-stone-500"}`}
                        />
                      </button>
                    </div>
                    <div className="p-4 flex-1 flex flex-col gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {r.cuisine_type && (
                          <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-[#9A3412]/10 text-[#9A3412]">
                            {r.cuisine_type}
                          </span>
                        )}
                        {r.diet_type && (
                          <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-[#059669]/10 text-[#059669]">
                            {r.diet_type}
                          </span>
                        )}
                      </div>
                      <Link
                        href={`/recipes/${r.slug || r.recipe_id}`}
                        className="font-bold text-sm text-stone-900 dark:text-[#F0EBE3] leading-tight hover:text-[#9A3412] transition line-clamp-2"
                      >
                        {r.title}
                      </Link>
                      <div className="flex items-center justify-between mt-auto pt-2 border-t border-[#E7DFD3]/60 dark:border-[#253D31]">
                        {r.average_rating ? (
                          <Stars rating={r.average_rating} />
                        ) : (
                          <span className="text-xs text-stone-400">New</span>
                        )}
                        {r.cook_time_mins && (
                          <span className="text-xs text-stone-400 dark:text-[#A7B8AE] flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {r.cook_time_mins}m
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Reels tab */}
        {activeTab === "reels" && (
          <>
            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} tall />)}
              </div>
            ) : items.length === 0 ? (
              <EmptyState tab="reels" />
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {items.map((rl) => (
                  <Link
                    key={rl.reel_id}
                    href="/reels"
                    className="relative bg-stone-900 dark:bg-[#060E0A] rounded-2xl overflow-hidden aspect-[9/16] group block"
                  >
                    {rl.thumbnail_url ? (
                      <img
                        src={rl.thumbnail_url}
                        alt={rl.title}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-stone-800 to-stone-900" />
                    )}
                    {/* Play overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition">
                        <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                      </div>
                    </div>
                    {/* Info bottom */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                      <p className="text-white text-xs font-bold line-clamp-2">{rl.title}</p>
                      {rl.views_count && (
                        <p className="text-white/60 text-[10px] mt-0.5">{rl.views_count} views</p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </>
        )}

        {/* Restaurants tab */}
        {activeTab === "restaurants" && (
          <>
            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} />)}
              </div>
            ) : items.length === 0 ? (
              <EmptyState tab="restaurants" />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map((b) => (
                  <Link
                    key={b.business_id}
                    href={`/restaurants/${b.business_id}`}
                    className="bg-white dark:bg-[#13211A] rounded-2xl border border-[#E7DFD3] dark:border-[#253D31] p-5 flex gap-4 items-start hover:border-[#059669] transition"
                  >
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#9A3412]/20 to-[#059669]/20 flex items-center justify-center shrink-0">
                      <Store className="w-6 h-6 text-[#9A3412]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-stone-900 dark:text-[#F0EBE3] text-sm leading-tight">
                        {b.business_name}
                      </h3>
                      <p className="text-xs text-stone-500 dark:text-[#A7B8AE] mt-1 truncate">
                        {b.cuisine_type} • {b.address || b.city}
                      </p>
                      <div className="flex items-center gap-2 mt-2 flex-wrap">
                        {b.cuisine_type && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#9A3412]/10 text-[#9A3412] font-bold">
                            {b.cuisine_type}
                          </span>
                        )}
                        {b.average_rating && (
                          <span className="flex items-center gap-1 text-xs text-amber-600 font-bold">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                            {b.average_rating.toFixed(1)}
                          </span>
                        )}
                        {b.verification_status === "verified" && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#059669]/10 text-[#059669] font-bold">
                            Verified
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </>
        )}

        {/* Blogs tab */}
        {activeTab === "blogs" && (
          <>
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : items.length === 0 ? (
              <EmptyState tab="blogs" />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((bl) => (
                  <Link
                    key={bl.blog_id}
                    href={`/blogs/${bl.slug || bl.blog_id}`}
                    className="bg-white dark:bg-[#13211A] rounded-2xl border border-[#E7DFD3] dark:border-[#253D31] overflow-hidden hover:border-[#059669] transition flex flex-col"
                  >
                    <div className="h-40 bg-gradient-to-br from-stone-200 to-stone-300 dark:from-[#1A2E24] dark:to-[#253D31]">
                      {bl.cover_image_url ? (
                        <img
                          src={bl.cover_image_url}
                          alt={bl.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <BookOpen className="w-8 h-8 text-stone-300" />
                        </div>
                      )}
                    </div>
                    <div className="p-4 flex-1 flex flex-col gap-2">
                      <h3 className="font-bold text-sm text-stone-900 dark:text-[#F0EBE3] leading-tight line-clamp-2">
                        {bl.title}
                      </h3>
                      {bl.excerpt && (
                        <p className="text-xs text-stone-500 dark:text-[#A7B8AE] line-clamp-2 leading-relaxed">
                          {bl.excerpt}
                        </p>
                      )}
                      <div className="flex items-center gap-3 mt-auto pt-3 border-t border-[#E7DFD3]/60 dark:border-[#253D31]">
                        <div className="w-6 h-6 rounded-full bg-[#059669]/20 flex items-center justify-center">
                          <User className="w-3 h-3 text-[#059669]" />
                        </div>
                        <span className="text-xs text-stone-500 dark:text-[#A7B8AE] flex-1 truncate">
                          {bl.author_name || "EpiCho Team"}
                        </span>
                        {bl.read_time_mins && (
                          <span className="text-xs text-stone-400 flex items-center gap-1 shrink-0">
                            <Clock className="w-3 h-3" /> {bl.read_time_mins}m read
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </>
        )}

        {/* Heritage tab */}
        {activeTab === "heritage" && (
          <>
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : items.length === 0 ? (
              <EmptyState tab="heritage" />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((r) => (
                  <div
                    key={r.recipe_id}
                    className="bg-white dark:bg-[#13211A] rounded-2xl border border-[#E7DFD3] dark:border-[#253D31] overflow-hidden hover:border-[#9A3412] transition group flex flex-col"
                  >
                    <div className="relative h-44 bg-gradient-to-br from-amber-100 to-orange-100 dark:from-[#2A1A0A] dark:to-[#1A1206]">
                      {r.image_url ? (
                        <img src={r.image_url} alt={r.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Landmark className="w-10 h-10 text-amber-300" />
                        </div>
                      )}
                      <span className="absolute top-2 left-2 text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-amber-500/90 text-white">
                        Heritage
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col gap-2">
                      <Link
                        href={`/recipes/${r.slug || r.recipe_id}`}
                        className="font-bold text-sm text-stone-900 dark:text-[#F0EBE3] hover:text-[#9A3412] transition line-clamp-2"
                      >
                        {r.title}
                      </Link>
                      <p className="text-xs text-stone-500 dark:text-[#A7B8AE] line-clamp-2">
                        {r.description || r.origin_story}
                      </p>
                      {r.region && (
                        <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 w-fit">
                          {r.region}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
