import { ArrowLeft } from 'lucide-react';
import type { AppView } from '../../types/domain';

interface ProgressStepperProps {
  activeView: AppView;
  isRejectFlow: boolean;
  onNavigate: (view: AppView) => void;
}

export function ProgressStepper({
  activeView,
  isRejectFlow,
  onNavigate,
}: ProgressStepperProps) {
  const stepOneView: AppView = isRejectFlow ? 'reject-intake' : 'new-intake';
  const steps: { id: AppView; label: string }[] = [
    { id: stepOneView, label: isRejectFlow ? 'Thông báo trả' : 'Tìm mẫu' },
    { id: 'form', label: 'Điền đơn' },
    { id: 'review-export', label: 'Xuất hồ sơ' },
  ];

  const activeIndex = steps.findIndex((step) => step.id === activeView);

  return (
    <div className="no-print mx-auto mb-5 flex max-w-[860px] flex-wrap items-center justify-between gap-2 text-[0.86em]">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-1 font-semibold text-[var(--ink-secondary)] hover:text-[var(--primary)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Trang chủ
      </button>

      <ol className="flex flex-wrap items-center gap-1.5" aria-label="Các bước thực hiện">
        {steps.map((step, index) => {
          const isCurrent = index === activeIndex;
          const isDone = index < activeIndex;
          return (
            <li key={step.id} className="flex items-center gap-1.5">
              {index > 0 && (
                <span aria-hidden="true" className="text-[var(--border-strong)]">
                  /
                </span>
              )}
              <button
                type="button"
                onClick={() => onNavigate(step.id)}
                className={`rounded-md px-2 py-1 font-medium transition ${
                  isCurrent
                    ? 'bg-[var(--primary-soft)] font-bold text-[var(--primary)]'
                    : isDone
                      ? 'text-[var(--status-success)] hover:underline'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
                aria-current={isCurrent ? 'step' : undefined}
              >
                {index + 1}. {step.label}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
