"use client";

import React, { useState } from "react";
import { Search, Send, Paperclip, CheckCheck } from "lucide-react";

interface Message {
  id: string;
  sender: "admin" | "other";
  text: string;
  time: string;
}

interface Conversation {
  id: string;
  name: string;
  role: string;
  context: string;
  avatarUrl: string;
  online: boolean;
  unreadCount?: number;
  lastMessage: string;
  lastTime: string;
  messages: Message[];
}

const initialConversations: Conversation[] = [
  {
    id: "ac-1",
    name: "Shahriar Kabir",
    role: "Student · CSE",
    context: "CSE-305 Database Management Systems",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
    online: true,
    unreadCount: 2,
    lastMessage: "Sir, my admit card is not showing in the portal yet.",
    lastTime: "10:24 AM",
    messages: [
      { id: "m1", sender: "other", text: "Assalamu alaikum, I am Shahriar from CSE 6th semester.", time: "10:20 AM" },
      { id: "m2", sender: "other", text: "Sir, my admit card is not showing in the portal yet.", time: "10:24 AM" },
    ],
  },
  {
    id: "ac-2",
    name: "Dr. Mohammad Rahman",
    role: "Associate Professor · CSE",
    context: "Result submission · CSE-305",
    avatarUrl:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80",
    online: true,
    unreadCount: 1,
    lastMessage: "I have submitted the CSE-305 grade sheet for approval.",
    lastTime: "09:15 AM",
    messages: [
      { id: "m1", sender: "admin", text: "Please submit the CSE-305 grade sheet by Thursday.", time: "Yesterday" },
      { id: "m2", sender: "other", text: "I have submitted the CSE-305 grade sheet for approval.", time: "09:15 AM" },
    ],
  },
  {
    id: "ac-3",
    name: "Emma Wilson",
    role: "Student · CSE",
    context: "Admission application APP-2026-002",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
    online: false,
    lastMessage: "Thank you for confirming my application status.",
    lastTime: "Yesterday",
    messages: [
      { id: "m1", sender: "other", text: "Could you confirm whether my application was received?", time: "Yesterday" },
      { id: "m2", sender: "admin", text: "Yes, your application is under review. We will notify you by email.", time: "Yesterday" },
      { id: "m3", sender: "other", text: "Thank you for confirming my application status.", time: "Yesterday" },
    ],
  },
  {
    id: "ac-4",
    name: "Prof. Dr. Israt Jahan",
    role: "Dean · BBA",
    context: "Faculty meeting agenda",
    avatarUrl:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
    online: false,
    lastMessage: "The BBA faculty meeting is moved to Sunday 11 AM.",
    lastTime: "Mon",
    messages: [
      { id: "m1", sender: "other", text: "The BBA faculty meeting is moved to Sunday 11 AM.", time: "Mon" },
    ],
  },
  {
    id: "ac-5",
    name: "Nabila Yasmin",
    role: "Student · ENG",
    context: "Event registration · Debate Championship",
    avatarUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
    online: true,
    lastMessage: "Can I add two more seats for my team?",
    lastTime: "Sun",
    messages: [
      { id: "m1", sender: "other", text: "Can I add two more seats for my team?", time: "Sun" },
    ],
  },
];

export default function AdminMessagesView() {
  const [conversations, setConversations] =
    useState<Conversation[]>(initialConversations);
  const [activeConvId, setActiveConvId] = useState<string>("ac-1");
  const [inputText, setInputText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const activeConv =
    conversations.find((c) => c.id === activeConvId) || conversations[0];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const text = inputText.trim();
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: "admin",
      text,
      time: "Just now",
    };
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConvId
          ? { ...c, lastMessage: text, lastTime: "Just now", messages: [...c.messages, newMsg] }
          : c
      )
    );
    setInputText("");
  };

  const filteredConversations = conversations.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.context.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">
          Messages
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
          Direct communication with students, teachers, and applicants
        </p>
      </div>

      <div className="w-full bg-white rounded-3xl border border-slate-200/80 shadow-2xs overflow-hidden flex flex-col md:flex-row min-h-[640px] max-h-[780px]">
        <div className="w-full md:w-80 lg:w-96 border-r border-slate-100 flex flex-col shrink-0 bg-slate-50/40">
          <div className="p-4 border-b border-slate-100 bg-white">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search student, teacher or topic..."
                className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl bg-slate-100/70 border border-slate-200/60 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-[#C69234]"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100/60">
            {filteredConversations.map((c) => {
              const isActive = c.id === activeConvId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setActiveConvId(c.id);
                    setConversations((prev) =>
                      prev.map((item) =>
                        item.id === c.id ? { ...item, unreadCount: 0 } : item
                      )
                    );
                  }}
                  className={`w-full p-4 flex items-start gap-3 text-left transition cursor-pointer ${
                    isActive
                      ? "bg-white border-l-4 border-[#C69234] shadow-2xs"
                      : "hover:bg-white/80"
                  }`}
                >
                  <div className="relative shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={c.avatarUrl}
                      alt={c.name}
                      className="w-11 h-11 rounded-full object-cover ring-2 ring-slate-100"
                    />
                    {c.online && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                        {c.name}
                      </h4>
                      <span className="text-[10px] text-slate-400 shrink-0 font-medium">
                        {c.lastTime}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-[#C69234] block truncate">
                      {c.context}
                    </span>
                    <p className="text-xs text-slate-500 truncate mt-0.5">{c.lastMessage}</p>
                  </div>
                  {c.unreadCount ? (
                    <span className="w-5 h-5 rounded-full bg-[#C69234] text-white text-[10px] font-bold flex items-center justify-center shrink-0 self-center">
                      {c.unreadCount}
                    </span>
                  ) : null}
                </button>
              );
            })}
            {filteredConversations.length === 0 && (
              <p className="p-4 text-xs text-slate-400">No conversations match your search.</p>
            )}
          </div>
        </div>

        <div className="flex-1 flex flex-col bg-white">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-white z-10">
            <div className="flex items-center gap-3">
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeConv.avatarUrl}
                  alt={activeConv.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100"
                />
                {activeConv.online && (
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                )}
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 leading-tight">
                  {activeConv.name}
                </h3>
                <span className="text-xs text-slate-500 block">
                  {activeConv.role} ·{" "}
                  <strong className="text-[#C69234] font-medium">{activeConv.context}</strong>
                </span>
              </div>
            </div>
            <span className="hidden sm:inline-block px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">
              {activeConv.online ? "Online Now" : "Offline"}
            </span>
          </div>

          <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-slate-50/30">
            <div className="flex justify-center my-2">
              <span className="px-3 py-1 rounded-full bg-slate-200/70 text-[10px] font-semibold text-slate-600">
                Today
              </span>
            </div>
            {activeConv.messages.map((m) => {
              const isAdmin = m.sender === "admin";
              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${isAdmin ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-md p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      isAdmin
                        ? "bg-[#0B1E36] text-white rounded-br-xs shadow-2xs"
                        : "bg-white text-slate-800 border border-slate-200/80 rounded-bl-xs shadow-2xs"
                    }`}
                  >
                    {m.text}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1 px-1">
                    <span>{m.time}</span>
                    {isAdmin && <CheckCheck className="w-3 h-3 text-blue-500" />}
                  </div>
                </div>
              );
            })}
          </div>

          <form
            onSubmit={handleSendMessage}
            className="p-3.5 sm:p-4 border-t border-slate-100 bg-white flex items-center gap-2"
          >
            <button
              type="button"
              onClick={() => alert("Attach a document to this conversation...")}
              className="p-2.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer shrink-0"
              title="Attach File"
            >
              <Paperclip className="w-4 h-4" />
            </button>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={`Reply to ${activeConv.name}...`}
              className="flex-1 px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-hidden focus:border-[#C69234]"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="px-4 py-2.5 rounded-xl bg-[#C69234] hover:bg-[#B87A1E] text-white text-xs font-bold transition active:scale-95 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0 flex items-center gap-1.5 shadow-2xs"
            >
              <span>Send</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
