import { useState, useRef, useEffect } from 'react';
import { Send, RotateCcw, Sparkles, User, HelpCircle } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

/**
 * Local, offline knowledge base modeled on Lee Labrada's Lean Body training
 * principles. Each entry is matched by keyword so the virtual coach can answer
 * common training, form, and nutrition questions without any backend.
 */
const KNOWLEDGE_BASE: { keywords: string[]; answer: string }[] = [
  {
    keywords: ['positive failure', 'failure', 'to failure', 'muscle failure'],
    answer:
      "Positive failure is the heart of this program, partner. Take your WORKING sets to the point where you cannot complete another rep with good form — usually in the 8-12 rep range. Squeeze hard at the peak contraction, then lower the weight under strong control through the negative phase. That last challenging rep is where the growth signal happens. Never grind warm-up sets to failure though!",
  },
  {
    keywords: ['warm up', 'warm-up', 'warmup', 'warming up', 'stretch'],
    answer:
      "Always warm up properly before you go heavy! Perform 1-2 progressively heavier warm-up sets of 10-12 reps for each exercise. The goal is to lubricate the joints and prime the muscle — NOT to fatigue yourself. Keep warm-up sets well shy of failure so you have full energy for your working sets.",
  },
  {
    keywords: ['cardio', 'aerobic', 'muscle loss', 'lose muscle', 'fat loss', 'fat-loss', 'burn fat'],
    answer:
      "Great question. Cardio runs on every third day in this plan — it accelerates fat loss, speeds recovery, and strengthens your heart WITHOUT sacrificing hard-earned muscle. To protect your muscle: keep cardio sessions moderate (steady-state or brisk), stay properly fueled with protein, and don't overdo the duration. Intensity in the weight room builds muscle; smart cardio reveals it.",
  },
  {
    keywords: ['meal', 'meals', 'eat', 'nutrition', 'diet', 'how often', 'frequency', 'protein'],
    answer:
      "Nutrition is 80% of the battle, champion. Eat 5-6 small, balanced meals spread evenly through the day to keep your metabolism humming and feed your muscles a steady supply of amino acids. Each meal should pair a lean protein (chicken, fish, egg whites, lean beef) with a complex carb and some veggies. Consistency beats perfection — fuel the work.",
  },
  {
    keywords: ['intensity', 'duration', 'how long', 'workout length', 'junk volume', 'volume'],
    answer:
      "Intensity over duration — that's the rule. Keep workouts brief but laser-focused. Go heavy enough that hitting 12 reps is extremely challenging. Don't waste energy on 'junk' volume or endless sets. A short, brutally focused session beats an hour of going through the motions every single time.",
  },
  {
    keywords: ['push', 'pull', 'legs', 'split', 'schedule', 'routine', 'plan'],
    answer:
      "The program runs a Push / Pull / Legs split with cardio every third day. Push = chest, shoulders, triceps. Pull = back and biceps. Legs = quads, hamstrings, glutes, calves. Rotating this way lets each muscle group recover fully while you keep training hard. Stick to the schedule and trust the process over the full 90 days.",
  },
  {
    keywords: ['rest', 'recovery', 'sore', 'overtrain', 'sleep'],
    answer:
      "Recovery is where muscle is actually built, partner. Rest 60-90 seconds between working sets, get 7-9 hours of sleep, and respect your rest days. A little soreness is normal, but sharp pain or constant fatigue means you need more recovery. Train hard, then recover hard.",
  },
  {
    keywords: ['weight', 'how much', 'heavy', 'progress', 'progressive overload', 'increase'],
    answer:
      "Choose a weight that brings you to positive failure right around 8-12 reps. If you blow past 12 reps with ease, it's time to add weight next session. That gradual progressive overload — adding a little weight or a rep over time — is exactly what forces your body to keep adapting and growing.",
  },
  {
    keywords: ['form', 'technique', 'control', 'tempo'],
    answer:
      "Form is everything. Lift the weight with control, squeeze the target muscle at the top, and lower it slowly on the negative — never let momentum or gravity do the work. Quality reps with strict technique build more muscle and keep you injury-free far better than sloppy heavy ones.",
  },
];

const FALLBACK_ANSWER =
  "Keep hammering, champion! Here's the core of the Lean Body method: warm up properly, take your working sets to positive failure in the 8-12 rep range, train with intensity over duration, eat 5-6 clean meals a day, and run cardio every third day to stay lean. Ask me about failure sets, warm-ups, nutrition, the split, or recovery and I'll go deeper!";

function getCoachResponse(message: string): string {
  const lower = message.toLowerCase();
  let best: { score: number; answer: string } | null = null;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (lower.includes(kw)) score += kw.split(' ').length;
    }
    if (score > 0 && (!best || score > best.score)) {
      best = { score, answer: entry.answer };
    }
  }

  return best ? best.answer : FALLBACK_ANSWER;
}

const GREETING =
  "Hello partner! I am Lee Labrada, your virtual coach on this 90-Day Lean Body quest. Ready to pack on solid muscle and incinerate fat with elite shape? Ask me any training, form, or nutrition advice!";

export default function CoachAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'assistant', content: GREETING },
  ]);
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggested quick prompts
  const suggestedPrompts = [
    "What is 'positive failure' training?",
    'How do I prevent muscle loss during cardio?',
    'What is the ideal meal frequency in your plan?',
    'How do I warm up properly?',
  ];

  // Auto-scroll chat to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: String(Date.now()),
      role: 'user',
      content: textToSend,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate the coach "thinking" for a natural feel, then answer locally.
    const reply = getCoachResponse(textToSend);
    window.setTimeout(
      () => {
        setMessages((prev) => [
          ...prev,
          { id: String(Date.now() + 1), role: 'assistant', content: reply },
        ]);
        setIsLoading(false);
      },
      550 + Math.random() * 500,
    );
  };

  const clearChat = () => {
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content:
          "Reset complete, partner! Let's get right back to the weights. What training questions do you have?",
      },
    ]);
  };

  return (
    <div
      className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 flex flex-col h-[520px] shadow-xl text-white"
      id="coach-assistant"
    >
      {/* Bot Chat Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3.5 mb-4">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-sm relative">
            LL
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-zinc-900 rounded-full"></span>
          </div>
          <div>
            <h3 className="font-extrabold text-sm flex items-center gap-1">
              <span>Lee Labrada</span>
              <Sparkles className="w-3.5 h-3.5 text-blue-400 fill-blue-400" />
            </h3>
            <p className="text-[10px] text-blue-400 font-mono uppercase font-bold tracking-widest">
              Lean Body Virtual Advisor
            </p>
          </div>
        </div>

        <button
          onClick={clearChat}
          title="Reset chat"
          className="text-zinc-400 hover:text-white p-1.5 rounded-xl hover:bg-zinc-800/80 transition cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Scrolling Container */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4 custom-scrollbar">
        {messages.map((msg) => {
          const isMe = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2 max-w-[85%] ${
                isMe ? 'ml-auto flex-row-reverse' : 'mr-auto'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs shrink-0 font-bold ${
                  isMe
                    ? 'bg-blue-600 text-white'
                    : 'bg-zinc-800/80 text-blue-400 border border-zinc-700/50'
                }`}
              >
                {isMe ? <User className="w-4 h-4" /> : 'LL'}
              </div>

              <div
                className={`p-3 rounded-2xl text-xs leading-relaxed ${
                  isMe
                    ? 'bg-blue-600 text-white rounded-tr-none font-bold'
                    : 'bg-zinc-950 text-zinc-200 border border-zinc-800 rounded-tl-none font-medium'
                }`}
              >
                {msg.content}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-start gap-2 mr-auto max-w-[85%]">
            <div className="w-7 h-7 rounded-xl bg-blue-600 text-white flex items-center justify-center text-xs font-bold animate-pulse">
              LL
            </div>
            <div className="bg-zinc-950 border border-zinc-800 p-3 rounded-2xl rounded-tl-none flex items-center space-x-1.5 py-4">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce delay-150"></span>
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce delay-300"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested chips if only greeting is present */}
      {messages.length === 1 && (
        <div className="mb-3">
          <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1.5 flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Suggested Coaching Questions:</span>
          </p>
          <div className="flex flex-wrap gap-1.5">
            {suggestedPrompts.map((p) => (
              <button
                key={p}
                onClick={() => handleSend(p)}
                className="text-[11px] bg-zinc-950/80 hover:bg-zinc-800/60 text-zinc-300 hover:text-white px-3 py-2 rounded-2xl border border-zinc-800 text-left transition cursor-pointer font-medium font-mono"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input controls form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask coach Lee about failure sets or nutrition..."
          className="flex-1 bg-zinc-950 border border-zinc-800 text-white rounded-xl py-2.5 px-3.5 text-xs focus:outline-none focus:border-blue-500 placeholder-zinc-700 font-bold"
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-950 text-white disabled:text-zinc-600 p-2.5 rounded-xl transition cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4 text-white font-bold" />
        </button>
      </form>
    </div>
  );
}
