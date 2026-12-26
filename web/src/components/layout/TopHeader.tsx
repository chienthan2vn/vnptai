import { Code2, Landmark, Volume2 } from 'lucide-react';
import { DEMO_SCENARIOS } from '../../data/mockScenarios';
import type { DemoScenarioId, UxMode } from '../../types/domain';

interface TopHeaderProps {
  uxMode: UxMode;
  onUxModeChange: (mode: UxMode) => void;
  activeScenarioId: DemoScenarioId;
  onSelectScenario: (id: DemoScenarioId) => void;
  logCount: number;
  onToggleInspector: () => void;
  onGoHome: () => void;
}

export function TopHeader({
  uxMode,
  onUxModeChange,
  activeScenarioId,
  onSelectScenario,
  logCount,
  onToggleInspector,
  onGoHome,
}: TopHeaderProps) {
  const isVoiceFirst = uxMode === 'voice-first';

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface-card)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 md:px-6">
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2 text-left"
          aria-label="Về trang chủ BìnhDân-Gov"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] text-white">
            <Landmark className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-[1em] font-bold tracking-[-0.01em] text-[var(--ink-primary)]">
            BìnhDân-Gov
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor="scenario-select">
            Chọn kịch bản mẫu
          </label>
          <select
            id="scenario-select"
            value={activeScenarioId}
            onChange={(event) => onSelectScenario(event.target.value as DemoScenarioId)}
            className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-[0.84em] font-medium text-[var(--ink-primary)]"
          >
            {DEMO_SCENARIOS.map((scenario) => (
              <option key={scenario.id} value={scenario.id}>
                Thử: {scenario.shortLabel}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => onUxModeChange(isVoiceFirst ? 'fast' : 'voice-first')}
            aria-pressed={isVoiceFirst}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[0.84em] font-semibold transition ${
              isVoiceFirst
                ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                : 'border-[var(--border-strong)] bg-[var(--surface-card)] text-[var(--ink-primary)] hover:bg-[var(--primary-soft)]'
            }`}
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            Chữ lớn
          </button>

          <button
            type="button"
            onClick={onToggleInspector}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-card)] px-2.5 py-1.5 text-[0.82em] font-semibold text-[var(--ink-secondary)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
          >
            <Code2 className="h-4 w-4" aria-hidden="true" />
            <span>Log AI</span>
            <span className="font-mono-data rounded-full bg-[var(--surface-subtle)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--primary)]">
              {logCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
