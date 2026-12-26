import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import {
  buildOnePageSummaryText,
  downloadWordDocument,
} from '../../services/documentExport.service';
import type {
  PhotoCheckItem,
  ProcedureTemplate,
  RejectAnalysisResult,
} from '../../types/domain';

interface ReviewExportViewProps {
  procedure: ProcedureTemplate;
  values: Record<string, string>;
  attachments: PhotoCheckItem[];
  rejectAnalysis: RejectAnalysisResult | null;
  onRunPhotoCheck: (attachmentId: string, mode: 'pass' | 'fail', fileName?: string) => void;
}

export function ReviewExportView({
  procedure,
  values,
  attachments,
  rejectAnalysis,
  onRunPhotoCheck,
}: ReviewExportViewProps) {
  const [copied, setCopied] = useState(false);

  const summaryText = buildOnePageSummaryText(procedure, values, attachments, rejectAnalysis);
  const today = new Date();
  const dateLine = `Ngày ${today.getDate()} tháng ${today.getMonth() + 1} năm ${today.getFullYear()}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-[860px] space-y-6">
      <section className="no-print ux-card space-y-3">
        <h1 className="text-[1.25em] font-bold text-[var(--ink-primary)]">
          Kiểm tra ảnh giấy tờ đính kèm
        </h1>

        <ul className="divide-y divide-[var(--border)]">
          {attachments.map((item) => (
            <li key={item.id} className="space-y-2 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium text-[var(--ink-primary)]">{item.name}</span>

                {item.exemptByTt60 ? (
                  <span className="inline-flex items-center gap-1 text-[0.82em] font-semibold text-[var(--status-success)]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    Miễn nộp (TT 60)
                  </span>
                ) : item.status === 'passed' ? (
                  <span className="inline-flex items-center gap-1 text-[0.82em] font-semibold text-[var(--status-success)]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Đạt · {Math.round((item.confidence ?? 0.97) * 100)}%
                  </span>
                ) : item.status === 'failed' ? (
                  <span className="inline-flex items-center gap-1 text-[0.82em] font-semibold text-[var(--accent-danger)]">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    Chưa đạt
                  </span>
                ) : (
                  <div className="flex flex-wrap items-center gap-2 text-[0.8em]">
                    <label className="cursor-pointer rounded-md border border-[var(--border-strong)] bg-white px-2.5 py-1 font-medium hover:border-[var(--primary)]">
                      Chọn ảnh
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(event) => {
                          const file = event.target.files?.[0];
                          if (file) onRunPhotoCheck(item.id, 'pass', file.name);
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => onRunPhotoCheck(item.id, 'fail')}
                      className="rounded-md border border-[var(--accent-danger)] px-2.5 py-1 font-medium text-[var(--accent-danger)]"
                    >
                      Thử mờ
                    </button>
                    <button
                      type="button"
                      onClick={() => onRunPhotoCheck(item.id, 'pass')}
                      className="rounded-md bg-[var(--status-success)] px-2.5 py-1 font-medium text-white"
                    >
                      Thử đạt
                    </button>
                  </div>
                )}
              </div>

              {item.feedback && !item.exemptByTt60 && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-[0.84em]">
                  <span
                    className={
                      item.status === 'failed'
                        ? 'text-[var(--accent-danger)]'
                        : 'text-[var(--status-success)]'
                    }
                  >
                    {item.feedback}
                  </span>
                  {item.status === 'failed' && (
                    <button
                      type="button"
                      onClick={() => onRunPhotoCheck(item.id, 'pass')}
                      className="font-semibold text-[var(--primary)] underline"
                    >
                      Chụp lại (thử đạt)
                    </button>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>

      <div className="no-print flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => downloadWordDocument(procedure, values)}
          className="ux-control inline-flex items-center gap-2 bg-[var(--primary)] px-5 font-semibold text-white hover:bg-[var(--primary-hover)]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Tải Word (.doc)
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="ux-control inline-flex items-center gap-2 border border-[var(--primary)] bg-white px-5 font-semibold text-[var(--primary)] hover:bg-[var(--primary-soft)]"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          In / Lưu PDF
        </button>
        <button
          type="button"
          onClick={handleCopySummary}
          className="ux-control inline-flex items-center gap-2 border border-[var(--border-strong)] bg-white px-5 font-semibold text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-[var(--status-success)]" aria-hidden="true" />
              Đã sao chép tóm tắt
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              Sao chép tóm tắt Zalo
            </>
          )}
        </button>
      </div>

      <article className="print-only-sheet font-nd30 rounded-[6px] border border-[var(--border-strong)] bg-white p-6 text-[#111111] md:p-10">
        <div className="text-center">
          <p className="text-[14px] font-bold">{procedure.decreeHeader}</p>
          <p className="text-[14px] font-bold underline underline-offset-4">
            Độc lập - Tự do - Hạnh phúc
          </p>
          <p className="mt-4 text-right text-[14px] italic">{dateLine}</p>
          <h2 className="mt-5 text-[18px] font-bold uppercase">{procedure.title}</h2>
          <p className="text-[13px] italic">({procedure.code})</p>
        </div>

        <p className="mt-5 text-[14px]">
          <strong>Kính gửi:</strong> {procedure.recipientLine}.
        </p>

        <table className="mt-4 w-full border-collapse text-[14px]">
          <tbody>
            {procedure.fields.map((field, index) => (
              <tr key={field.id}>
                <td className="w-[38%] border border-[#64748B] p-2.5 align-top font-semibold">
                  {index + 1}. {field.officialTerm}
                </td>
                <td className="border border-[#64748B] p-2.5 align-top">
                  {values[field.id]?.trim() || '(Chưa điền)'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="mt-4 text-[14px]">
          Tôi cam đoan những thông tin kê khai trên đây là đúng sự thật và chịu trách nhiệm trước
          pháp luật về nội dung đã kê khai.
        </p>

        <div className="mt-8 flex justify-end text-center text-[14px]">
          <div className="w-[220px]">
            <p className="font-bold">NGƯỜI LÀM ĐƠN</p>
            <p className="italic">(Ký và ghi rõ họ tên)</p>
            <p className="mt-12 font-bold">{values.fullName || '........................'}</p>
          </div>
        </div>

        <footer className="mt-10 border-t border-dashed border-[#94A3B8] pt-3 text-[12px] italic text-[#475569]">
          Bản nháp do trợ lý AI BìnhDân-Gov hỗ trợ soạn thảo theo thể thức Nghị định 30/2020/NĐ-CP
          — vui lòng kiểm tra lại toàn bộ thông tin trước khi ký nộp.
        </footer>
      </article>
    </div>
  );
}
