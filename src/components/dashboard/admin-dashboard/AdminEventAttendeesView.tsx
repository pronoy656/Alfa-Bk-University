"use client";

import React, { useMemo, useState } from "react";
import { Search, CheckCircle2, ChevronDown } from "lucide-react";

export interface EventRegistration {
  id: string;
  event: string;
  attendeeName: string;
  email: string;
  phone: string;
  studyLevel: string;
  ticketType: string;
  seats: number;
  registeredDate: string;
  checkedIn: boolean;
}

const EVENTS = [
  "Annual Science & Innovation Fair 2026",
  "Career Fair & Employer Meetup",
  "National Debate Championship",
  "Alumni Homecoming & Cultural Evening",
];

const initialRegistrations: EventRegistration[] = [
  { id: "reg-1", event: EVENTS[0], attendeeName: "Shahriar Kabir", email: "shahriar.kabir@alfa.edu.rs", phone: "+381 64 123 4567", studyLevel: "Bachelor (Undergraduate)", ticketType: "Student", seats: 1, registeredDate: "Nov 04, 2026", checkedIn: true },
  { id: "reg-2", event: EVENTS[0], attendeeName: "Emma Wilson", email: "emma.wilson@alfa.edu.rs", phone: "+381 64 234 5678", studyLevel: "Bachelor (Undergraduate)", ticketType: "Student", seats: 2, registeredDate: "Nov 05, 2026", checkedIn: false },
  { id: "reg-3", event: EVENTS[0], attendeeName: "Marko Petrovic", email: "marko.p@gmail.com", phone: "+381 11 123 4567", studyLevel: "General Visitor / High School Senior", ticketType: "General", seats: 3, registeredDate: "Nov 06, 2026", checkedIn: false },
  { id: "reg-4", event: EVENTS[1], attendeeName: "Sarah Chen", email: "sarah.chen@alfa.edu.rs", phone: "+381 64 345 6789", studyLevel: "Master Academic Studies", ticketType: "Student", seats: 1, registeredDate: "Nov 07, 2026", checkedIn: true },
  { id: "reg-5", event: EVENTS[1], attendeeName: "James Park", email: "james.park@alfa.edu.rs", phone: "+381 64 456 7890", studyLevel: "Bachelor (Undergraduate)", ticketType: "Student", seats: 1, registeredDate: "Nov 08, 2026", checkedIn: false },
  { id: "reg-6", event: EVENTS[1], attendeeName: "Ana Jovanovic", email: "ana.jovanovic@gmail.com", phone: "+381 64 567 8901", studyLevel: "Doctoral Studies (PhD)", ticketType: "VIP", seats: 2, registeredDate: "Nov 09, 2026", checkedIn: false },
  { id: "reg-7", event: EVENTS[2], attendeeName: "Nabila Yasmin", email: "nabila.yasmin@alfa.edu.rs", phone: "+381 64 901 2345", studyLevel: "Bachelor (Undergraduate)", ticketType: "Student", seats: 4, registeredDate: "Nov 10, 2026", checkedIn: true },
  { id: "reg-8", event: EVENTS[2], attendeeName: "Lisa Anderson", email: "lisa.anderson@alfa.edu.rs", phone: "+381 64 678 9012", studyLevel: "Bachelor (Undergraduate)", ticketType: "General", seats: 2, registeredDate: "Nov 11, 2026", checkedIn: false },
  { id: "reg-9", event: EVENTS[3], attendeeName: "Tania Ahmed", email: "tania.ahmed@alfa.edu.rs", phone: "+381 64 789 0123", studyLevel: "Master Academic Studies", ticketType: "Alumni", seats: 2, registeredDate: "Nov 12, 2026", checkedIn: false },
  { id: "reg-10", event: EVENTS[3], attendeeName: "Rahat Khan", email: "rahat.khan@alfa.edu.rs", phone: "+381 64 890 1234", studyLevel: "General Visitor / High School Senior", ticketType: "Alumni", seats: 1, registeredDate: "Nov 13, 2026", checkedIn: true },
];

export default function AdminEventAttendeesView() {
  const [registrations, setRegistrations] =
    useState<EventRegistration[]>(initialRegistrations);
  const [eventFilter, setEventFilter] = useState("All Events");
  const [searchQuery, setSearchQuery] = useState("");
  const [notification, setNotification] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const filtered = useMemo(
    () =>
      registrations.filter((r) => {
        const q = searchQuery.toLowerCase();
        return (
          (eventFilter === "All Events" || r.event === eventFilter) &&
          (r.attendeeName.toLowerCase().includes(q) ||
            r.email.toLowerCase().includes(q) ||
            r.event.toLowerCase().includes(q))
        );
      }),
    [registrations, eventFilter, searchQuery]
  );

  const toggleCheckIn = (id: string) => {
    setRegistrations((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        showToast(
          r.checkedIn
            ? `Check-in removed for ${r.attendeeName}.`
            : `${r.attendeeName} checked in.`
        );
        return { ...r, checkedIn: !r.checkedIn };
      })
    );
  };

  const checkedInCount = filtered.filter((r) => r.checkedIn).length;
  const totalSeats = filtered.reduce((sum, r) => sum + r.seats, 0);

  return (
    <div className="w-full space-y-5">
      {notification && (
        <div className="fixed top-20 right-8 z-50 rounded-2xl bg-emerald-600 text-white px-5 py-3 shadow-lg flex items-center gap-2 text-sm font-bold animate-in fade-in slide-in-from-top-4 duration-200">
          <CheckCircle2 className="w-5 h-5" />
          <span>{notification}</span>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">
            Event Attendees
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
            Registrations from the public event registration form · {filtered.length}{" "}
            registrations · {totalSeats} seats · {checkedInCount} checked in
          </p>
        </div>
        <div className="relative min-w-[260px] lg:min-w-[320px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by attendee, email or event..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 placeholder:text-slate-400 focus:outline-hidden focus:border-[#C69234] shadow-2xs"
          />
        </div>
      </div>

      <div className="max-w-md">
        <span className="block text-[11px] font-semibold text-slate-400 mb-1 ml-0.5">
          Event
        </span>
        <div className="relative">
          <select
            value={eventFilter}
            onChange={(e) => setEventFilter(e.target.value)}
            className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 pr-8 text-xs font-semibold text-slate-700 shadow-2xs focus:outline-hidden focus:border-[#C69234] cursor-pointer"
          >
            <option value="All Events">All Events</option>
            {EVENTS.map((ev) => (
              <option key={ev} value={ev}>
                {ev}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3.5 px-4 sm:px-6">Event</th>
                <th className="py-3.5 px-4 sm:px-6">Attendee</th>
                <th className="py-3.5 px-4 sm:px-6">Email</th>
                <th className="py-3.5 px-4 sm:px-6">Phone</th>
                <th className="py-3.5 px-4 sm:px-6">Program Level</th>
                <th className="py-3.5 px-4 sm:px-6">Ticket Type</th>
                <th className="py-3.5 px-4 sm:px-6">Seats</th>
                <th className="py-3.5 px-4 sm:px-6">Registered</th>
                <th className="py-3.5 px-4 sm:px-6">Check-in</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
              {filtered.length > 0 ? (
                filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/60 transition">
                    <td className="py-4 px-4 sm:px-6 font-semibold text-slate-900 min-w-[180px]">
                      {r.event}
                    </td>
                    <td className="py-4 px-4 sm:px-6 whitespace-nowrap">{r.attendeeName}</td>
                    <td className="py-4 px-4 sm:px-6 whitespace-nowrap">{r.email}</td>
                    <td className="py-4 px-4 sm:px-6 whitespace-nowrap">{r.phone}</td>
                    <td className="py-4 px-4 sm:px-6 whitespace-nowrap">{r.studyLevel}</td>
                    <td className="py-4 px-4 sm:px-6 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded-lg bg-amber-50 text-[#9E7321] font-bold text-[11px] border border-amber-200/60">
                        {r.ticketType}
                      </span>
                    </td>
                    <td className="py-4 px-4 sm:px-6">{r.seats}</td>
                    <td className="py-4 px-4 sm:px-6 whitespace-nowrap">{r.registeredDate}</td>
                    <td className="py-4 px-4 sm:px-6 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => toggleCheckIn(r.id)}
                        aria-pressed={r.checkedIn}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                          r.checkedIn
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200/60"
                            : "bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200/70"
                        }`}
                      >
                        {r.checkedIn ? "Checked In" : "Not Checked In"}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-slate-400 text-xs">
                    No registrations match the current filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
