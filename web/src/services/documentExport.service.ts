import type {
  PhotoCheckItem,
  ProcedureTemplate,
  RejectAnalysisResult,
} from '../types/domain';

function escapeHtml(raw: string): string {
  return raw
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function buildNd30DocumentHtml(
  procedure: ProcedureTemplate,
  values: Record<string, string>,
): string {
  const today = new Date();
  const dateLine = `Ngày ${today.getDate()} tháng ${today.getMonth() + 1} năm ${today.getFullYear()}`;
  const fullName = values.fullName || '........................................';

  const rowsHtml = procedure.fields
    .map((field, index) => {
      const value = values[field.id]?.trim() || '(Chưa điền)';
      return `
        <tr>
          <td style="border:1px solid #444;padding:8px;vertical-align:top;width:36%;"><strong>${index + 1}. ${escapeHtml(field.officialTerm)}</strong></td>
          <td style="border:1px solid #444;padding:8px;vertical-align:top;">${escapeHtml(value)}</td>
        </tr>
      `;
    })
    .join('');

  return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(procedure.title)}</title>
</head>
<body style="font-family:'Times New Roman',serif;font-size:13pt;line-height:1.5;color:#111;max-width:740px;margin:24px auto;padding:0 16px;">
  <div style="text-align:center;">
    <p style="margin:0;font-weight:bold;">${escapeHtml(procedure.decreeHeader)}</p>
    <p style="margin:2px 0 8px 0;font-weight:bold;text-decoration:underline;">Độc lập - Tự do - Hạnh phúc</p>
    <p style="margin:12px 0 4px 0;text-align:right;font-style:italic;">${dateLine}</p>
    <h1 style="margin:16px 0 4px 0;font-size:15pt;text-transform:uppercase;">${escapeHtml(procedure.title)}</h1>
    <p style="margin:0 0 16px 0;font-style:italic;">(${escapeHtml(procedure.code)})</p>
  </div>
  <p><strong>Kính gửi:</strong> ${escapeHtml(procedure.recipientLine)}.</p>
  <table style="width:100%;border-collapse:collapse;margin:16px 0;">
    <tbody>${rowsHtml}</tbody>
  </table>
  <p>Tôi cam đoan những thông tin kê khai trên đây là hoàn toàn đúng sự thật và chịu trách nhiệm trước pháp luật về nội dung đã kê khai.</p>
  <div style="margin-top:28px;display:flex;justify-content:flex-end;text-align:center;">
    <div style="width:240px;margin-left:auto;">
      <p style="margin:0;font-weight:bold;">NGƯỜI LÀM ĐƠN</p>
      <p style="margin:2px 0 48px 0;font-style:italic;">(Ký và ghi rõ họ tên)</p>
      <p style="margin:0;font-weight:bold;">${escapeHtml(fullName)}</p>
    </div>
  </div>
  <hr style="margin-top:36px;border:none;border-top:1px dashed #888;" />
  <p style="font-size:10pt;color:#555;font-style:italic;">
    Bản nháp do trợ lý AI BìnhDân-Gov hỗ trợ soạn thảo theo thể thức Nghị định 30/2020/NĐ-CP — vui lòng kiểm tra lại toàn bộ thông tin trước khi ký nộp. Không thay thế tư vấn hoặc quyết định pháp lý chính thức của cơ quan nhà nước.
  </p>
</body>
</html>`;
}

export function downloadWordDocument(
  procedure: ProcedureTemplate,
  values: Record<string, string>,
): void {
  const html = buildNd30DocumentHtml(procedure, values);
  const blob = new Blob(['\ufeff', html], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${procedure.id}-binhdan-gov.doc`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function buildOnePageSummaryText(
  procedure: ProcedureTemplate,
  values: Record<string, string>,
  attachments: PhotoCheckItem[],
  rejectAnalysis: RejectAnalysisResult | null,
): string {
  const readyCount = attachments.filter((item) => item.status === 'passed').length;
  const requiredCount = attachments.filter((item) => item.required && !item.exemptByTt60).length;
  const exemptList = attachments
    .filter((item) => item.exemptByTt60)
    .map((item) => `- ${item.name} (Miễn theo TT 60/2026)`);

  const lines = [
    `[PHIẾU TÓM TẮT HỒ SƠ — BìnhDân-Gov]`,
    `Thủ tục: ${procedure.title} (${procedure.code})`,
    `Người đứng đơn: ${values.fullName || 'Chưa điền'}`,
    `Số CCCD: ${values.idNumber || 'Chưa điền'}`,
  ];

  if (values.dvcCode) {
    lines.push(`Mã hồ sơ DVCQG: ${values.dvcCode}`);
  }
  if (rejectAnalysis && !rejectAnalysis.isScam && rejectAnalysis.deadlineDaysLeft !== undefined) {
    lines.push(
      `Hạn chót bổ sung: còn ${rejectAnalysis.deadlineDaysLeft} ngày (ngày ${rejectAnalysis.deadlineDateLabel})`,
    );
  }
  lines.push(`Giấy tờ đính kèm đã đạt kiểm định ảnh: ${readyCount}/${requiredCount}`);
  if (exemptList.length > 0) {
    lines.push('Giấy tờ được miễn nộp:', ...exemptList);
  }
  lines.push(
    '',
    'Ghi chú minh bạch: Bản tóm tắt do AI BìnhDân-Gov tạo để gửi người thân / Tổ công nghệ số cộng đồng kiểm tra trước khi nộp chính thức.',
  );

  return lines.join('\n');
}
