import { Link, useLocation } from 'react-router-dom';
import { Bot } from 'lucide-react';

export function FloatingAssistantButton() {
  const { pathname } = useLocation();
  if (pathname === '/assistant') return null;

  return (
    <Link
      to="/assistant"
      className="fixed bottom-5 left-5 z-30 inline-flex items-center gap-2 rounded-full bg-equalpath-gradient px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:scale-105"
      aria-label="Open EqualPath AI Assistant"
    >
      <Bot className="h-5 w-5" />
      <span className="hidden sm:inline">EqualPath AI</span>
    </Link>
  );
}
