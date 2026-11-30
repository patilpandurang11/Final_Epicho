"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Film, UploadCloud, ArrowLeft, AlertCircle, Play, Tag,
  CheckCircle2, Sparkles, MessageSquare, Eye, MapPin,
  Link as LinkIcon, X, ChevronDown
} from "lucide-react";
import { apiRequest } from "@/lib/api";
import { useAuth } from "@/lib/auth";

const FOOD_CATEGORIES = [
  "Street Food", "Home Cooking", "Desserts", "Healthy Food", "Traditional", "International"
];

export default function UploadReelPage() {
  const router = useRouter();
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [location, setLocation] = useState("");
  const [recipeLinked, setRecipeLinked] = useState(false);
  const [recipeId, setRecipeId] = useState("");
  const [recipes, setRecipes] = useState<any[]>([]);
  const [allowComments, setAllowComments] = useState(true);
  const [showInFeed, setShowInFeed] = useState(true);
  const [aiExtract, setAiExtract] = useState(false);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (recipeLinked) {
      apiRequest("/recipes?limit=50").then(setRecipes).catch(() => {});
    }
  }, [recipeLinked]);

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && (file.type === "video/mp4" || file.type === "video/quicktime")) {
      if (file.size <= 100 * 1024 * 1024) {
        setSelectedFile(file);
        setError("");
      } else {
        setError("File exceeds 100MB limit.");
      }
    } else {
      setError("Please upload a .mp4 or .mov file.");
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 100 * 1024 * 1024) {
      setError("File exceeds 100MB limit.");
      return;
    }
    setSelectedFile(file);
    setError("");
  };

  const simulateProgress = () => {
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) { clearInterval(interval); return prev; }
        return prev + Math.random() * 12;
      });
    }, 300);
    return interval;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return router.push("/login");
    if (!selectedFile) { setError("Please select a video file."); return; }
    setUploading(true);
    setError("");

    const progressInterval = simulateProgress();

    try {
      const formData = new FormData();
      formData.append("video", selectedFile);
      formData.append("title", title);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("hashtags", hashtags);
      formData.append("location", location);
      formData.append("allow_comments", String(allowComments));
      formData.append("show_in_feed", String(showInFeed));
      formData.append("ai_extract", String(aiExtract));
      if (recipeLinked && recipeId) formData.append("recipe_id", recipeId);

      await apiRequest("/reels", { method: "POST", body: formData });

      clearInterval(progressInterval);
      setUploadProgress(100);
      setSuccess(true);
      setTimeout(() => router.push("/reels"), 1800);
    } catch (err: any) {
      clearInterval(progressInterval);
      setError(err.message || "Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#0D1511]">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <Link href="/reels" className="inline-flex items-center gap-1.5 text-sm text-stone-600 hover:text-stone-900 mb-6 font-medium transition">
          <ArrowLeft className="w-4 h-4" /> Back to Reels
        </Link>

        <div className="pb-4 border-b border-stone-200 dark:border-stone-700 mb-8">
          <h1 className="text-3xl font-extrabold text-stone-900 dark:text-white font-serif">Upload Food Reel</h1>
          <p className="text-sm text-stone-500 mt-1">Share short culinary magic — knife skills, plating aesthetics, and step-by-step teasers.</p>
        </div>

        {error && (
          <div className="p-4 mb-6 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {success && (
          <div className="p-4 mb-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Reel uploaded successfully! Redirecting…</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left — Preview */}
          <div className="md:col-span-1 space-y-4">
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-500">Preview</label>
            <div className="relative aspect-[9/16] bg-stone-900 rounded-3xl overflow-hidden shadow-xl border-4 border-stone-800 flex items-center justify-center">
              {selectedFile ? (
                <>
                  <div className="absolute inset-0 flex items-center justify-center bg-stone-800">
                    <Play className="w-16 h-16 text-white/50" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent flex flex-col justify-end p-5">
                    <span className="text-white text-sm font-bold line-clamp-2 mb-1">{title || "Your Reel Title"}</span>
                    {category && (
                      <span className="inline-block bg-[#059669]/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-full w-fit mb-1">{category}</span>
                    )}
                    <span className="text-white/60 text-[11px] line-clamp-1">{description || "Caption preview…"}</span>
                  </div>
                </>
              ) : (
                <div className="text-center p-6">
                  <Film className="w-10 h-10 text-stone-600 mx-auto mb-2" />
                  <span className="text-xs text-stone-400">9:16 Vertical Video</span>
                </div>
              )}
            </div>
            <span className="text-[11px] text-stone-400 block text-center">Max 60s • 1080×1920 recommended</span>
          </div>

          {/* Right — Form */}
          <div className="md:col-span-2 space-y-5">
            {/* Upload Zone */}
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => !selectedFile && fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition cursor-pointer ${
                isDragging
                  ? "border-[#059669] bg-emerald-50 dark:bg-emerald-900/10"
                  : selectedFile
                    ? "border-[#059669] bg-emerald-50/50 dark:bg-emerald-900/10 cursor-default"
                    : "border-stone-300 dark:border-stone-600 hover:border-[#059669] hover:bg-emerald-50/30"
              }`}
            >
              <input ref={fileInputRef} type="file" accept=".mp4,.mov,video/mp4,video/quicktime" onChange={handleFileSelect} className="hidden" />
              {selectedFile ? (
                <div className="space-y-2">
                  <div className="w-14 h-14 mx-auto bg-stone-800 rounded-xl flex items-center justify-center">
                    <Play className="w-7 h-7 text-white" />
                  </div>
                  <p className="font-semibold text-stone-900 dark:text-white text-sm">{selectedFile.name}</p>
                  <p className="text-xs text-stone-500">{formatFileSize(selectedFile.size)}</p>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setSelectedFile(null); setUploadProgress(0); }}
                    className="inline-flex items-center gap-1 text-xs text-rose-600 hover:text-rose-700 font-medium mt-1"
                  >
                    <X className="w-3 h-3" /> Remove
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <UploadCloud className="w-10 h-10 text-stone-400 mx-auto" />
                  <p className="font-semibold text-stone-700 dark:text-stone-200">Drop your food video here</p>
                  <p className="text-xs text-stone-500">or click to browse</p>
                  <p className="text-[11px] text-stone-400 mt-1">.mp4 .mov • Max 100MB</p>
                </div>
              )}
            </div>

            {/* Progress Bar */}
            {(uploading || uploadProgress > 0) && (
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-stone-500">
                  <span>Uploading…</span>
                  <span>{Math.round(Math.min(uploadProgress, 100))}%</span>
                </div>
                <div className="w-full h-2 bg-stone-200 dark:bg-stone-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#059669] rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(uploadProgress, 100)}%` }}
                  />
                </div>
              </div>
            )}

            {/* Core Fields */}
            <div className="bg-white dark:bg-[#1A2A22] p-6 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">Reel Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Secret to Fluffy Sourdough in 60 Seconds"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-600 bg-white dark:bg-[#0D1511] text-sm focus:outline-none focus:ring-2 focus:ring-[#059669]/30"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">Caption & Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  placeholder="Share your tips, flavor notes, or spark a conversation…"
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-600 bg-white dark:bg-[#0D1511] text-sm focus:outline-none focus:ring-2 focus:ring-[#059669]/30 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">Food Category</label>
                  <div className="relative">
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-200 dark:border-stone-600 bg-white dark:bg-[#0D1511] text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#059669]/30"
                    >
                      <option value="">Select category…</option>
                      {FOOD_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <ChevronDown className="w-4 h-4 text-stone-400 absolute right-3 top-3 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Mumbai, Maharashtra"
                    className="w-full px-3 py-2.5 rounded-xl border border-stone-200 dark:border-stone-600 bg-white dark:bg-[#0D1511] text-sm focus:outline-none focus:ring-2 focus:ring-[#059669]/30"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1 flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5" /> Hashtags <span className="text-stone-400 font-normal">(comma separated)</span>
                </label>
                <input
                  type="text"
                  value={hashtags}
                  onChange={(e) => setHashtags(e.target.value)}
                  placeholder="streetfood, quickbites, homecooking"
                  className="w-full px-3 py-2.5 rounded-xl border border-stone-200 dark:border-stone-600 bg-white dark:bg-[#0D1511] text-sm focus:outline-none focus:ring-2 focus:ring-[#059669]/30"
                />
              </div>
            </div>

            {/* Options */}
            <div className="bg-white dark:bg-[#1A2A22] p-6 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-stone-900 dark:text-white">Options</h3>

              {/* Recipe Link Toggle */}
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <LinkIcon className="w-4 h-4 text-stone-400" />
                  <span className="text-sm font-medium text-stone-700 dark:text-stone-300">Link to a Recipe</span>
                </div>
                <div
                  onClick={() => setRecipeLinked(!recipeLinked)}
                  className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${recipeLinked ? "bg-[#059669]" : "bg-stone-200 dark:bg-stone-600"}`}
                >
                  <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${recipeLinked ? "translate-x-6" : "translate-x-1"}`} />
                </div>
              </label>

              {recipeLinked && (
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">Select Recipe</label>
                  <select
                    value={recipeId}
                    onChange={(e) => setRecipeId(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-stone-200 dark:border-stone-600 bg-white dark:bg-[#0D1511] text-sm focus:outline-none"
                  >
                    <option value="">Choose a recipe…</option>
                    {recipes.map((r) => (
                      <option key={r.recipe_id || r.id} value={r.recipe_id || r.id}>{r.title}</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="border-t border-stone-100 dark:border-stone-700 pt-3 space-y-3">
                <label className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-stone-400" />
                    <span className="text-sm font-medium text-stone-700 dark:text-stone-300">Allow Comments</span>
                  </div>
                  <div
                    onClick={() => setAllowComments(!allowComments)}
                    className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${allowComments ? "bg-[#059669]" : "bg-stone-200 dark:bg-stone-600"}`}
                  >
                    <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${allowComments ? "translate-x-6" : "translate-x-1"}`} />
                  </div>
                </label>

                <label className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-stone-400" />
                    <span className="text-sm font-medium text-stone-700 dark:text-stone-300">Show in Reels Feed</span>
                  </div>
                  <div
                    onClick={() => setShowInFeed(!showInFeed)}
                    className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${showInFeed ? "bg-[#059669]" : "bg-stone-200 dark:bg-stone-600"}`}
                  >
                    <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${showInFeed ? "translate-x-6" : "translate-x-1"}`} />
                  </div>
                </label>
              </div>

              {/* AI Extract Toggle */}
              <div className="border-t border-stone-100 dark:border-stone-700 pt-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <div
                    onClick={() => setAiExtract(!aiExtract)}
                    className={`mt-0.5 w-11 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${aiExtract ? "bg-amber-500" : "bg-stone-200 dark:bg-stone-600"}`}
                  >
                    <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${aiExtract ? "translate-x-6" : "translate-x-1"}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      <span className="text-sm font-semibold text-stone-800 dark:text-stone-200">AI Recipe Extraction</span>
                    </div>
                    <p className="text-xs text-stone-500 mt-0.5">Extract recipe from this video using AI (requires confirmation before publishing)</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3">
              <Link
                href="/reels"
                className="px-5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-600 text-stone-700 dark:text-stone-300 text-sm font-semibold hover:bg-stone-50 dark:hover:bg-stone-800 transition"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={uploading || !selectedFile}
                className="px-7 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-bold transition shadow-sm disabled:opacity-50 flex items-center gap-2"
              >
                {uploading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Uploading…
                  </>
                ) : (
                  <>
                    <Film className="w-4 h-4" /> Publish Reel
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
