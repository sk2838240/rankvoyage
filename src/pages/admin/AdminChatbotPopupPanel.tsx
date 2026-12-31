import React from 'react';
import { MessageSquare, Plus, Trash2, Bot, Send, Eye, EyeOff } from 'lucide-react';
import { useCMS } from '../../context/cmsContextObject';
import { SortableList } from '../../components/ui/SortableList';
import { ChatbotQuestion, ChatbotQuestionType } from '../../types/cms';

const QUESTION_TYPES: { value: ChatbotQuestionType; label: string }[] = [
  { value: 'text', label: 'Text' },
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' },
  { value: 'choice', label: 'Choice' },
];

/**
 * Chatbot & Popup panel (online admin design): popup trigger settings,
 * assistant identity, and the configurable question flow with field names
 * used in the lead email.
 */
export const AdminChatbotPopupPanel: React.FC<{ onNotify: (msg: string) => void }> = ({
  onNotify,
}) => {
  const { cms, updateChatbot, updateNavFooter } = useCMS();
  const chatbot = cms.chatbot;
  const popup = cms.navFooter.popup;

  const setPopup = (patch: Partial<typeof popup>) => {
    updateNavFooter({ ...cms.navFooter, popup: { ...popup, ...patch } });
  };

  const setQuestion = (id: string, patch: Partial<ChatbotQuestion>) => {
    updateChatbot({
      ...chatbot,
      questions: chatbot.questions.map((q) => (q.id === id ? { ...q, ...patch } : q)),
    });
  };

  const addQuestion = () => {
    const q: ChatbotQuestion = {
      id: `q-${Date.now().toString(36)}`,
      question: 'New question?',
      fieldName: `field_${chatbot.questions.length + 1}`,
      type: 'text',
      choices: [],
      optional: true,
    };
    updateChatbot({ ...chatbot, questions: [...chatbot.questions, q] });
  };

  const removeQuestion = (id: string) => {
    updateChatbot({
      ...chatbot,
      questions: chatbot.questions.filter((q) => q.id !== id),
    });
    onNotify('Question removed.');
  };

  return (
    <div className="space-y-6">
      {/* Popup settings */}
      <div className="rv-admin-card p-6 sm:p-7 space-y-5">
        <h2 className="text-lg font-extrabold text-[#0B2240] inline-flex items-center gap-2">
          <Send className="w-5 h-5 text-[#1D63ED]" />
          Connect Popup
        </h2>

        <div className="flex items-center justify-between gap-3 rv-admin-inset p-4">
          <span className="text-sm font-bold text-[#0B2240]">Show popup to visitors</span>
          <button
            type="button"
            role="switch"
            aria-checked={popup.enabled}
            onClick={() => setPopup({ enabled: !popup.enabled })}
            className={`relative h-7 w-12 rounded-full transition cursor-pointer ${
              popup.enabled ? 'bg-[#1D63ED]' : 'bg-slate-300'
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                popup.enabled ? 'left-6' : 'left-1'
              }`}
            />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block text-xs font-bold text-[#0B2240]">
            Trigger delay (seconds)
            <input
              type="number"
              min={1}
              max={120}
              value={popup.delaySeconds}
              onChange={(e) => setPopup({ delaySeconds: Number(e.target.value) || 5 })}
              className="mt-1.5 w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
            />
          </label>
          <label className="block text-xs font-bold text-[#0B2240]">
            Trigger at scroll (%)
            <input
              type="number"
              min={5}
              max={95}
              value={popup.scrollPercent}
              onChange={(e) => setPopup({ scrollPercent: Number(e.target.value) || 50 })}
              className="mt-1.5 w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
            />
          </label>
        </div>

        <label className="block text-xs font-bold text-[#0B2240]">
          Popup heading
          <input
            value={popup.headline}
            onChange={(e) => setPopup({ headline: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
          />
        </label>
        <label className="block text-xs font-bold text-[#0B2240]">
          Popup text
          <textarea
            rows={2}
            value={popup.subtext}
            onChange={(e) => setPopup({ subtext: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
          />
        </label>
        <label className="block text-xs font-bold text-[#0B2240]">
          CTA button label
          <input
            value={popup.ctaLabel}
            onChange={(e) => setPopup({ ctaLabel: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
          />
        </label>
        <p className="text-[11px] text-slate-400">
          Visitors can suppress the popup for a session by adding <code className="font-mono">?no-popup=1</code> to any URL.
        </p>
      </div>

      {/* Chatbot identity */}
      <div className="rv-admin-card p-6 sm:p-7 space-y-5">
        <h2 className="text-lg font-extrabold text-[#0B2240] inline-flex items-center gap-2">
          <Bot className="w-5 h-5 text-[#1D63ED]" />
          Chatbot Assistant
        </h2>

        <label className="block text-xs font-bold text-[#0B2240]">
          Assistant name
          <input
            value={chatbot.assistantName}
            onChange={(e) => updateChatbot({ ...chatbot, assistantName: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
          />
        </label>
        <label className="block text-xs font-bold text-[#0B2240]">
          Greeting (first message)
          <textarea
            rows={2}
            value={chatbot.greeting}
            onChange={(e) => updateChatbot({ ...chatbot, greeting: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
          />
        </label>
        <label className="block text-xs font-bold text-[#0B2240]">
          Success message (after the last answer)
          <textarea
            rows={2}
            value={chatbot.successMessage}
            onChange={(e) => updateChatbot({ ...chatbot, successMessage: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
          />
        </label>
      </div>

      {/* Questions */}
      <div className="rv-admin-card p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-[#0B2240] inline-flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#1D63ED]" />
              Questions ({chatbot.questions.length})
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              The field name appears in the lead email sent via FormSubmit. Use{' '}
              <code className="font-mono">{'{name}'}</code> inside a question to greet the visitor
              by the answer to an earlier question.
            </p>
          </div>
          <button
            type="button"
            onClick={addQuestion}
            className="rv-pill-btn inline-flex items-center gap-1.5 bg-gradient-to-r from-[#1D63ED] to-[#0EA5E9] text-white px-4 py-2 text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add question</span>
          </button>
        </div>

        <SortableList
          items={chatbot.questions}
          onReorder={(questions) => updateChatbot({ ...chatbot, questions })}
          emptyMessage="No questions yet — add your first question."
          renderItem={(q) => (
            <div className="space-y-3">
              <div className="flex flex-wrap items-start gap-2.5">
                <input
                  value={q.question}
                  onChange={(e) => setQuestion(q.id, { question: e.target.value })}
                  placeholder="Question text"
                  aria-label="Question text"
                  className="flex-1 min-w-[200px] rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                />
                <button
                  type="button"
                  onClick={() => removeQuestion(q.id)}
                  aria-label="Remove question"
                  className="rounded-full bg-rose-50 text-rose-600 p-2 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                  Field name
                  <input
                    value={q.fieldName}
                    onChange={(e) => setQuestion(q.id, { fieldName: e.target.value })}
                    className="rounded-lg border border-blue-200 bg-white px-2.5 py-1.5 text-xs font-mono font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                  />
                </label>
                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                  Answer type
                  <select
                    value={q.type}
                    onChange={(e) => setQuestion(q.id, { type: e.target.value as ChatbotQuestionType })}
                    className="rounded-lg border border-blue-200 bg-white px-2.5 py-1.5 text-xs font-normal focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                  >
                    {QUESTION_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={q.optional}
                    onChange={(e) => setQuestion(q.id, { optional: e.target.checked })}
                    className="rounded border-blue-300 text-[#1D63ED] focus:ring-[#1D63ED]/30"
                  />
                  Optional
                  {q.optional ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                </label>
              </div>

              {q.type === 'choice' && (
                <input
                  value={q.choices.join(', ')}
                  onChange={(e) =>
                    setQuestion(q.id, {
                      choices: e.target.value.split(',').map((c) => c.trim()).filter(Boolean),
                    })
                  }
                  placeholder="Choices, comma-separated"
                  aria-label="Choice options"
                  className="w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D63ED]/30"
                />
              )}
            </div>
          )}
        />
      </div>
    </div>
  );
};