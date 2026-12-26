import { useEffect } from 'react';
import { CheckCircle2, CreditCard, ShieldCheck, X } from 'lucide-react';
import type { EkycProfile } from '../../types/domain';

interface EkycMockModalProps {
  isOpen: boolean;
  profile: EkycProfile;
  personaName: string;
  onClose: () => void;
  onConfirmApply: (profile: EkycProfile) => void;
}

export function EkycMockModal({
  isOpen,
  profile,
  personaName,
  onClose,
  onConfirmApply,
}: EkycMockModalProps) {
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
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ekyc-modal-title"
      onClick={onClose}
    >
      <div
        className="shadow-overlay w-full max-w-[540px] rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-card)] p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--status-success-soft)] text-[var(--status-success)]">
              <CreditCard className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="ekyc-modal-title" className="text-[1.18em] font-bold text-[var(--ink-primary)]">
                Quét CCCD tự điền (VNPT eKYC mock)
              </h2>
              <p className="text-[0.82em] text-[var(--ink-secondary)]">
                Mô phỏng luồng Add File → hash (TTL {profile.hashTtlDays} ngày) + OCR CCCD + Liveness 2D.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--ink-primary)]"
            aria-label="Đóng cửa sổ quét CCCD"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 rounded-xl border border-[var(--status-success)] bg-[var(--status-success-soft)] p-4">
          <p className="flex items-center gap-2 font-semibold text-[var(--status-success)]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Dữ liệu mẫu giả lập của {personaName} · Khớp khuôn mặt {profile.faceMatchScore}%
          </p>
          <p className="font-mono-data mt-1 text-[11px] text-[var(--ink-secondary)]">
            hash: {profile.fileHash} (hết hạn sau {profile.hashTtlDays} ngày)
          </p>
        </div>

        <dl className="mt-4 grid gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[0.92em]">
          <div className="flex justify-between gap-3">
            <dt className="text-[var(--ink-secondary)]">Họ và tên</dt>
            <dd className="font-semibold text-[var(--ink-primary)]">{profile.fullName}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-[var(--ink-secondary)]">Số CCCD</dt>
            <dd className="font-mono-data font-semibold text-[var(--ink-primary)]">
              {profile.idNumber}
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-[var(--ink-secondary)]">Ngày sinh</dt>
            <dd className="font-semibold text-[var(--ink-primary)]">{profile.dob}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="shrink-0 text-[var(--ink-secondary)]">Thường trú</dt>
            <dd className="text-right font-semibold text-[var(--ink-primary)]">{profile.address}</dd>
          </div>
        </dl>

        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="ux-control border border-[var(--border-strong)] bg-white px-4 font-semibold text-[var(--ink-primary)]"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={() => onConfirmApply(profile)}
            className="ux-control inline-flex items-center gap-2 bg-[var(--status-success)] px-5 font-semibold text-white hover:opacity-90"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Tự điền vào biểu mẫu
          </button>
        </div>
      </div>
    </div>
  );
}
