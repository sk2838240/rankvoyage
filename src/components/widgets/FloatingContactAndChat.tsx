import React, { useState, useRef, useEffect } from 'react';
import { Phone, Mail, Bot, X, Send, Sparkles, CheckCircle2, RotateCcw, SkipForward } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCMS } from '../../context/cmsContextObject';
import { submitViaFormSubmit } from '../../lib/formSubmit';
import { HoneypotField } from './HoneypotField';
import { ChatbotQuestion } from '../../types/cms';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;

function interpolate(template: string, answers: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => answers[key] || `{${key}}`);
}

/**
 * Floating contact stack + configurable discovery chatbot. Questions, the
 * assistant name, greeting, and success message are all edited in
 * Admin → Chatbot & Popup. Answers map onto the lead email by field name.
 */
export const FloatingContactAndChat: React.FC = () => {
  const { cms, addLead } = useCMS();
  const { contact } = cms.navFooter;
  const chatbot = cms.chatbot;
  const questions = chatbot.questions;

  const [chatOpen, setChatOpen] = useState(false);
  const [step, setStep] = useState(0); // index into questions; questions.length = done
  const [inputVal, setInputVal] = useState('');
  const [sending, setSending] = useState(false);
  const [deliveryInfo, setDeliveryInfo] = useState<string | null>(null);
  const [honey, setHoney] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'm-welcome', sender: 'bot', text: chatbot.greeting },
  ]);

  const chatScrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, chatOpen, step]);

  useEffect(() => {
    if (chatOpen && step < questions.length) {
      inputRef.current?.focus();
    }
  }, [chatOpen, step, questions.length]);

  const currentQuestion: ChatbotQuestion | undefined = questions[step];

  const pushBot = (text: string) => {
    setMessages((prev) => [...prev, { id: `b-${Date.now()}-${prev.length}`, sender: 'bot', text }]);
  };

  const askNext = (nextStep: number, updatedAnswers: Record<string, string>) => {
    setTimeout(() => {
      const q = questions[nextStep];
      if (q) {
        pushBot(interpolate(q.question, updatedAnswers));
      }
    }, 260);
  };

  const resetChat = () => {
    setStep(0);
    setInputVal('');
    setDeliveryInfo(null);
    setAnswers({});
    setMessages([{ id: `m-${Date.now()}`, sender: 'bot', text: chatbot.greeting }]);
  };

  const recordAnswer = (question: ChatbotQuestion, value: string) => {
    const updated = { ...answers, [question.fieldName]: value };
    setAnswers(updated);
    return updated;
  };

  const submitLead = async (finalAnswers: Record<string, string>) => {
    setSending(true);
    const name = finalAnswers.name || 'Website visitor';
    const emailAnswer = finalAnswers.email || '';
    const emailMatch = emailAnswer.match(EMAIL_RE);
    const email = emailMatch ? emailMatch[0] : emailAnswer.trim();
    const message = finalAnswers.message || 'Collected conversationally via the Rank Voyage chatbot.';

    const customAnswers = questions
      .filter((q) => !['name', 'business', 'email', 'phone', 'website', 'goal', 'type', 'budget', 'message'].includes(q.fieldName))
      .map((q) => ({ label: q.question, value: finalAnswers[q.fieldName] || '' }))
      .filter((a) => a.value);

    const res = await submitViaFormSubmit(contact.formSubmitEmail, {
      source: 'Concierge Chatbot',
      honeypot: honey,
      visitorName: name,
      businessName: finalAnswers.business || '',
      email,
      phone: finalAnswers.phone || '',
      websiteUrl: finalAnswers.website || '',
      serviceInterest: finalAnswers.goal || finalAnswers.type || 'General Digital Marketing',
      budgetRange: finalAnswers.budget || '',
      message,
      customAnswers,
    });

    addLead({
      source: 'Chatbot',
      visitorName: name,
      businessName: finalAnswers.business || '',
      email,
      phoneOrWhatsapp: finalAnswers.phone || '',
      websiteUrl: finalAnswers.website || '',
      serviceInterest: finalAnswers.goal || finalAnswers.type || '',
      budgetRange: finalAnswers.budget || '',
      message,
      customAnswers,
      deliveryMode: res.isPlaceholderRecipient
        ? 'placeholder-preview'
        : res.endpointUsed === 'honeypot'
          ? 'honeypot'
          : 'formsubmit-live',
    });

    setSending(false);
    setStep(questions.length);
    setDeliveryInfo(res.notice);
    pushBot(chatbot.successMessage.replace('{name}', name));
  };

  const advance = (rawAnswer: string) => {
    if (!currentQuestion || sending) return;
    const trimmed = rawAnswer.trim();

    if (!trimmed) {
      if (!currentQuestion.optional) return;
      // Skipped optional question: record empty and move on.
      const updated = recordAnswer(currentQuestion, '');
      setMessages((prev) => [...prev, { id: `u-${Date.now()}`, sender: 'user', text: '(skipped)' }]);
      setInputVal('');
      const next = step + 1;
      setStep(next);
      askNext(next, updated);
      return;
    }

    if (currentQuestion.type === 'email' && !EMAIL_RE.test(trimmed)) {
      pushBot('That doesn’t look like a valid email address — could you double-check it?');
      return;
    }

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, sender: 'user', text: trimmed }]);
    setInputVal('');
    const updated = recordAnswer(currentQuestion, trimmed);
    const next = step + 1;
    setStep(next);

    if (next >= questions.length) {
      void submitLead(updated);
    } else {
      askNext(next, updated);
    }
  };

  const whatsappUrl = `https://wa.me/${contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    contact.whatsappPrefill
  )}`;

  const inputPlaceholder = currentQuestion
    ? currentQuestion.type === 'email'
      ? 'you@company.com'
      : currentQuestion.type === 'phone'
        ? '+1 555 000 1234'
        : 'Type your answer…'
    : '';

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col items-end gap-3">
      {/* Conversational Chatbot Window */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mb-1 w-[calc(100vw-2rem)] sm:w-[375px] overflow-hidden rounded-[30px] bg-white border border-blue-100 shadow-[0_28px_70px_-12px_rgba(11,34,64,0.28)]"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#1D63ED] via-[#2276F7] to-[#0EA5E9] px-5 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold leading-tight">{chatbot.assistantName}</div>
                  <div className="flex items-center gap-1.5 text-[11px] text-sky-100">
                    <span className="h-2 w-2 rounded-full bg-emerald-300" />
                    <span>Replies in &lt;4 business hours</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetChat}
                  title="Restart conversation"
                  aria-label="Restart conversation"
                  className="rounded-full p-1.5 text-white/80 hover:text-white hover:bg-white/15 transition cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  aria-label="Close chatbot"
                  className="rounded-full p-1.5 text-white/80 hover:text-white hover:bg-white/15 transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={chatScrollRef}
              aria-live="polite"
              className="max-h-[320px] min-h-[240px] overflow-y-auto px-4 py-4 space-y-3 bg-gradient-to-b from-[#F5F9FF] to-white"
            >
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-[22px] px-4 py-2.5 text-[13.5px] leading-relaxed shadow-sm ${
                      m.sender === 'user'
                        ? 'bg-gradient-to-r from-[#1D63ED] to-[#2575FC] text-white rounded-br-md'
                        : 'bg-white text-[#0B2240] border border-blue-100 rounded-bl-md'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {/* Choice chips for the current question */}
              {currentQuestion?.type === 'choice' && currentQuestion.choices.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {currentQuestion.choices.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => advance(chip)}
                      className="rounded-full bg-blue-50 hover:bg-[#1D63ED] text-[#1D63ED] hover:text-white border border-blue-200 px-3 py-1.5 text-xs font-medium transition cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              )}

              {sending && (
                <div className="text-xs text-blue-600 font-medium pl-2 animate-pulse">
                  Sending your details to our team…
                </div>
              )}

              {step >= questions.length && deliveryInfo && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-800 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Inquiry Captured</span>
                  </div>
                  <p className="leading-relaxed">{deliveryInfo}</p>
                </div>
              )}
            </div>

            {/* Input */}
            {step < questions.length ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  advance(inputVal);
                }}
                className="relative border-t border-blue-100 bg-white p-3 flex items-center gap-2"
              >
                <HoneypotField value={honey} onChange={setHoney} />
                <input
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder={inputPlaceholder}
                  aria-label={currentQuestion?.question || 'Chatbot answer'}
                  className="flex-1 rounded-full bg-blue-50/60 border border-blue-100 px-4 py-2.5 text-sm text-[#0B2240] placeholder:text-slate-400 focus:outline-none focus:border-[#1D63ED] focus:bg-white transition"
                />
                {currentQuestion?.optional && (
                  <button
                    type="button"
                    onClick={() => advance('')}
                    title="Skip this question"
                    aria-label="Skip this question"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition cursor-pointer"
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="submit"
                  disabled={!inputVal.trim() || sending}
                  aria-label="Send message"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white shadow-md disabled:opacity-40 cursor-pointer hover:scale-105 transition"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="border-t border-blue-100 bg-white p-3 flex justify-between items-center">
                <span className="text-xs text-slate-500">Want to submit another note?</span>
                <button
                  type="button"
                  onClick={resetChat}
                  className="rounded-full bg-blue-50 hover:bg-blue-100 text-[#1D63ED] px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer"
                >
                  Start New Chat
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chatbot Trigger */}
      <button
        type="button"
        onClick={() => setChatOpen((v) => !v)}
        aria-label="Open Business Discovery Chatbot"
        className="group relative flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#1D63ED] via-[#2575FC] to-[#0EA5E9] pl-4 pr-5 py-3 text-white shadow-[0_14px_34px_-6px_rgba(29,99,237,0.55)] hover:shadow-[0_18px_40px_-6px_rgba(29,99,237,0.7)] hover:-translate-y-0.5 transition-all cursor-pointer"
      >
        <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
          <Bot className="w-4 h-4" />
          <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-300 ring-2 ring-[#1D63ED]" />
        </span>
        <span className="text-xs sm:text-sm font-bold tracking-tight">
          {chatOpen ? 'Close Chat' : 'Let’s Chat'}
        </span>
        <Sparkles className="w-3.5 h-3.5 text-sky-200 hidden sm:inline" />
      </button>

      {/* Call / WhatsApp / Email stack — fixed circles with perfectly centered
          icons; hover labels float outside so they never shift the icon. */}
      <div className="flex flex-col items-end gap-2.5">
        <a
          href={`tel:${contact.phoneHref}`}
          aria-label="Call Rank Voyage"
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-white/95 backdrop-blur-md border border-blue-100 text-[#1D63ED] shadow-[0_10px_28px_-6px_rgba(11,34,64,0.16)] hover:bg-[#1D63ED] hover:text-white hover:border-[#1D63ED] hover:-translate-y-0.5 transition-all"
        >
          <span className="pointer-events-none absolute right-full mr-2.5 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#0B2240] opacity-0 shadow-md border border-blue-100 group-hover:opacity-100 transition-opacity duration-300">
            Call {contact.phoneDisplay}
          </span>
          <Phone className="w-5 h-5" />
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-white/95 backdrop-blur-md border border-emerald-100 text-emerald-600 shadow-[0_10px_28px_-6px_rgba(11,34,64,0.16)] hover:bg-emerald-500 hover:text-white hover:border-emerald-500 hover:-translate-y-0.5 transition-all"
        >
          <span className="pointer-events-none absolute right-full mr-2.5 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#0B2240] opacity-0 shadow-md border border-emerald-100 group-hover:opacity-100 transition-opacity duration-300">
            WhatsApp Us
          </span>
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
            <path d="M12.031 2c-5.516 0-9.998 4.486-9.998 10.001 0 1.766.461 3.489 1.337 5.01L2 22l5.122-1.341a9.956 9.956 0 0 0 4.909 1.298h.004c5.515 0 9.997-4.486 9.997-10.001 0-2.672-1.04-5.184-2.928-7.073A9.936 9.936 0 0 0 12.031 2Zm5.822 14.129c-.246.693-1.432 1.326-1.988 1.411-.51.077-1.155.109-1.867-.117-.431-.137-.984-.32-1.693-.626-2.979-1.286-4.925-4.287-5.074-4.486-.148-.199-1.212-1.613-1.212-3.077 0-1.464.767-2.184 1.04-2.482.273-.298.595-.372.793-.372.198 0 .397.002.57.01.183.009.428-.07.67.511.248.596.843 2.06.917 2.209.075.149.124.323.025.521-.099.199-.149.323-.298.497-.148.174-.313.388-.446.521-.149.149-.304.31-.131.608.174.298.771 1.272 1.655 2.06 1.137 1.014 2.096 1.328 2.394 1.477.297.149.471.124.645-.074.173-.199.744-.869.942-1.167.198-.298.397-.248.669-.149.273.099 1.735.819 2.033.968.297.149.495.223.57.347.074.125.074.72-.171 1.412Z" />
          </svg>
        </a>

        <a
          href={`mailto:${contact.publicEmail}`}
          aria-label="Email Rank Voyage"
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-white/95 backdrop-blur-md border border-sky-100 text-sky-600 shadow-[0_10px_28px_-6px_rgba(11,34,64,0.16)] hover:bg-sky-500 hover:text-white hover:border-sky-500 hover:-translate-y-0.5 transition-all"
        >
          <span className="pointer-events-none absolute right-full mr-2.5 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#0B2240] opacity-0 shadow-md border border-sky-100 group-hover:opacity-100 transition-opacity duration-300">
            {contact.publicEmail}
          </span>
          <Mail className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
};