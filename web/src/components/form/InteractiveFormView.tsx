import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Mic,
  RotateCcw,
} from 'lucide-react';
import type { PendingReadBack, ProcedureTemplate, UxMode } from '../../types/domain';

interface InteractiveFormViewProps {
  uxMode: UxMode;
  procedure: ProcedureTemplate;
  values: Record<string, string>;
  onFieldChange: (fieldId: string, value: string) => void;
  ekycFilledFields: string[];
  flaggedFieldIds: string[];
  focusedFieldId: string | null;
  onFocusField: (fieldId: string) => void;
  onOpenEkyc: () => void;
  onVoiceInput: (fieldId: string) => void;
  isRecording: boolean;
  recordingFieldId: string | null;
  pendingReadBack: PendingReadBack | null;
  onConfirmReadBack: () => void;
  onRetryReadBack: () => void;
  onNextExport: () => void;
}

export function InteractiveFormView({
  uxMode,
  procedure,
  values,
  onFieldChange,
  ekycFilledFields,
  flaggedFieldIds,
  focusedFieldId,
  onFocusField,
  onOpenEkyc,
  onVoiceInput,
  isRecording,
  recordingFieldId,
  pendingReadBack,
  onConfirmReadBack,
  onRetryReadBack,
  onNextExport,
}: InteractiveFormViewProps) {
  const sections = Array.from(new Set(procedure.fields.map((field) => field.section)));
  const filledCount = procedure.fields.filter((field) => Boolean(values[field.id]?.trim())).length;

  return (
    <div className="mx-auto max-w-[740px] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[1.35em] font-bold text-[var(--ink-primary)]">
            {procedure.title}
          </h1>
          <p className="text-[0.88em] text-[var(--ink-secondary)]">
            Đã điền <strong>{filledCount}/{procedure.fields.length}</strong> ô
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenEkyc}
          className="ux-control inline-flex items-center gap-2 border border-[var(--status-success)] bg-[var(--status-success-soft)] px-4 text-[0.88em] font-semibold text-[var(--status-success)] hover:opacity-90"
        >
          <CreditCard className="h-4 w-4" aria-hidden="true" />
          Quét CCCD (eKYC)
        </button>
      </div>

      {flaggedFieldIds.length > 0 && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-[var(--accent-danger)] bg-[var(--accent-danger-soft)] px-4 py-2.5 text-[0.9em] font-semibold text-[var(--accent-danger)]"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          Còn {flaggedFieldIds.length} ô được tô đỏ cần bổ sung hoặc sửa lại.
        </div>
      )}

      <div className="ux-card space-y-7">
        {sections.map((sectionName) => (
          <fieldset key={sectionName} className="space-y-4 border-0 p-0">
            <legend className="mb-2 w-full border-b border-[var(--border)] pb-1.5 text-[1.05em] font-bold text-[var(--ink-primary)]">
              {sectionName}
            </legend>

            {procedure.fields
              .filter((field) => field.section === sectionName)
              .map((field) => {
                const isFlagged = flaggedFieldIds.includes(field.id);
                const isEkycFilled = ekycFilledFields.includes(field.id);
                const isFocused = focusedFieldId === field.id;
                const isThisRecording = isRecording && recordingFieldId === field.id;
                const showReadBack = pendingReadBack?.fieldId === field.id;

                return (
                  <div
                    key={field.id}
                    className={`rounded-xl p-1 transition ${
                      isFlagged ? 'border-2 border-[var(--accent-danger)] bg-[var(--accent-danger-soft)]/40 p-3' : ''
                    }`}
                  >
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor={`field-${field.id}`}
                        className="font-semibold text-[var(--ink-primary)]"
                      >
                        {field.label}
                        {field.required && (
                          <span className="ml-1 text-[var(--accent-danger)]">*</span>
                        )}
                      </label>

                      <div className="flex flex-wrap gap-1.5">
                        {isFlagged && (
                          <span className="rounded-full bg-[var(--accent-danger)] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            Cần sửa
                          </span>
                        )}
                        {isEkycFilled && (
                          <span className="rounded-full bg-[var(--status-success-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--status-success)]">
                            eKYC
                          </span>
                        )}
                      </div>
                    </div>

                    {field.type === 'textarea' ? (
                      <textarea
                        id={`field-${field.id}`}
                        rows={3}
                        value={values[field.id] ?? ''}
                        onFocus={() => onFocusField(field.id)}
                        onChange={(event) => onFieldChange(field.id, event.target.value)}
                        placeholder={field.placeholder}
                        className="ux-input resize-y"
                      />
                    ) : (
                      <input
                        id={`field-${field.id}`}
                        type="text"
                        value={values[field.id] ?? ''}
                        onFocus={() => onFocusField(field.id)}
                        onChange={(event) => onFieldChange(field.id, event.target.value)}
                        placeholder={field.placeholder}
                        className="ux-input"
                      />
                    )}

                    {uxMode === 'voice-first' && isFocused && !showReadBack && (
                      <button
                        type="button"
                        onClick={() => onVoiceInput(field.id)}
                        disabled={isRecording}
                        className={`ux-control mt-2 inline-flex items-center gap-2 border px-4 text-[0.88em] font-semibold ${
                          isThisRecording
                            ? 'voice-pulse border-[var(--voice-active)] bg-[var(--voice-active)] text-white'
                            : 'border-[var(--voice-active)] bg-[var(--voice-active-soft)] text-[var(--voice-active)]'
                        }`}
                      >
                        <Mic className="h-4 w-4" aria-hidden="true" />
                        {isThisRecording ? 'Đang nghe...' : 'Nói để điền ô này'}
                      </button>
                    )}

                    {showReadBack && pendingReadBack && (
                      <div className="mt-2.5 rounded-xl border-2 border-[var(--voice-active)] bg-[var(--voice-active-soft)] p-3.5">
                        <p className="text-[0.86em] font-semibold text-[var(--voice-active)]">
                          Tôi nghe được:
                        </p>
                        <p className="mt-0.5 font-bold text-[var(--ink-primary)]">
                          “{pendingReadBack.transcript}”
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={onConfirmReadBack}
                            className="ux-control inline-flex items-center gap-1.5 bg-[var(--status-success)] px-4 font-semibold text-white"
                          >
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            Đúng rồi
                          </button>
                          <button
                            type="button"
                            onClick={onRetryReadBack}
                            className="ux-control inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-white px-4 font-semibold text-[var(--ink-primary)]"
                          >
                            <RotateCcw className="h-4 w-4" aria-hidden="true" />
                            Nói lại
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
          </fieldset>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="text-[0.86em] text-[var(--ink-secondary)]">
          Chưa rõ cách điền ô nào? Bấm nút <strong className="text-[var(--primary)]">Hỏi trợ lý</strong> ở góc dưới phải (không gửi thông tin cá nhân).
        </p>

        <button
          type="button"
          onClick={onNextExport}
          className="ux-control inline-flex items-center gap-2 bg-[var(--primary)] px-6 font-semibold text-white hover:bg-[var(--primary-hover)]"
        >
          Tiếp tục: Xuất hồ sơ
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
