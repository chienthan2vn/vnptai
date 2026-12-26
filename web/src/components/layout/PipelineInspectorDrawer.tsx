import { useEffect } from 'react';
import { ShieldAlert, X } from 'lucide-react';
import type { PipelineLogEntry } from '../../types/domain';

interface PipelineInspectorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  logs: PipelineLogEntry[];
}

const API_BADGE_STYLES: Record<PipelineLogEntry['api'], string> = {
  SmartReader: 'bg-[#EAF3FB] text-[#0B4F8A] border-[#B7D3EC]',
  SmartBot: 'bg-[#ECFDF5] text-[#0F766E] border-[#A7F3D0]',
  SmartVoice: 'bg-[#ECFEFF] text-[#0E7490] border-[#A5F3FC]',
  'VNPT eKYC': 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]',
  SmartUX: 'bg-[#EFF3F7] text-[#334155] border-[#CBD5E1]',
  RulesEngine: 'bg-[#FEF2F2] text-[#C81E2B] border-[#FECACA]',
};

export function PipelineInspectorDrawer({
  isOpen,
  onClose,
  logs,
}: PipelineInspectorDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-black/35"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspector-title"
      onClick={onClose}
    >
      <aside
        className="shadow-overlay flex h-full w-full max-w-[460px] flex-col border-l border-[var(--border-strong)] bg-[var(--surface-card)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border)] p-4">
          <div>
            <h2 id="inspector-title" className="text-[1.08em] font-bold text-[var(--ink-primary)]">
              Nhật ký Kiến trúc VNPT AI (Mock)
            </h2>
            <p className="mt-1 text-[0.82em] text-[var(--ink-secondary)]">
              Minh họa cách điều phối 5 công nghệ lõi + Rules Engine khi nối API thật ở Vòng 2.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
            aria-label="Đóng ngăn kiến trúc"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {logs.map((entry) => (
            <div
              key={entry.id}
              className={`rounded-xl border p-3 ${
                entry.status === 'blocked'
                  ? 'border-[var(--accent-danger)] bg-[var(--accent-danger-soft)]'
                  : 'border-[var(--border)] bg-[var(--surface)]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[12px] font-semibold ${API_BADGE_STYLES[entry.api]}`}
                >
                  {entry.status === 'blocked' && (
                    <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {entry.api}
                </span>
                <span className="font-mono-data text-[11px] text-[var(--ink-secondary)]">
                  {entry.timestamp} · {entry.latencyMs}ms
                </span>
              </div>
              <p className="font-mono-data mt-2 text-[11.5px] font-semibold text-[var(--ink-primary)]">
                {entry.action}
              </p>
              <p className="mt-1 text-[0.84em] text-[var(--ink-secondary)]">{entry.summary}</p>
              <details className="mt-2">
                <summary className="cursor-pointer text-[12px] font-semibold text-[var(--primary)]">
                  Xem JSON payload giả lập
                </summary>
                <pre className="font-mono-data mt-1.5 overflow-x-auto rounded-lg bg-[#112233] p-2.5 text-[11px] text-[#E2E8F0]">
                  {JSON.stringify(entry.payloadPreview, null, 2)}
                </pre>
              </details>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
