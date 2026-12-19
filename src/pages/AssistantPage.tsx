import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, Send, Sparkles, Compass, Loader2, Info } from 'lucide-react';
import { askEqualPathAI } from '../services/dataService';
import { AIChatMessage } from '../types';

const STARTER_PROMPTS = [
  'How do gender stereotypes affect career choices?',
  'I enjoy problem-solving and math — how can I start in Engineering?',
  'Can I pursue nursing or teaching even if people stereotype it?',
  'What skills should I build for UX Design or Product Management?',
];

export function AssistantPage() {
  const [messages, setMessages] = useState<AIChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'assistant',
      mode: 'simulation',
      timestamp: new Date().toISOString(),
      content:
        'Hello! I am the EqualPath AI Assistant. Ask me anything about breaking gender stereotypes, choosing careers based on your abilities, skill roadmaps, or educational pathways.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: AIChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const { reply, mode } = await askEqualPathAI(trimmed);
      const botMsg: AIChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        content: reply,
        mode,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setLoading(false);
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 60);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-purple-100 bg-white shadow-soft overflow-hidden">
        {/* Header */}
        <div className="bg-equalpath-gradient p-6 text-white sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                <Bot className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-extrabold">EqualPath AI Assistant</h1>
                <p className="text-xs text-purple-100 sm:text-sm">
                  Unbiased career guidance, stereotype awareness & skill-building mentor
                </p>
              </div>
            </div>

            <Link
              to="/careers"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/25"
            >
              <Compass className="h-4 w-4" />
              Open Career Explorer
            </Link>
          </div>
        </div>

        {/* Simulation Mode Disclosure */}
        <div className="flex items-start gap-2.5 border-b border-purple-100 bg-purple-50/70 px-6 py-3 text-xs text-purple-900">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-purple-700" />
          <p>
            <strong>Assistant Mode:</strong> Uses secure server-side AI via Supabase Edge Function
            when configured, and automatically operates in{' '}
            <strong>EqualPath Local Simulation Mode</strong> when no external AI key is attached.
            Zero API keys are ever stored in frontend code.
          </p>
        </div>

        {/* Starter Prompts */}
        <div className="border-b border-slate-100 bg-slate-50/70 px-6 py-4">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Suggested Questions
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="rounded-xl border border-purple-200 bg-white px-3 py-1.5 text-xs font-medium text-purple-900 transition hover:bg-purple-50"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="h-[420px] space-y-4 overflow-y-auto p-6">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-purple-700 text-white'
                    : 'border border-purple-100 bg-purple-50/60 text-slate-800'
                }`}
              >
                {msg.sender === 'assistant' && (
                  <div className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-purple-700">
                    <Sparkles className="h-3 w-3" />
                    {msg.mode === 'live' ? 'EqualPath AI (Live)' : 'EqualPath AI (Simulation Mode)'}
                  </div>
                )}
                <p>{msg.content}</p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-purple-100 bg-purple-50 px-4 py-3 text-xs font-medium text-purple-800">
                <Loader2 className="h-4 w-4 animate-spin" />
                Thinking thoughtfully...
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 border-t border-purple-100 bg-white p-4 sm:px-6"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about careers, skills, educational pathways, or gender equality..."
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-purple-500 focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-2 rounded-xl bg-equalpath-gradient px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
