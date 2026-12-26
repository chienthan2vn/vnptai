import {
  AlertOctagon,
  ArrowRight,
  Clock,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import type { RejectAnalysisResult, RejectInputFormat } from '../../types/domain';

interface RejectIntakeViewProps {
  format: RejectInputFormat;
  onFormatChange: (format: RejectInputFormat) => void;
  text: string;
  onTextChange: (value: string) => void;
  fileName: string | null;
  onFileSelect: (name: string) => void;
  onAnalyze: () => void;
  isProcessing: boolean;
  processingLabel: string;
  analysis: RejectAnalysisResult | null;
  onOpenForm: () => void;
  onSpeak: (text: string) => void;
  onQuickPreset: (id: 'kb1-hung' | 'kb2-hoa' | 'kb3-tu') => void;
}

const FORMAT_TABS: { id: RejectInputFormat; label: string }[] = [
  { id: 'image', label: 'Ảnh chụp' },
  { id: 'text', label: 'Dán chữ' },
  { id: 'pdf', label: 'PDF' },
];

export function RejectIntakeView({
  format,
  onFormatChange,
  text,
  onTextChange,
  fileName,
  onFileSelect,
  onAnalyze,
  isProcessing,
  processingLabel,
  analysis,
  onOpenForm,
  onSpeak,
  onQuickPreset,
}: RejectIntakeViewProps) {
  const trafficStyle =
    analysis?.trafficLight === 'red'
      ? 'border-[var(--accent-danger)] bg-[var(--accent-danger-soft)] text-[var(--accent-danger)]'
      : analysis?.trafficLight === 'yellow'
        ? 'border-[var(--status-warning)] bg-[var(--status-warning-soft)] text-[var(--status-warning)]'
        : 'border-[var(--status-success)] bg-[var(--status-success-soft)] text-[var(--status-success)]';

  return (
    <div className="mx-auto max-w-[780px] space-y-5">
      <section className="ux-card space-y-4">
        <div>
          <h1 className="text-[1.4em] font-bold text-[var(--ink-primary)]">
            Kiểm tra thông báo bị trả hồ sơ
          </h1>
          <p className="mt-1 text-[var(--ink-secondary)]">
            Hệ thống tự quét dấu hiệu lừa đảo trước khi chỉ chỗ cần sửa.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-[var(--border-strong)] bg-[var(--surface-subtle)] p-1" role="tablist">
            {FORMAT_TABS.map((tab) => {
              const active = format === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onFormatChange(tab.id)}
                  className={`rounded-md px-3.5 py-1.5 text-[0.86em] font-semibold transition ${
                    active ? 'bg-[var(--primary)] text-white' : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2 text-[0.8em]">
            <button
              type="button"
              onClick={() => onQuickPreset('kb1-hung')}
              className="text-[var(--primary)] hover:underline"
            >
              Mẫu Sổ đỏ
            </button>
            <span aria-hidden="true" className="text-[var(--border-strong)]">·</span>
            <button
              type="button"
              onClick={() => onQuickPreset('kb2-hoa')}
              className="text-[var(--primary)] hover:underline"
            >
              Mẫu CT07 (TT 60)
            </button>
            <span aria-hidden="true" className="text-[var(--border-strong)]">·</span>
            <button
              type="button"
              onClick={() => onQuickPreset('kb3-tu')}
              className="font-semibold text-[var(--accent-danger)] hover:underline"
            >
              Mẫu lừa đảo
            </button>
          </div>
        </div>

        {(format === 'image' || format === 'pdf') && (
          <div className="flex flex-wrap items-center gap-3 text-[0.86em]">
            <label className="ux-control inline-flex cursor-pointer items-center border border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle)] px-4 font-semibold text-[var(--ink-primary)] hover:border-[var(--primary)]">
              Chọn {format === 'pdf' ? 'tệp PDF' : 'ảnh thông báo'}
              <input
                type="file"
                accept={format === 'pdf' ? '.pdf' : 'image/*'}
                className="sr-only"
                onChange={(event) => {
                  const picked = event.target.files?.[0];
                  if (picked) onFileSelect(picked.name);
                }}
              />
            </label>
            {fileName && <span className="text-[var(--ink-secondary)]">{fileName}</span>}
          </div>
        )}

        <div>
          <label htmlFor="reject-text-area" className="sr-only">
            Nội dung thông báo bị trả hồ sơ
          </label>
          <textarea
            id="reject-text-area"
            rows={4}
            value={text}
            onChange={(event) => onTextChange(event.target.value)}
            placeholder="Dán nội dung thông báo hoặc sửa thử văn bản đọc được..."
            className="ux-input resize-y"
          />
        </div>

        <button
          type="button"
          onClick={onAnalyze}
          disabled={isProcessing || !text.trim()}
          className="ux-control inline-flex items-center gap-2 bg-[var(--primary)] px-6 font-semibold text-white hover:bg-[var(--primary-hover)] disabled:opacity-60"
        >
          <ShieldAlert className="h-4 w-4" aria-hidden="true" />
          Kiểm tra thông báo
        </button>

        {isProcessing && (
          <p role="status" className="text-[0.9em] font-medium text-[var(--primary)]">
            {processingLabel}
          </p>
        )}
      </section>

      {analysis?.isScam && (
        <section
          role="alert"
          className="ux-card space-y-4 border-2 border-[var(--accent-danger)] bg-[var(--accent-danger-soft)]"
        >
          <div className="flex items-start gap-3">
            <AlertOctagon className="h-8 w-8 shrink-0 text-[var(--accent-danger)]" aria-hidden="true" />
            <div>
              <h2 className="text-[1.25em] font-bold text-[var(--accent-danger)]">
                Cảnh báo đỏ: Có dấu hiệu lừa đảo giả mạo
              </h2>
              <p className="mt-1 text-[var(--ink-primary)]">{analysis.scamAdvice}</p>
            </div>
          </div>

          <ul className="space-y-1.5 rounded-xl bg-white p-4 text-[0.9em] font-semibold text-[var(--accent-danger)]">
            {analysis.scamFlags.map((flag) => (
              <li key={flag}>• {flag}</li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onSpeak(`${analysis.scamAdvice ?? ''} Dấu hiệu: ${analysis.scamFlags.join('. ')}`)
              }
              className="ux-control inline-flex items-center gap-2 bg-[var(--accent-danger)] px-5 font-semibold text-white"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              Nghe cảnh báo
            </button>
            <span className="inline-flex items-center gap-1.5 text-[0.9em] font-semibold text-[var(--ink-primary)]">
              <PhoneCall className="h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
              Tổng đài xác minh: 1800 1096
            </span>
          </div>
        </section>
      )}

      {analysis && !analysis.isScam && (
        <section className="space-y-4">
          <div className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 p-4 ${trafficStyle}`}>
            <div className="flex items-center gap-2.5">
              <Clock className="h-6 w-6 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-bold">
                  Còn {analysis.deadlineDaysLeft} ngày (hạn {analysis.deadlineDateLabel})
                </p>
                <p className="text-[0.9em] text-[var(--ink-primary)]">{analysis.summaryPlain}</p>
              </div>
            </div>
          </div>

          {analysis.tt60ExemptNotice && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[var(--status-success)] bg-[var(--status-success-soft)] p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--status-success)]" aria-hidden="true" />
              <div className="text-[0.92em]">
                <p className="font-bold text-[var(--status-success)]">
                  Miễn nộp bản giấy: {analysis.tt60ExemptNotice.paperName}
                </p>
                <p className="mt-0.5 text-[var(--ink-secondary)]">
                  {analysis.tt60ExemptNotice.legalBasis}
                </p>
              </div>
            </div>
          )}

          <div className="ux-card space-y-3">
            <h2 className="font-bold text-[var(--ink-primary)]">
              {analysis.deltas.length} ô cần sửa trong hồ sơ
            </h2>

            <ul className="divide-y divide-[var(--border)]">
              {analysis.deltas.map((delta) => (
                <li key={delta.fieldId} className="space-y-1.5 py-3">
                  <p className="font-bold text-[var(--accent-danger)]">{delta.fieldLabel}</p>
                  <p className="text-[0.92em] text-[var(--ink-primary)]">{delta.fixInstruction}</p>
                  <details className="text-[0.82em] text-[var(--ink-secondary)]">
                    <summary className="cursor-pointer font-medium text-[var(--primary)]">
                      Xem trích dẫn gốc
                    </summary>
                    <p className="mt-1 italic">“{delta.rejectQuote}”</p>
                    <p className="mt-0.5">{delta.regulationCitation}</p>
                  </details>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={onOpenForm}
              className="ux-control inline-flex items-center gap-2 bg-[var(--primary)] px-6 font-semibold text-white hover:bg-[var(--primary-hover)]"
            >
              Mở biểu mẫu để sửa
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
