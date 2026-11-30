"use client";

import React, { useState, useEffect } from "react";
import {
  HeartHandshake,
  ShieldCheck,
  Calendar,
  Clock,
  Video,
  Star,
  Search,
  X,
  Filter,
  AlertCircle,
  CheckCircle2,
  Stethoscope,
  User
} from "lucide-react";
import { apiRequest } from "@/lib/api";
import { useAuth } from "@/lib/auth";

const SPECIALTIES = [
  "All",
  "Weight Loss",
  "Sports Nutrition",
  "Diabetes",
  "Pediatric",
  "PCOS & Hormonal",
  "Gut Health",
  "Heart Health",
  "Vegan & Plant-based",
  "Eating Disorders",
];

const TIME_SLOTS = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM",
];

function getNextDays(n: number): string[] {
  const days: string[] = [];
  for (let i = 1; i <= n; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push(d.toISOString().split("T")[0]);
  }
  return days;
}

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  return (
    <span className="text-amber-400 text-sm">
      {"★".repeat(full)}{"☆".repeat(5 - full)}
      <span className="text-stone-500 text-xs font-semibold ml-1">{rating.toFixed(1)}</span>
    </span>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-3xl border border-stone-100 p-6 shadow-sm space-y-4 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="w-14 h-14 rounded-full bg-stone-200" />
        <div className="space-y-2 flex-1">
          <div className="h-4 bg-stone-200 rounded w-3/4" />
          <div className="h-3 bg-stone-100 rounded w-1/2" />
        </div>
      </div>
      <div className="h-3 bg-stone-100 rounded w-full" />
      <div className="h-3 bg-stone-100 rounded w-5/6" />
      <div className="flex gap-2">
        <div className="h-5 bg-stone-100 rounded-full w-20" />
        <div className="h-5 bg-stone-100 rounded-full w-20" />
      </div>
      <div className="h-9 bg-stone-200 rounded-xl" />
    </div>
  );
}

export default function ConsultationsPage() {
  const { user } = useAuth();
  const [nutritionists, setNutritionists] = useState<any[]>([]);
  const [myAppointments, setMyAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");

  // Booking Modal
  const [selectedNutritionist, setSelectedNutritionist] = useState<any>(null);
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState(TIME_SLOTS[0]);
  const [bookingNotes, setBookingNotes] = useState("");
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const NEXT_DAYS = getNextDays(14);

  const fetchData = async () => {
    try {
      const nuts = await apiRequest("/consultations/nutritionists");
      setNutritionists(Array.isArray(nuts) ? nuts : nuts?.nutritionists ?? []);
      if (user) {
        const apps = await apiRequest("/consultations/my-appointments").catch(() => []);
        setMyAppointments(Array.isArray(apps) ? apps : []);
      }
    } catch (err) {
      console.error(err);
      // Use fallback static data
      setNutritionists([
        {
          nutritionist_id: "1",
          user_id: "u1",
          full_name: "Dr. Anita Roy",
          credentials: "M.Sc. Clinical Nutrition, RD",
          specializations: ["Diabetes", "PCOS & Hormonal", "Gut Health"],
          bio: "15+ years of clinical practice specializing in metabolic health and hormonal nutrition for women.",
          consultation_fee: 800,
          rating: 4.95,
          reviews_count: 56,
          is_verified: true,
          is_available: true,
        },
        {
          nutritionist_id: "2",
          user_id: "u2",
          full_name: "Dr. Ravi Kapoor",
          credentials: "M.Sc. Sports Nutrition, CSSD",
          specializations: ["Sports Nutrition", "Weight Loss", "Vegan & Plant-based"],
          bio: "Certified sports dietitian working with athletes and fitness enthusiasts for peak performance.",
          consultation_fee: 1200,
          rating: 4.8,
          reviews_count: 34,
          is_verified: true,
          is_available: false,
        },
        {
          nutritionist_id: "3",
          user_id: "u3",
          full_name: "Dr. Meena Sharma",
          credentials: "M.Sc. Dietetics, Pediatric Nutrition",
          specializations: ["Pediatric", "Heart Health", "Weight Loss"],
          bio: "Specialized in child nutrition and family wellness programs. 10 years experience.",
          consultation_fee: 600,
          rating: 4.7,
          reviews_count: 42,
          is_verified: true,
          is_available: true,
        },
        {
          nutritionist_id: "4",
          user_id: "u4",
          full_name: "Dr. Priya Nair",
          credentials: "Ph.D. Nutrition Science",
          specializations: ["Eating Disorders", "Gut Health", "PCOS & Hormonal"],
          bio: "Research-backed approach to eating psychology and clinical nutrition therapy.",
          consultation_fee: 1500,
          rating: 4.9,
          reviews_count: 18,
          is_verified: true,
          is_available: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const filtered = nutritionists.filter(n => {
    const matchSearch = !searchQuery ||
      n.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.bio?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.specializations?.some((s: string) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchSpec = selectedSpecialty === "All" ||
      n.specializations?.includes(selectedSpecialty);
    return matchSearch && matchSpec;
  });

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert("Please log in to book a consultation.");
      window.location.href = "/login";
      return;
    }
    if (!selectedNutritionist || !bookingDate || !bookingTime) return;

    setIsBooking(true);
    try {
      // Convert "10:00 AM" → "10:00"
      const timeParsed = bookingTime.replace(" AM", "").replace(" PM", "");
      const hour12 = parseInt(timeParsed.split(":")[0]);
      const ispm = bookingTime.includes("PM") && hour12 !== 12;
      const hour24 = ispm ? hour12 + 12 : bookingTime.includes("AM") && hour12 === 12 ? 0 : hour12;
      const mins = timeParsed.split(":")[1];
      const isoTime = new Date(`${bookingDate}T${String(hour24).padStart(2, "0")}:${mins}:00Z`).toISOString();

      await apiRequest("/consultations/book", {
        method: "POST",
        body: JSON.stringify({
          nutritionist_id: selectedNutritionist.user_id,
          appointment_time: isoTime,
          duration_minutes: 45,
          consultation_notes: bookingNotes,
        }),
      });

      setBookingSuccess(true);
      setTimeout(() => {
        setSelectedNutritionist(null);
        setBookingSuccess(false);
        setBookingDate("");
        setBookingTime(TIME_SLOTS[0]);
        setBookingNotes("");
        fetchData();
      }, 2000);
    } catch (err: any) {
      alert(err.message || "Failed to book. Please try again.");
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#0D1511]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold uppercase tracking-wider">
            <HeartHandshake className="w-3.5 h-3.5 text-[#059669]" />
            Certified Nutrition Care
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-stone-900 dark:text-white tracking-tight">
            Find Your Nutritionist
          </h1>
          <p className="text-stone-600 dark:text-stone-400 text-sm sm:text-base leading-relaxed">
            Book confidential 1-on-1 consultations with verified dietitians and clinical nutritionists.
            Consent-based health information sharing.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="space-y-4">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by name, specialty, or condition..."
              className="w-full pl-12 pr-10 py-3.5 rounded-2xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-900 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#059669]/30 shadow-sm"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Specialty Filter Chips */}
          <div className="flex flex-wrap gap-2 justify-center">
            {SPECIALTIES.map(sp => (
              <button
                key={sp}
                onClick={() => setSelectedSpecialty(sp)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                  selectedSpecialty === sp
                    ? "bg-[#059669] text-white shadow-sm"
                    : "bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-600 hover:border-[#059669] hover:text-[#059669]"
                }`}
              >
                {sp}
              </button>
            ))}
          </div>
        </div>

        {/* My Upcoming Appointments */}
        {myAppointments.length > 0 && (
          <section className="bg-white dark:bg-stone-900 rounded-3xl border border-stone-100 dark:border-stone-700 p-6 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-stone-900 dark:text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#059669]" />
              Your Scheduled Appointments
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myAppointments.map((app, i) => (
                <div key={app.consultation_id ?? i} className="p-4 rounded-2xl bg-amber-50 dark:bg-stone-800 border border-amber-200 dark:border-stone-600 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-[#9A3412] dark:text-orange-300">
                      With {app.nutritionist_name ?? "Nutritionist"}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold uppercase text-[10px]">
                      {app.status ?? "Scheduled"}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-stone-600 dark:text-stone-400">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(app.appointment_time).toLocaleDateString("en-IN")}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {app.duration_minutes ?? 45} min</span>
                  </div>
                  {app.meet_link && (
                    <a href={app.meet_link} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#059669] text-white font-bold text-xs hover:bg-emerald-800 transition">
                      <Video className="w-3.5 h-3.5" /> Join Video Call
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Nutritionist Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => <SkeletonCard key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <Stethoscope className="w-16 h-16 mx-auto text-stone-200 dark:text-stone-700 mb-4" />
            <h3 className="text-lg font-bold text-stone-900 dark:text-white mb-2">No nutritionists found</h3>
            <p className="text-stone-500 text-sm mb-4">Try adjusting your search or filter.</p>
            <button onClick={() => { setSearchQuery(""); setSelectedSpecialty("All"); }}
              className="text-sm font-bold text-[#059669] hover:underline">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((nut) => (
              <div key={nut.nutritionist_id} className="bg-white dark:bg-stone-900 rounded-3xl border border-stone-100 dark:border-stone-700 p-6 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-5 group">
                <div className="space-y-4">
                  {/* Avatar + Name */}
                  <div className="flex items-start gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-[#059669]/10 text-[#059669] font-black text-lg flex items-center justify-center shrink-0">
                      {(nut.full_name ?? "D").split(" ").map((p: string) => p[0]).join("").slice(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h3 className="font-bold text-sm text-stone-900 dark:text-white">{nut.full_name}</h3>
                        {nut.is_verified && <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0" />}
                      </div>
                      <span className="text-xs text-stone-500 dark:text-stone-400 font-medium">{nut.credentials}</span>
                      <div className="mt-1">
                        <StarRating rating={nut.rating ?? 4.8} />
                        <span className="text-[10px] text-stone-400 ml-1">({nut.reviews_count ?? 0} reviews)</span>
                      </div>
                    </div>
                  </div>

                  {/* Availability Badge */}
                  <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    nut.is_available !== false ? "bg-emerald-100 text-emerald-800" : "bg-stone-100 text-stone-500"
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${nut.is_available !== false ? "bg-emerald-500" : "bg-stone-400"}`} />
                    {nut.is_available !== false ? "Available" : "Busy"}
                  </span>

                  <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed line-clamp-2">{nut.bio}</p>

                  {/* Specializations */}
                  <div className="flex flex-wrap gap-1.5">
                    {(nut.specializations ?? []).slice(0, 3).map((sp: string, i: number) => (
                      <span key={i} className="px-2 py-0.5 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-[10px] font-semibold">
                        {sp}
                      </span>
                    ))}
                    {(nut.specializations ?? []).length > 3 && (
                      <span className="text-[10px] text-stone-400">+{nut.specializations.length - 3}</span>
                    )}
                  </div>
                </div>

                {/* Fee + Book Button */}
                <div className="pt-4 border-t border-stone-100 dark:border-stone-700">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-stone-400 font-semibold block">Consultation Fee</span>
                      <span className="text-lg font-black text-[#9A3412]">₹{nut.consultation_fee}</span>
                      <span className="text-xs text-stone-400"> / session</span>
                    </div>
                    <button
                      onClick={() => setSelectedNutritionist(nut)}
                      disabled={nut.is_available === false}
                      className="px-4 py-2 rounded-xl bg-[#059669] text-white font-bold text-xs hover:bg-emerald-800 transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Booking Modal */}
      {selectedNutritionist && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-stone-900 rounded-3xl p-6 sm:p-8 w-full max-w-md shadow-2xl">
            {bookingSuccess ? (
              <div className="text-center py-8 space-y-3">
                <CheckCircle2 className="w-14 h-14 text-[#059669] mx-auto" />
                <h3 className="text-lg font-black text-stone-900 dark:text-white">Booking Confirmed!</h3>
                <p className="text-sm text-stone-500">Your consultation with <strong>{selectedNutritionist.full_name}</strong> has been scheduled. You'll receive a confirmation email shortly.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between border-b border-stone-100 dark:border-stone-700 pb-4 mb-5">
                  <div>
                    <h3 className="font-bold text-stone-900 dark:text-white text-base">Book Consultation</h3>
                    <p className="text-xs text-stone-500 mt-0.5">With {selectedNutritionist.full_name}</p>
                  </div>
                  <button onClick={() => setSelectedNutritionist(null)} className="text-stone-400 hover:text-stone-600 font-bold text-xl leading-none">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Fee Display */}
                <div className="bg-amber-50 dark:bg-stone-800 rounded-2xl p-3 mb-5 flex items-center justify-between">
                  <div className="text-xs text-stone-600 dark:text-stone-400">
                    <span className="font-bold text-stone-900 dark:text-white">{selectedNutritionist.full_name}</span>
                    <br />45-min session
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-black text-[#9A3412]">₹{selectedNutritionist.consultation_fee}</span>
                    <span className="text-xs text-stone-400 block">INR</span>
                  </div>
                </div>

                <form onSubmit={handleBook} className="space-y-4">
                  {/* Date */}
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 dark:text-stone-300 mb-1.5">Select Date</label>
                    <select
                      required
                      value={bookingDate}
                      onChange={e => setBookingDate(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-stone-200 dark:border-stone-600 bg-white dark:bg-stone-800 text-sm font-medium text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#059669]/30"
                    >
                      <option value="">Choose a date…</option>
                      {NEXT_DAYS.map(d => (
                        <option key={d} value={d}>
                          {new Date(d).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Time Slot */}
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 dark:text-stone-300 mb-1.5">Select Time Slot</label>
                    <div className="grid grid-cols-3 gap-2">
                      {TIME_SLOTS.map(slot => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setBookingTime(slot)}
                          className={`py-2 rounded-xl text-xs font-bold border transition ${
                            bookingTime === slot
                              ? "bg-[#059669] text-white border-[#059669]"
                              : "bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 border-stone-200 dark:border-stone-600 hover:border-[#059669] hover:text-[#059669]"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 dark:text-stone-300 mb-1.5">Health Goals / Notes</label>
                    <textarea
                      placeholder="Describe your health goals (e.g. weight management, diabetes diet, sports nutrition)..."
                      value={bookingNotes}
                      onChange={e => setBookingNotes(e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-stone-600 bg-transparent text-sm font-medium text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#059669]/30 resize-none"
                    />
                  </div>

                  {/* Notice */}
                  <div className="flex items-start gap-2 text-xs text-stone-500 dark:text-stone-400">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Consent-based DPDP health data sharing. Your information is confidential and used only for the consultation.</span>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedNutritionist(null)}
                      className="flex-1 py-2.5 rounded-xl border border-stone-200 dark:border-stone-600 text-stone-700 dark:text-stone-300 font-bold text-sm hover:bg-stone-50 dark:hover:bg-stone-800 transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isBooking || !bookingDate}
                      className="flex-1 py-2.5 rounded-xl bg-[#059669] text-white font-bold text-sm hover:bg-emerald-800 transition disabled:opacity-60"
                    >
                      {isBooking ? "Confirming…" : "Confirm Booking"}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
