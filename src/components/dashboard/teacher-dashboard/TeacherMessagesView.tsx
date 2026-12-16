"use client";

import React, { useState } from "react";
import { Search, Send, Paperclip, CheckCheck } from "lucide-react";

interface Message {
  id: string;
  sender: "teacher" | "student";
  text: string;
  time: string;
}

interface Conversation {
  id: string;
  name: string;
  role: string;
  course: string;
  avatarUrl: string;
  online: boolean;
  unreadCount?: number;
  lastMessage: string;
  lastTime: string;
  messages: Message[];
}

const initialConversations: Conversation[] = [
  {
    id: "tc-1",
    name: "Shahriar Kabir",
    role: "Student · CSE",
    course: "Database Management Systems (CSE-305)",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    online: true,
    unreadCount: 1,
    lastMessage: "Understood, thank you sir! I have submitted the draft PDF.",
    lastTime: "10:02 AM",
    messages: [
      {
        id: "tm-1",
        sender: "student",
        text: "Assalamu Alaikum Dr. Rahman, could you please clarify question 3 regarding BCNF decomposition from Assignment 4?",
        time: "09:45 AM",
      },
      {
        id: "tm-2",
        sender: "teacher",
        text: "Wa Alaikum Assalam Shahriar. In step 3, make sure you compute the canonical cover first before projecting functional dependencies.",
        time: "09:52 AM",
      },
      {
        id: "tm-3",
        sender: "student",
        text: "Understood, thank you sir! I have submitted the draft PDF.",
        time: "10:02 AM",
      },
    ],
  },
  {
    id: "tc-2",
    name: "Emma Wilson",
    role: "Student · CSE",
    course: "Software Engineering (CSE-311)",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
    online: true,
    lastMessage: "Our group has uploaded the UML class diagram for review.",
    lastTime: "Yesterday",
    messages: [
      {
        id: "tm-21",
        sender: "student",
        text: "Good afternoon sir, our group has uploaded the UML class diagram for review. Could you check the aggregation relationships?",
        time: "Yesterday, 04:12 PM",
      },
      {
        id: "tm-22",
        sender: "teacher",
        text: "Thank you Emma. I will review it before Thursday's class and share feedback in the assignment thread.",
        time: "Yesterday, 05:03 PM",
      },
    ],
  },
  {
    id: "tc-3",
    name: "Tania Ahmed",
    role: "Student · CSE",
    course: "Data Structures (CSE-201)",
    avatarUrl:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
    online: false,
    unreadCount: 2,
    lastMessage: "Sir, will the red-black tree lab be repeated next week?",
    lastTime: "Oct 06",
    messages: [
      {
        id: "tm-31",
        sender: "student",
        text: "Sir, will the red-black tree lab be repeated next week? I missed the rotation practice session.",
        time: "Oct 06, 02:15 PM",
      },
    ],
  },
  {
    id: "tc-4",
    name: "Michael Torres",
    role: "Student · CSE",
    course: "Computer Networks (CSE-315)",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
    online: false,
    lastMessage: "Thank you sir, the subnetting worksheet is clear now.",
    lastTime: "Oct 04",
    messages: [
      {
        id: "tm-41",
        sender: "student",
        text: "Sir, in the subnetting worksheet, should we reserve the network and broadcast addresses for every subnet?",
        time: "Oct 04, 11:20 AM",
      },
      {
        id: "tm-42",
        sender: "teacher",
        text: "Yes Michael, reserve both addresses unless the question explicitly asks for point-to-point links.",
        time: "Oct 04, 12:05 PM",
      },
      {
        id: "tm-43",
        sender: "student",
        text: "Thank you sir, the subnetting worksheet is clear now.",
        time: "Oct 04, 12:18 PM",
      },
    ],
  },
  {
    id: "tc-5",
    name: "Sarah Chen",
    role: "Student · CSE",
    course: "Database Management Systems (CSE-305)",
    avatarUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
    online: true,
    lastMessage: "I have shared the ER diagram draft with my group members.",
    lastTime: "Oct 02",
    messages: [
      {
        id: "tm-51",
        sender: "student",
        text: "Good morning sir, I have shared the ER diagram draft with my group members for the course project.",
        time: "Oct 02, 09:00 AM",
      },
    ],
  },
];

export default function TeacherMessagesView() {
  const [conversations, setConversations] =
    useState<Conversation[]>(initialConversations);
  const [activeConvId, setActiveConvId] = useState<string>("tc-1");
  const [inputText, setInputText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const activeConv =
    conversations.find((c) => c.id === activeConvId) || conversations[0];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: "teacher",
      text: inputText.trim(),
      time: "Just now",
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConvId
          ? {
              ...c,
              lastMessage: newMsg.text,
              lastTime: "Just now",
              messages: [...c.messages, newMsg],
            }
          : c
      )
    );
    setInputText("");
  };

  const filteredConversations = conversations.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.course.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1E36] tracking-tight">
          Student Messages
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
          Direct communication with students enrolled in your courses
        </p>
      </div>

      <div className="w-full bg-white rounded-3xl border border-slate-200/80 shadow-2xs overflow-hidden flex flex-col md:flex-row min-h-[640px] max-h-[780px]">
        {/* Left Column: Inbox List */}
        <div className="w-full md:w-80 lg:w-96 border-r border-slate-100 flex flex-col shrink-0 bg-slate-50/40">
          <div className="p-4 border-b border-slate-100 bg-white">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search student or course..."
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
                      {c.course}
                    </span>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {c.lastMessage}
                    </p>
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
              <p className="p-6 text-center text-xs text-slate-400">
                No conversations match your search.
              </p>
            )}
          </div>
        </div>

        {/* Right Column: Active Conversation Thread */}
        <div className="flex-1 flex flex-col bg-white">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-white z-10">
            <div className="flex items-center gap-3">
              <div className="relative">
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
                  <strong className="text-[#C69234] font-medium">
                    {activeConv.course}
                  </strong>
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
                Today, October 08, 2026
              </span>
            </div>

            {activeConv.messages.map((m) => {
              const isTeacher = m.sender === "teacher";
              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${
                    isTeacher ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-md p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      isTeacher
                        ? "bg-[#0B1E36] text-white rounded-br-xs shadow-2xs"
                        : "bg-white text-slate-800 border border-slate-200/80 rounded-bl-xs shadow-2xs"
                    }`}
                  >
                    {m.text}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400 mt-1 px-1">
                    <span>{m.time}</span>
                    {isTeacher && (
                      <CheckCheck className="w-3 h-3 text-blue-500" />
                    )}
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
              className="p-2.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer shrink-0"
              title="Attach File"
              aria-label="Attach File"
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
