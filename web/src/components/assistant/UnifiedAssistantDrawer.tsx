import { useEffect, useState } from 'react';
import {
  Check,
  MessageCircleQuestion,
  Mic,
  RotateCcw,
  Send,
  ShieldCheck,
  Volume2,
  X,
} from 'lucide-react';
import { getAssistantQuickPrompts } from '../../services/mockVnptAi.service';
import type {
  AppView,
  ChatMessage,
  ProcedureTemplate,
  VoiceRegion,
} from '../../types/domain';

interface UnifiedAssistantDrawerProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  procedure: ProcedureTemplate;
  activeView: AppView;
  focusedFieldId: string | null;
  flaggedFieldIds: string[];
  messages: ChatMessage[];
  onSend: (question: string) => void;
  onClear: () => void;
  onApplySuggestedValue: (fieldId: string, value: string) => void;
  voiceRegion: VoiceRegion;
  onRegionChange: (region: VoiceRegion) => void;
  onSpeak: (text: string) => void;
  isRecording: boolean;
  onVoiceQuestion: () => void;
}

export function UnifiedAssistantDrawer({
  isOpen,
  onOpen,
  onClose,
  procedure,
  activeView,
  focusedFieldId,
  flaggedFieldIds,
  messages,
  onSend,
  onClear,
  onApplySuggestedValue,
  voiceRegion,
  onRegionChange,
  onSpeak,
  isRecording,
  onVoiceQuestion,
}: UnifiedAssistantDrawerProps) {
  const [draft, setDraft] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const focusedField = procedure.fields.find((field) => field.id === focusedFieldId);
  const quickPrompts = getAssistantQuickPrompts(
    procedure,
    activeView,
    focusedFieldId,
    flaggedFieldIds,
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.trim()) return;
    onSend(draft);
    setDraft('');
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={onOpen}
          className="no-print shadow-overlay fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3.5 text-[0.95em] font-bold text-white transition hover:bg-[var(--primary-hover)]"
        >
          <MessageCircleQuestion className="h-5 w-5" aria-hidden="true" />
          Hỏi trợ lý
        </button>
      )}

      {isOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex justify-end bg-black/30"
          role="dialog"
          aria-modal="true"
          aria-labelledby="assistant-title"
          onClick={onClose}
        >
          <aside
            className="shadow-overlay flex h-full w-full max-w-[440px] flex-col border-l border-[var(--border-strong)] bg-[var(--surface-card)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="border-b border-[var(--border)] bg-[var(--primary-soft)] px-4 py-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2
                    id="assistant-title"
                    className="text-[1.08em] font-bold text-[var(--ink-primary)]"
                  >
                    Trợ lý BìnhDân-Gov
                  </h2>
                  <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-[var(--status-success-soft)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--status-success)]">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Không gửi PII · Tự nạp ngữ cảnh mẫu
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={onClear}
                    title="Làm mới đoạn chat"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-white text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                    aria-label="Làm mới đoạn chat"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-white text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
                    aria-label="Đóng trợ lý"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[var(--ink-secondary)]">
                <span>
                  Mẫu: <strong className="text-[var(--ink-primary)]">{procedure.shortName}</strong>
                  {activeView === 'form' && focusedField && (
                    <>
                      {' '}
                      · Ô: <strong className="text-[var(--primary)]">{focusedField.label}</strong>
                    </>
                  )}
                </span>
                <label className="sr-only" htmlFor="assistant-region-select">
                  Giọng đọc vùng miền
                </label>
                <select
                  id="assistant-region-select"
                  value={voiceRegion}
                  onChange={(event) => onRegionChange(event.target.value as VoiceRegion)}
                  className="rounded-md border border-[var(--border-strong)] bg-white px-2 py-0.5 text-[12px] font-medium text-[var(--ink-primary)]"
                >
                  <option value="north">Giọng Bắc</option>
                  <option value="central">Giọng Trung</option>
                  <option value="south">Giọng Nam</option>
                </select>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`rounded-xl p-3.5 text-[0.9em] ${
                    msg.sender === 'user'
                      ? 'ml-8 bg-[var(--primary)] text-white'
                      : 'mr-2 border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-primary)]'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {msg.sender === 'assistant' && (
                    <div className="mt-2.5 space-y-2">
                      {msg.citationTitle && msg.citationQuote && (
                        <details className="rounded-lg border border-[var(--border)] bg-white p-2.5 text-[0.84em]">
                          <summary className="cursor-pointer font-semibold text-[var(--primary)]">
                            Xem căn cứ: {msg.citationTitle}
                          </summary>
                          <p className="mt-1 italic text-[var(--ink-secondary)]">
                            “{msg.citationQuote}”
                          </p>
                        </details>
                      )}

                      <div className="flex flex-wrap gap-2">
                        {msg.matchedFieldId && msg.suggestedValue && (
                          <button
                            type="button"
                            onClick={() => {
                              onApplySuggestedValue(msg.matchedFieldId!, msg.suggestedValue!);
                              onClose();
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-[var(--status-success)] px-3 py-1.5 text-[0.82em] font-semibold text-white hover:opacity-90"
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            Điền gợi ý vào “{msg.matchedFieldLabel}”
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onSpeak(msg.text)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--voice-active)] bg-[var(--voice-active-soft)] px-2.5 py-1 text-[0.8em] font-semibold text-[var(--voice-active)]"
                        >
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Nghe đọc
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="border-t border-[var(--border)] p-3">
              <div className="mb-2 flex flex-wrap gap-1.5">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => onSend(prompt)}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 text-left text-[0.78em] font-medium text-[var(--ink-primary)] hover:border-[var(--primary)] hover:bg-[var(--primary-soft)]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onVoiceQuestion}
                  disabled={isRecording}
                  title="Nói câu hỏi"
                  aria-label="Nói câu hỏi bằng mic"
                  className={`ux-control inline-flex shrink-0 items-center justify-center border px-3 ${
                    isRecording
                      ? 'voice-pulse border-[var(--voice-active)] bg-[var(--voice-active)] text-white'
                      : 'border-[var(--voice-active)] bg-[var(--voice-active-soft)] text-[var(--voice-active)]'
                  }`}
                >
                  <Mic className="h-4 w-4" aria-hidden="true" />
                </button>
                <label htmlFor="unified-assistant-input" className="sr-only">
                  Nhập câu hỏi cho trợ lý
                </label>
                <input
                  id="unified-assistant-input"
                  type="text"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Hỏi bất kỳ điều gì về mẫu này..."
                  className="ux-input flex-1"
                />
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  className="ux-control inline-flex shrink-0 items-center justify-center bg-[var(--primary)] px-3.5 text-white disabled:opacity-50"
                  aria-label="Gửi câu hỏi"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
