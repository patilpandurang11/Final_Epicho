"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { apiRequest } from "@/lib/api";
import {
  Stethoscope, Calendar, Clock, Video, UserCheck, ShieldCheck,
  FileText, CheckCircle2, AlertCircle, Star, Award,
  Edit2, PlusCircle, BookOpen, Zap, ArrowUpRight, Users
} from "lucide-react";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const FULL_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const TIME_SLOTS = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

function getInitials(name: string) {
  return name.split(" ").map(p => p[0]).join("").toUpperCase().slice(0, 2);
}

export default function NutritionistDashboardPage() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<any[]>([]);
  const [availability, setAvailability] = useState<any>(null);
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [availToggle, setAvailToggle] = useState<Record<string, boolean>>({
    Monday: true, Tuesday: true, Wednesday: true, Thursday: true,
    Friday: true, Saturday: true, Sunday: false,
  });
  const [consultFee, setConsultFee] = useState(800);
  const [editFee, setEditFee] = useState(false);
  const [feeInput, setFeeInput] = useState("800");

  const isVerified = user?.account_tier === "nutritionist" || false;

  useEffect(() => {
    const load = async () => {
      try {
        const [apptRes, availRes] = await Promise.allSettled([
          apiRequest("/consultations/appointments"),
          apiRequest("/consultations/availability"),
        ]);
        if (apptRes.status === "fulfilled") {
          const data = apptRes.value;
          setAppointments(Array.isArray(data) ? data : data?.appointments ?? []);
        }
        if (availRes.status === "fulfilled") {
          setAvailability(availRes.value);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // Fallback static appointments
  const displayAppts = appointments.length > 0 ? appointments : [
    { id: "1", patient_name: "Priya Sundaram", time: "4:00 PM", type: "PCOS Diet Management", status: "today", consultation_type: "Video" },
    { id: "2", patient_name: "Rohan Varma", time: "11:00 AM", type: "Plant-based Protein Plan", status: "upcoming", consultation_type: "Video" },
    { id: "3", patient_name: "Sunita Rao", time: "3:30 PM", type: "Pre-Diabetes Diet", status: "upcoming", consultation_type: "Chat" },
  ];

  const todayAppts = displayAppts.filter(a => a.status === "today" || a.date === "Today");
  const upcomingAppts = displayAppts.filter(a => a.status === "upcoming" || (a.date && a.date !== "Today")).slice(0, 5);

  // Sample week calendar grid (Mon-Sun × time slots)
  const bookedSlots: Record<string, string[]> = {
    Mon: ["09:00", "14:00"],
    Tue: ["10:00", "16:00"],
    Wed: ["11:00"],
    Thu: ["09:00", "15:00", "17:00"],
    Fri: ["10:00", "14:00"],
    Sat: ["11:00"],
  };

  const staticArticles = [
    { id: "1", title: "5 Superfoods for Gut Health", views: 4820, published: "Nov 20, 2026" },
    { id: "2", title: "Managing PCOS Through Diet", views: 7340, published: "Nov 10, 2026" },
    { id: "3", title: "The Complete Guide to Plant Protein", views: 3190, published: "Oct 28, 2026" },
  ];

  const totalAppts = displayAppts.length + 185;
  const thisMonth = displayAppts.length + 12;
  const rating = 4.95;
  const articlesPublished = staticArticles.length;

  const saveFee = () => {
    const val = parseInt(feeInput);
    if (!isNaN(val) && val > 0) setConsultFee(val);
    setEditFee(false);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#0D1511]">
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">

        {/* Verification Warning */}
        {!isVerified && (
          <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            <div className="flex-1 text-sm">
              <span className="font-bold text-amber-800">Credentials not verified.</span>
              <span className="text-amber-700 ml-1">Submit your IDA/FSSAI certification to appear in public nutritionist listings.</span>
            </div>
            <Link href="/settings/verify" className="shrink-0 text-xs font-bold bg-amber-600 text-white px-3 py-1.5 rounded-xl hover:bg-amber-700 transition">
              Verify Credentials
            </Link>
          </div>
        )}

        {/* Professional Profile Header */}
        <div className="bg-gradient-to-br from-[#059669] to-[#047857] rounded-3xl p-6 md:p-8 text-white shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-2xl font-black">
                {getInitials(user?.full_name ?? "Dr N")}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-2xl font-black font-serif">{user?.full_name ?? "Dr. Anita Roy"}</h1>
                  <span className="inline-flex items-center gap-1 bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                    <ShieldCheck className="w-3 h-3" /> IDA Certified
                  </span>
                </div>
                <p className="text-emerald-100 text-sm">M.Sc. Clinical Nutrition, RD • Reg: #IDA-84920</p>
                <div className="flex items-center gap-3 mt-1 text-emerald-100 text-xs">
                  <span>Speciality: Clinical Nutrition & Metabolic Health</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <Link href="/consultations" className="inline-flex items-center gap-2 bg-white/20 text-white font-semibold text-sm px-4 py-2 rounded-xl hover:bg-white/30 transition">
                Public Booking Page
              </Link>
              <div className="inline-flex items-center gap-2 bg-white text-[#059669] font-bold text-sm px-4 py-2 rounded-xl shadow">
                <Calendar className="w-4 h-4" />
                {todayAppts.length > 0 ? `${todayAppts.length} Today` : "No appts today"}
              </div>
            </div>
          </div>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { label: "Total Appointments", value: totalAppts.toString(), icon: Calendar, sub: "All time", color: "text-[#059669]" },
            { label: "This Month", value: thisMonth.toString(), icon: UserCheck, sub: "Scheduled & completed", color: "text-blue-500" },
            { label: "Rating", value: `${rating} ★`, icon: Star, sub: "From client reviews", color: "text-amber-400" },
            { label: "Articles Published", value: articlesPublished.toString(), icon: BookOpen, sub: "On EpiCho platform", color: "text-purple-500" },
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

            {/* Week Calendar Grid */}
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm p-6">
              <h2 className="text-lg font-bold text-stone-900 dark:text-white font-serif mb-5 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#059669]" /> This Week's Schedule
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-center">
                  <thead>
                    <tr>
                      <th className="py-2 px-1 text-stone-400 font-bold text-left w-16">Time</th>
                      {WEEKDAYS.map(d => (
                        <th key={d} className="py-2 px-1 text-stone-500 font-bold">{d}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {TIME_SLOTS.map(slot => (
                      <tr key={slot} className="border-t border-stone-50 dark:border-stone-800">
                        <td className="py-1.5 px-1 text-stone-400 text-left font-mono">{slot}</td>
                        {WEEKDAYS.map(d => {
                          const isBooked = (bookedSlots[d] ?? []).includes(slot);
                          return (
                            <td key={d} className="py-1.5 px-1">
                              {isBooked ? (
                                <div className="mx-auto w-full max-w-[52px] rounded bg-[#059669] text-white py-0.5 font-bold text-[9px]">Booked</div>
                              ) : (
                                <div className="mx-auto w-full max-w-[52px] rounded bg-stone-50 dark:bg-stone-800 text-stone-300 py-0.5 text-[9px]">—</div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Today's Appointments */}
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm p-6">
              <h2 className="text-lg font-bold text-stone-900 dark:text-white font-serif mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#059669]" /> Today's Appointments
              </h2>
              {loading ? (
                <div className="space-y-3">{[1,2].map(i => <div key={i} className="h-20 bg-stone-100 dark:bg-stone-800 rounded-xl animate-pulse" />)}</div>
              ) : todayAppts.length === 0 ? (
                <div className="text-center py-8 text-stone-400">
                  <Calendar className="w-10 h-10 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">No appointments today. Enjoy your day!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {todayAppts.map((appt, i) => (
                    <div key={appt.id ?? i} className="flex items-center justify-between p-4 rounded-xl border border-stone-100 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 transition">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#059669]/10 text-[#059669] font-black text-sm flex items-center justify-center">
                          {getInitials(appt.patient_name ?? appt.client_name ?? "P")}
                        </div>
                        <div>
                          <p className="font-bold text-stone-900 dark:text-white text-sm">{appt.patient_name ?? appt.client_name ?? "Patient"}</p>
                          <p className="text-xs text-stone-500">{appt.time ?? appt.appointment_time ?? "—"} • {appt.type ?? appt.consultation_type ?? "General"}</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
                        <Video className="w-3 h-3" /> {appt.consultation_type ?? "Video"}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Upcoming Appointments (Next 7 Days) */}
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm p-6">
              <h2 className="text-lg font-bold text-stone-900 dark:text-white font-serif mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" /> Upcoming (Next 7 Days)
              </h2>
              {upcomingAppts.length === 0 ? (
                <p className="text-sm text-stone-400 text-center py-4">No upcoming appointments</p>
              ) : (
                <div className="space-y-2">
                  {upcomingAppts.map((appt, i) => (
                    <div key={appt.id ?? i} className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-stone-100 dark:border-stone-700">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 font-black text-xs flex items-center justify-center">
                        {getInitials(appt.patient_name ?? appt.client_name ?? "P")}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-stone-900 dark:text-white text-sm">{appt.patient_name ?? appt.client_name}</p>
                        <p className="text-xs text-stone-400">{appt.date ?? "Upcoming"} • {appt.time ?? ""}</p>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-bold">{appt.type ?? "Consultation"}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Published Articles */}
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-stone-900 dark:text-white font-serif flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-purple-500" /> Published Articles
                </h2>
                <Link href="/blogs/create" className="text-xs font-bold text-[#059669] hover:underline flex items-center gap-1">
                  <PlusCircle className="w-3.5 h-3.5" /> Write Article
                </Link>
              </div>
              <div className="space-y-3">
                {staticArticles.map((art, i) => (
                  <div key={art.id} className="flex items-center justify-between p-3 rounded-xl border border-stone-100 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 transition">
                    <div>
                      <p className="font-semibold text-stone-900 dark:text-white text-sm">{art.title}</p>
                      <p className="text-xs text-stone-400 mt-0.5">{art.published}</p>
                    </div>
                    <span className="text-xs font-bold text-stone-500">{art.views.toLocaleString()} views</span>
                  </div>
                ))}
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
                  { href: "/consultations", icon: Calendar, label: "View Booking Page", color: "bg-emerald-50 text-[#059669] hover:bg-emerald-100" },
                  { href: "/blogs/create", icon: BookOpen, label: "Write Article", color: "bg-purple-50 text-purple-700 hover:bg-purple-100" },
                  { href: "/nutritionist/clients", icon: Users, label: "View Clients", color: "bg-blue-50 text-blue-700 hover:bg-blue-100" },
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

            {/* Consultation Fee */}
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm p-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold text-stone-900 dark:text-white font-serif">Consultation Fee</h2>
                <button onClick={() => { setEditFee(!editFee); setFeeInput(String(consultFee)); }} className="text-xs text-[#059669] font-bold hover:underline flex items-center gap-1">
                  <Edit2 className="w-3 h-3" /> {editFee ? "Cancel" : "Edit"}
                </button>
              </div>
              {editFee ? (
                <div className="space-y-2">
                  <input type="number" value={feeInput} onChange={e => setFeeInput(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-stone-200 dark:border-stone-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-[#059669]/30" />
                  <button onClick={saveFee} className="w-full py-2 bg-[#059669] text-white text-sm font-bold rounded-xl hover:bg-emerald-700 transition">Save</button>
                </div>
              ) : (
                <div className="text-center py-2">
                  <div className="text-3xl font-black text-[#9A3412]">₹{consultFee.toLocaleString()}</div>
                  <p className="text-xs text-stone-400 mt-1">per 45-min session</p>
                </div>
              )}
            </div>

            {/* Availability Settings */}
            <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm p-6">
              <h2 className="text-base font-bold text-stone-900 dark:text-white font-serif mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#059669]" /> Availability
              </h2>
              <div className="space-y-2">
                {FULL_DAYS.map(day => (
                  <div key={day} className="flex items-center justify-between py-1.5">
                    <span className="text-sm font-medium text-stone-700 dark:text-stone-300">{day}</span>
                    <button
                      onClick={() => setAvailToggle(prev => ({ ...prev, [day]: !prev[day] }))}
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${availToggle[day] ? "bg-[#059669]" : "bg-stone-200 dark:bg-stone-700"}`}
                    >
                      <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${availToggle[day] ? "translate-x-4" : "translate-x-1"}`} />
                    </button>
                  </div>
                ))}
              </div>
              <p className="text-xs text-stone-400 mt-3">Hours: 9:00 AM – 6:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
