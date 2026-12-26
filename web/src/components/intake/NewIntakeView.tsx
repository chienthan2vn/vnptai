import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Mic,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { ProcedureTemplate, TriageDocItem } from '../../types/domain';

interface NewIntakeViewProps {
  intentText: string;
  onIntentTextChange: (value: string) => void;
  onClassify: () => void;
  isProcessing: boolean;
  processingLabel: string;
  hasClassified: boolean;
  matchedProcedure: ProcedureTemplate;
  intentReason: string | null;
  onOpenForm: () => void;
  isRecording: boolean;
  onVoiceIntent: () => void;
}

const EXAMPLE_INTENTS = [
  'Mình muốn mở quán cà phê nhỏ ở nhà',
  'Sổ đỏ ghi tên xã cũ khác xã mới sau sáp nhập',
  'Bị đòi giấy xác nhận cư trú CT07 bản giấy',
];

function getTriageMeta(status: TriageDocItem['status']) {
  if (status === 'ready') {
    return {
      label: 'Đã có',
      color: 'text-[var(--status-success)]',
      icon: CheckCircle2,
    };
  }
  if (status === 'exempt') {
    return {
      label: 'Miễn (TT 60)',
      color: 'text-[var(--voice-active)]',
      icon: ShieldCheck,
    };
  }
  return {
    label: status === 'warning' ? 'Giải trình' : 'Cần chuẩn bị',
    color: 'text-[var(--status-warning)]',
    icon: AlertTriangle,
  };
}

export function NewIntakeView({
  intentText,
  onIntentTextChange,
  onClassify,
  isProcessing,
  processingLabel,
  hasClassified,
  matchedProcedure,
  intentReason,
  onOpenForm,
  isRecording,
  onVoiceIntent,
}: NewIntakeViewProps) {
  return (
    <div className="mx-auto max-w-[760px] space-y-5">
      <section className="ux-card space-y-4">
        <div>
          <h1 className="text-[1.4em] font-bold text-[var(--ink-primary)]">
            Bạn đang muốn làm việc gì?
          </h1>
          <p className="mt-1 text-[var(--ink-secondary)]">
            Gõ hoặc nói bằng lời bình thường, không cần nhớ tên thủ tục.
          </p>
        </div>

        <label htmlFor="intent-textarea" className="sr-only">
          Mô tả nhu cầu làm thủ tục
        </label>
        <textarea
          id="intent-textarea"
          rows={3}
          value={intentText}
          onChange={(event) => onIntentTextChange(event.target.value)}
          placeholder="Ví dụ: Mình muốn mở quán cà phê nhỏ ở nhà..."
          className="ux-input resize-y"
        />

        <div className="flex flex-wrap gap-2 text-[0.82em]">
          {EXAMPLE_INTENTS.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => onIntentTextChange(example)}
              className="rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1 text-[var(--ink-secondary)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              {example}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="button"
            onClick={onClassify}
            disabled={isProcessing || !intentText.trim()}
            className="ux-control inline-flex items-center gap-2 bg-[var(--primary)] px-5 font-semibold text-white hover:bg-[var(--primary-hover)] disabled:opacity-60"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Tìm đúng mẫu
          </button>

          <button
            type="button"
            onClick={onVoiceIntent}
            disabled={isRecording}
            className={`ux-control inline-flex items-center gap-2 border px-4 font-semibold ${
              isRecording
                ? 'voice-pulse border-[var(--voice-active)] bg-[var(--voice-active)] text-white'
                : 'border-[var(--voice-active)] bg-[var(--voice-active-soft)] text-[var(--voice-active)]'
            }`}
          >
            <Mic className="h-4 w-4" aria-hidden="true" />
            {isRecording ? 'Đang nghe...' : 'Nói'}
          </button>
        </div>

        {isProcessing && (
          <p role="status" className="text-[0.9em] font-medium text-[var(--primary)]">
            {processingLabel}
          </p>
        )}
      </section>

      {hasClassified && (
        <section className="ux-card space-y-4 border-2 border-[var(--primary)]">
          <div>
            <p className="text-[0.82em] font-semibold text-[var(--primary)]">
              Mẫu phù hợp nhất
            </p>
            <h2 className="mt-0.5 text-[1.26em] font-bold text-[var(--ink-primary)]">
              {matchedProcedure.title}
            </h2>
            <p className="mt-1 text-[var(--ink-secondary)]">
              {intentReason ?? matchedProcedure.plainSummary}
            </p>
          </div>

          <ul className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5">
            {matchedProcedure.triageDocs.map((doc) => {
              const meta = getTriageMeta(doc.status);
              const Icon = meta.icon;
              return (
                <li
                  key={doc.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-[0.9em]"
                >
                  <span className="font-medium text-[var(--ink-primary)]">{doc.name}</span>
                  <span className={`inline-flex items-center gap-1 font-semibold ${meta.color}`}>
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {meta.label}
                  </span>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={onOpenForm}
            className="ux-control inline-flex w-full items-center justify-center gap-2 bg-[var(--primary)] px-6 font-semibold text-white hover:bg-[var(--primary-hover)] sm:w-auto"
          >
            Mở biểu mẫu để điền
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </section>
      )}
    </div>
  );
}
