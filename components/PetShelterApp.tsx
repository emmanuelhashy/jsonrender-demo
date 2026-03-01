"use client";

import React, { useState } from "react";
import { SpecRenderer, SpecType } from "@/lib/renderer";
import { useUIStream } from "@json-render/react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export default function PetShelterApp() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const lastPromptRef = React.useRef("");

  const { spec: streamedSpec, isStreaming, send } = useUIStream({
    api: "/api/generate",
    onComplete: (spec) => {
      const message =
        spec && spec.root
          ? `Generated UI for: ${lastPromptRef.current}`
          : `Sorry, I couldn't generate a UI for that request.`;

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          content: message,
        },
      ]);
    },
  });

  const handleSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isStreaming) return;

    setMessages((prev) => [...prev, { id: Date.now().toString(), role: "user", content: inputValue }]);

    lastPromptRef.current = inputValue;
    send(inputValue, { previousSpec: streamedSpec as SpecType });
    setInputValue("");
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-slate-50 font-sans text-slate-900">
      
      <div className="w-full lg:w-96 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-200 bg-white shadow-xl h-[40vh] lg:h-full">
        <div className="p-4 border-b bg-amber-600 text-white font-bold">
          Pet Adoption AI
        </div>

        <div className="flex-1 overflow-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${msg.role === "user" ? "bg-amber-600 text-white" : "bg-slate-100"}`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isStreaming && <div className="text-xs text-slate-400">Generating UI...</div>}
        </div>

        <form onSubmit={handleSubmit} className="p-4 border-t bg-slate-50">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full p-3 border rounded-xl h-24 resize-none focus:ring-2 focus:ring-amber-500 outline-none"
            placeholder="Search for a pet..."
          />
          <button className="w-full mt-2 bg-amber-600 text-white py-2 rounded-xl font-bold hover:bg-amber-700 transition-colors">
            Get Pets
          </button>
        </form>
      </div>

      
      <div className="flex-1 overflow-auto bg-slate-50">
        {streamedSpec ? (
          <div className="max-w-5xl mx-auto p-8">
            <SpecRenderer spec={streamedSpec as SpecType} loading={isStreaming} />
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-400">
            Describe the kind of pet you are looking for to get started.
          </div>
        )}
      </div>
    </div>
  );
}