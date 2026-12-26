import { ArrowRight, FilePlus2, FileSearch, Volume2 } from 'lucide-react';
import { DEMO_SCENARIOS } from '../../data/mockScenarios';
import type { DemoScenarioId, UxMode } from '../../types/domain';

interface HomeViewProps {
  uxMode: UxMode;
  onStartNew: () => void;
  onStartReject: () => void;
  onLoadScenario: (id: DemoScenarioId) => void;
  onSpeak: (text: string) => void;
}

export function HomeView({
  uxMode,
  onStartNew,
  onStartReject,
  onLoadScenario,
  onSpeak,
}: HomeViewProps) {
  return (
    <div className="mx-auto max-w-[760px] space-y-8 py-4 md:py-10">
      <section className="text-center">
        <h1 className="text-[1.85em] font-bold leading-tight tracking-[-0.02em] text-[var(--ink-primary)] md:text-[2.2em]">
          Nói mong muốn, điền đúng mẫu, gỡ sạch thiếu sót hồ sơ
        </h1>
        <p className="mx-auto mt-3 max-w-[580px] text-[1em] text-[var(--ink-secondary)]">
          Trợ lý hành chính bình dân (bản POC dữ liệu giả lập). Cần hỏi gì chỉ cần bấm nút{' '}
          <strong className="text-[var(--primary)]">Hỏi trợ lý</strong> ở góc dưới phải — không gửi
          thông tin cá nhân.
        </p>

        {uxMode === 'voice-first' && (
          <button
            type="button"
            onClick={() =>
              onSpeak(
                'Xin chào bác. Muốn làm hồ sơ mới bấm Làm hồ sơ mới. Bị trả hồ sơ hoặc nhận tin nhắn lạ bấm Sửa hồ sơ bị trả ạ.',
              )
            }
            className="ux-control mt-4 inline-flex items-center gap-2 border-2 border-[var(--voice-active)] bg-[var(--voice-active-soft)] px-5 font-semibold text-[var(--voice-active)]"
          >
            <Volume2 className="h-5 w-5" aria-hidden="true" />
            Nghe hướng dẫn
          </button>
        )}
      </section>

      <section
        aria-label="Hai lối vào chính"
        className={`grid gap-5 ${uxMode === 'voice-first' ? 'grid-cols-1' : 'sm:grid-cols-2'}`}
      >
        <div className="ux-card flex flex-col justify-between gap-5">
          <div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
              <FilePlus2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-[1.25em] font-bold text-[var(--ink-primary)]">
              Làm hồ sơ mới
            </h2>
            <p className="mt-1.5 text-[var(--ink-secondary)]">
              Mô tả việc muốn làm để tìm đúng mẫu biểu, lọc giấy miễn nộp và điền trực tiếp.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartNew}
            className="ux-control inline-flex w-full items-center justify-center gap-2 bg-[var(--primary)] px-5 font-semibold text-white hover:bg-[var(--primary-hover)]"
          >
            Bắt đầu
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="ux-card flex flex-col justify-between gap-5">
          <div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-danger-soft)] text-[var(--accent-danger)]">
              <FileSearch className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-[1.25em] font-bold text-[var(--ink-primary)]">
              Sửa hồ sơ bị trả
            </h2>
            <p className="mt-1.5 text-[var(--ink-secondary)]">
              Gửi ảnh, tin nhắn hoặc PDF để chặn lừa đảo, xem hạn chót và sửa đúng ô thiếu.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartReject}
            className="ux-control inline-flex w-full items-center justify-center gap-2 bg-[var(--accent-danger)] px-5 font-semibold text-white hover:opacity-90"
          >
            Kiểm tra ngay
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className="text-center">
        <p className="mb-2.5 text-[0.84em] font-semibold text-[var(--ink-secondary)]">
          Thử nhanh 4 kịch bản mẫu:
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {DEMO_SCENARIOS.map((scenario) => (
            <button
              key={scenario.id}
              type="button"
              onClick={() => onLoadScenario(scenario.id)}
              title={scenario.summary}
              className="rounded-full border border-[var(--border-strong)] bg-[var(--surface-card)] px-3.5 py-1.5 text-[0.84em] font-medium text-[var(--ink-primary)] hover:border-[var(--primary)] hover:bg-[var(--primary-soft)]"
            >
              {scenario.shortLabel}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
