import { getProcedureById } from '../data/mockProcedures';
import type {
  AppView,
  DemoScenarioId,
  FormFieldSpec,
  PhotoCheckItem,
  PipelineLogEntry,
  ProcedureTemplate,
  RejectAnalysisResult,
  RejectInputFormat,
  TrafficLightLevel,
  Tt60ExemptionNotice,
  VoiceRegion,
} from '../types/domain';

let logCounter = 0;

function nowTimestamp(): string {
  return new Date().toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function createLogEntry(
  entry: Omit<PipelineLogEntry, 'id' | 'timestamp'>,
): PipelineLogEntry {
  logCounter += 1;
  return {
    ...entry,
    id: `log-${logCounter}-${Date.now()}`,
    timestamp: nowTimestamp(),
  };
}

export function evaluateAntiScam(text: string): { isScam: boolean; flags: string[] } {
  const normalized = text.toLowerCase();
  const flags: string[] = [];

  if (/\b(stk|số tài khoản|chuyển khoản)\b/.test(normalized)) {
    flags.push('Yêu cầu chuyển tiền vào số tài khoản (STK) cá nhân');
  }
  if (/(phí xác minh|phí giải tỏa|phí xử lý gấp|phí mở khóa|lệ phí khẩn)/.test(normalized)) {
    flags.push('Đòi thu "phí xác minh / giải tỏa hồ sơ treo" trái quy định');
  }
  if (/(http:\/\/|https:\/\/)(?!([a-z0-9-]+\.)*gov\.vn\b)/i.test(text) || /\.(vip|xyz|top|club|click)\b/i.test(text)) {
    flags.push('Chứa đường link lạ không thuộc tên miền cơ quan nhà nước (.gov.vn)');
  }
  if (/(trong vòng\s*\d+\s*giờ|trong\s*2\s*giờ|hủy hồ sơ|khóa hồ sơ)/.test(normalized)) {
    flags.push('Hối thúc thời gian ngắn bất thường để gây hoảng loạn');
  }

  return {
    isScam: flags.length > 0,
    flags,
  };
}

export function calculateTrafficLight(daysLeft: number): TrafficLightLevel {
  if (daysLeft <= 3) return 'red';
  if (daysLeft <= 7) return 'yellow';
  return 'green';
}

export function detectTt60Exemption(text: string): Tt60ExemptionNotice | null {
  const normalized = text.toLowerCase();
  const matchedPaper =
    /(xác nhận thông tin về cư trú|giấy xác nhận cư trú|mẫu ct07|ct07)/.test(normalized)
      ? 'Giấy xác nhận thông tin về cư trú (mẫu CT07)'
      : /(sổ hộ khẩu)/.test(normalized)
        ? 'Sổ hộ khẩu bản giấy'
        : /(bản sao cccd công chứng|photo cccd công chứng)/.test(normalized)
          ? 'Bản sao CCCD công chứng'
          : null;

  if (!matchedPaper) return null;

  return {
    paperName: matchedPaper,
    legalBasis: 'Thông tư 60/2026/TT-BKHCN (hiệu lực từ 01/12/2026)',
    explanation:
      'Dữ liệu cư trú và định danh đã có trong Cơ sở dữ liệu quốc gia về dân cư (VNeID). Bạn không bắt buộc phải chạy đi xin bản giấy mà có thể gửi đơn đề nghị cơ quan tự tra cứu thay thế.',
  };
}

export async function waitSimulated(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export interface IntakeClassificationResult {
  procedure: ProcedureTemplate;
  confidence: number;
  reasonPlain: string;
  logs: PipelineLogEntry[];
}

export async function classifyNewIntent(
  intentText: string,
): Promise<IntakeClassificationResult> {
  await waitSimulated(320);
  const normalized = intentText.toLowerCase();

  let matchedId = 'hkd-cafe';
  let confidence = 0.94;
  let reasonPlain =
    'Bạn đang muốn mở cơ sở kinh doanh nhỏ nên mẫu đúng nhất là Giấy đề nghị đăng ký hộ kinh doanh.';

  if (/(sổ đỏ|đất|địa giới|sáp nhập|tách thửa|chuyển nhượng)/.test(normalized)) {
    matchedId = 'land-merger';
    confidence = 0.93;
    reasonPlain =
      'Nội dung liên quan đến đất đai và thay đổi tên xã/phường sau sáp nhập, nên dùng Đơn giải trình bổ sung hồ sơ đất đai.';
  } else if (/(cư trú|ct07|hộ khẩu|miễn nộp|thông tư 60|tt 60)/.test(normalized)) {
    matchedId = 'tt60-exemption';
    confidence = 0.95;
    reasonPlain =
      'Bạn đang bị yêu cầu nộp giấy tờ cư trú đã có trên VNeID, phù hợp mẫu Đơn đề nghị tra cứu theo Thông tư 60/2026.';
  }

  const procedure = getProcedureById(matchedId);

  return {
    procedure,
    confidence,
    reasonPlain,
    logs: [
      createLogEntry({
        api: 'SmartBot',
        action: 'POST /smartbot/intake-classify (FSM)',
        latencyMs: 318,
        status: 'ok',
        summary: `Phân loại mong muốn → mẫu "${procedure.shortName}" (độ tin cậy ${Math.round(confidence * 100)}%)`,
        payloadPreview: {
          input_text: intentText.slice(0, 120),
          matched_procedure_id: procedure.id,
          confidence,
          pydantic_valid: true,
          retry_count: 0,
        },
      }),
      createLogEntry({
        api: 'RulesEngine',
        action: 'check_tt60_exemptions()',
        latencyMs: 12,
        status: 'ok',
        summary: `Đã kiểm tra ${procedure.tt60ExemptItems.length} giấy tờ được miễn nộp theo TT 60/2026`,
        payloadPreview: {
          exempt_items: procedure.tt60ExemptItems,
        },
      }),
    ],
  };
}

export interface RejectPipelineResponse {
  result: RejectAnalysisResult;
  logs: PipelineLogEntry[];
}

function extractDvcCode(text: string): string {
  const match = text.match(/([A-Z0-9]{3,}\.[A-Z0-9.-]+-\d{4})/);
  return match?.[1] ?? 'H29.12-261220-0142';
}

export async function analyzeRejectSubmission(
  format: RejectInputFormat,
  content: string,
  presetScenario?: DemoScenarioId,
): Promise<RejectPipelineResponse> {
  await waitSimulated(380);
  const logs: PipelineLogEntry[] = [];

  if (format === 'image' || format === 'pdf') {
    logs.push(
      createLogEntry({
        api: 'SmartReader',
        action: format === 'pdf' ? 'POST /smartreader/ocr-pdf' : 'POST /smartreader/ocr-image',
        latencyMs: 412,
        status: 'ok',
        summary: `Đọc thành công văn bản từ ${format === 'pdf' ? 'tệp PDF' : 'ảnh chụp'} (confidence 0.96)`,
        payloadPreview: {
          format,
          pages: 1,
          confidence_avg: 0.96,
          extracted_chars: content.length,
        },
      }),
    );
  }

  const scamCheck = evaluateAntiScam(content);
  if (scamCheck.isScam) {
    logs.push(
      createLogEntry({
        api: 'RulesEngine',
        action: 'anti_scam_shield()',
        latencyMs: 18,
        status: 'blocked',
        summary: `CẢNH BÁO ĐỎ: Phát hiện ${scamCheck.flags.length} dấu hiệu giả mạo lừa đảo`,
        payloadPreview: {
          is_scam: true,
          flags: scamCheck.flags,
          action: 'STOP_PAYMENT_AND_ALERT_TTS',
        },
      }),
    );

    return {
      result: {
        isScam: true,
        scamFlags: scamCheck.flags,
        scamAdvice:
          'Cơ quan nhà nước KHÔNG BAO GIỜ yêu cầu chuyển phí xác minh vào tài khoản cá nhân hay bấm vào đường link lạ ngoài tên miền .gov.vn. Tuyệt đối không chuyển tiền và không đọc mã OTP.',
        deltas: [],
        originalDocumentText: content,
      },
      logs,
    };
  }

  const tt60Notice = detectTt60Exemption(content);
  const dvcCode = extractDvcCode(content);

  if (tt60Notice || presetScenario === 'kb2-hoa') {
    const daysLeft = 2;
    const trafficLight = calculateTrafficLight(daysLeft);
    const notice = tt60Notice ?? {
      paperName: 'Giấy xác nhận thông tin về cư trú (mẫu CT07)',
      legalBasis: 'Thông tư 60/2026/TT-BKHCN (hiệu lực từ 01/12/2026)',
      explanation:
        'Thông tin cư trú đã nằm trên hệ thống VNeID. Bạn không cần xin bản giấy mà gửi đơn đề nghị cơ quan tra cứu trực tiếp.',
    };

    logs.push(
      createLogEntry({
        api: 'RulesEngine',
        action: 'deadline_and_tt60_check()',
        latencyMs: 15,
        status: 'warning',
        summary: `Hạn còn ${daysLeft} ngày (Đèn Đỏ) · Phát hiện miễn nộp theo TT 60/2026`,
        payloadPreview: {
          days_left: daysLeft,
          traffic_light: trafficLight,
          tt60_exempt_paper: notice.paperName,
        },
      }),
      createLogEntry({
        api: 'SmartBot',
        action: 'POST /smartbot/three-way-delta',
        latencyMs: 365,
        status: 'ok',
        summary: 'Truy xuất 3 chiều hoàn tất: mở mẫu đơn đề nghị tái sử dụng dữ liệu',
        payloadPreview: {
          matched_procedure_id: 'tt60-exemption',
          flagged_fields: ['paperRequested', 'exemptionReason'],
          pydantic_valid: true,
        },
      }),
    );

    return {
      result: {
        isScam: false,
        scamFlags: [],
        deadlineDaysLeft: daysLeft,
        deadlineDateLabel: '28/12/2026',
        trafficLight,
        matchedProcedureId: 'tt60-exemption',
        tt60ExemptNotice: notice,
        summaryPlain:
          'Bạn KHÔNG cần vội ra công an xin giấy CT07 bản giấy. Hãy gửi Đơn đề nghị cơ quan tự tra cứu dữ liệu cư trú theo Thông tư 60/2026 trước ngày 28/12/2026.',
        deltas: [
          {
            fieldId: 'paperRequested',
            fieldLabel: 'Tên giấy tờ đang bị đòi nộp bản giấy',
            rejectQuote: 'Đề nghị công dân bổ sung Giấy xác nhận thông tin về cư trú (mẫu CT07) bản giấy.',
            regulationCitation: 'Thông tư 60/2026/TT-BKHCN: không đòi lại dữ liệu cư trú đã số hóa.',
            previousValue: '(Chưa phản hồi)',
            fixInstruction: 'Ghi rõ tên giấy tờ CT07 để viện dẫn đúng điều khoản miễn nộp.',
          },
          {
            fieldId: 'exemptionReason',
            fieldLabel: 'Lời đề nghị cơ quan tự tra cứu dữ liệu',
            rejectQuote: 'Hồ sơ tạm dừng giải quyết do thiếu xác nhận cư trú.',
            regulationCitation: 'Mẫu đơn đề nghị tra cứu liên thông qua số định danh cá nhân/VNeID.',
            previousValue: '(Trống)',
            fixInstruction: 'Dùng nút "? Hỏi trợ lý" để điền sẵn đoạn đề nghị lịch sự, đúng căn cứ pháp lý.',
          },
        ],
        prefilledValues: {
          dvcCode,
          fullName: 'Lê Thị Hoa',
          idNumber: '079188023456',
          paperRequested: 'Giấy xác nhận thông tin về cư trú (mẫu CT07) bản giấy',
        },
        originalDocumentText: content,
      },
      logs,
    };
  }

  const daysLeft = 5;
  const trafficLight = calculateTrafficLight(daysLeft);
  logs.push(
    createLogEntry({
      api: 'RulesEngine',
      action: 'deadline_calculator()',
      latencyMs: 9,
      status: 'warning',
      summary: `Hạn bổ sung còn ${daysLeft} ngày (Đèn Vàng)`,
      payloadPreview: {
        days_left: daysLeft,
        traffic_light: trafficLight,
        deadline_date: '31/12/2026',
      },
    }),
    createLogEntry({
      api: 'SmartBot',
      action: 'POST /smartbot/three-way-delta',
      latencyMs: 390,
      status: 'ok',
      summary: 'Đối chiếu 3 chiều: phát hiện 2 trường cần sửa trên Đơn giải trình Sổ đỏ',
      payloadPreview: {
        matched_procedure_id: 'land-merger',
        flagged_fields: ['addressAfterMerger', 'mergerExplanation'],
        citation_grounded: true,
      },
    }),
  );

  return {
    result: {
      isScam: false,
      scamFlags: [],
      deadlineDaysLeft: daysLeft,
      deadlineDateLabel: '31/12/2026',
      trafficLight,
      matchedProcedureId: 'land-merger',
      summaryPlain:
        'Hồ sơ Sổ đỏ bị tạm dừng vì tên xã cũ trên Sổ đỏ khác tên xã mới sau sáp nhập trên VNeID, và đang thiếu đơn giải trình ngắn xác nhận cùng một mảnh đất.',
      deltas: [
        {
          fieldId: 'addressAfterMerger',
          fieldLabel: 'Địa chỉ hiện tại sau khi sáp nhập xã/phường',
          rejectQuote:
            'Địa chỉ trên Sổ đỏ ghi "xã Đông Tiến, huyện Đông Sơn" chưa khớp địa chỉ mới "xã Đông Sơn, tỉnh Thanh Hóa".',
          regulationCitation: 'Nghị quyết sắp xếp đơn vị hành chính 2025–2026.',
          previousValue: 'Thôn 3, xã Đông Tiến, huyện Đông Sơn',
          fixInstruction: 'Cập nhật đúng tên xã mới (xã Đông Sơn) khớp với VNeID/CCCD.',
        },
        {
          fieldId: 'mergerExplanation',
          fieldLabel: 'Lý do khác tên xã & Cam kết thửa đất không đổi',
          rejectQuote: 'Hồ sơ thiếu đơn giải trình biến động địa giới hành chính.',
          regulationCitation: 'Chuẩn thể thức giải trình — Nghị định 30/2020/NĐ-CP.',
          previousValue: '(Chưa nộp kèm đơn giải trình)',
          fixInstruction: 'Ghi/nói rõ sự khác biệt là do sáp nhập xã, đất vẫn nguyên vị trí và diện tích.',
        },
      ],
      prefilledValues: {
        fullName: 'Trần Văn Hùng',
        idNumber: '038058009124',
        dvcCode,
        oldAddress: 'Thôn 3, xã Đông Tiến (cũ), huyện Đông Sơn, tỉnh Thanh Hóa',
      },
      originalDocumentText: content,
    },
    logs,
  };
}

export interface UnifiedAssistantRequest {
  procedure: ProcedureTemplate;
  activeView: AppView;
  focusedFieldId: string | null;
  flaggedFieldIds: string[];
  question: string;
  region: VoiceRegion;
}

export interface UnifiedAssistantResponse {
  replyText: string;
  matchedFieldId?: string;
  matchedFieldLabel?: string;
  citationTitle?: string;
  citationQuote?: string;
  suggestedValue?: string;
  log: PipelineLogEntry;
}

const FIELD_KEYWORDS: Record<string, RegExp> = {
  fullName: /(họ tên|tên người|chủ hộ|đứng tên)/,
  idNumber: /(cccd|căn cước|định danh|12 số)/,
  dob: /(ngày sinh|năm sinh|tuổi)/,
  address: /(thường trú|nơi ở)/,
  businessName: /(tên quán|tên hộ|đặt tên|tiếng anh)/,
  businessAddress: /(địa chỉ mở|địa điểm kinh doanh|mặt bằng|nhà thuê)/,
  industryCode: /(mã ngành|ngành nghề|5630|5610|cà phê|đồ uống|bánh|ăn sáng|bán gì)/,
  capital: /(vốn|tiền đầu tư|sổ tiết kiệm|50 triệu)/,
  employeeCount: /(lao động|nhân viên|bao nhiêu người|một mình)/,
  dvcCode: /(mã hồ sơ|mã số|dvcqg|xem ở đâu)/,
  oldAddress: /(địa chỉ cũ|sổ đỏ cũ|đông tiến)/,
  addressAfterMerger: /(địa chỉ mới|sáp nhập|tên xã mới|đông sơn)/,
  mergerExplanation: /(giải trình|lý do|khác tên xã|biến động|mẫu câu)/,
  paperRequested: /(giấy gì|đòi nộp|ct07|cư trú|bản giấy|hộ khẩu)/,
  exemptionReason: /(thông tư 60|tt 60|miễn nộp|tự tra cứu|tái sử dụng|đề nghị)/,
};

function resolveTargetField(
  procedure: ProcedureTemplate,
  question: string,
  focusedFieldId: string | null,
  flaggedFieldIds: string[],
): FormFieldSpec | null {
  const normalized = question.toLowerCase();

  for (const field of procedure.fields) {
    const pattern = FIELD_KEYWORDS[field.id];
    if (pattern?.test(normalized)) {
      return field;
    }
  }

  if (focusedFieldId) {
    const focused = procedure.fields.find((item) => item.id === focusedFieldId);
    if (focused) return focused;
  }

  if (flaggedFieldIds.length > 0) {
    const firstFlagged = procedure.fields.find((item) => flaggedFieldIds.includes(item.id));
    if (firstFlagged) return firstFlagged;
  }

  return null;
}

export function getAssistantQuickPrompts(
  procedure: ProcedureTemplate,
  activeView: AppView,
  focusedFieldId: string | null,
  flaggedFieldIds: string[],
): string[] {
  if (activeView === 'home' || activeView === 'new-intake') {
    return [
      'Mở quán cà phê nhỏ cần mẫu nào?',
      'Giấy cư trú CT07 có được miễn không?',
      'Nhận tin đòi phí xác minh có phải lừa đảo?',
    ];
  }

  if (activeView === 'reject-intake') {
    return [
      'Kiểm tra dấu hiệu lừa đảo như thế nào?',
      'Vì sao tôi được miễn nộp giấy CT07?',
      'Hạn chót Đèn Vàng / Đèn Đỏ nghĩa là gì?',
    ];
  }

  const target =
    procedure.fields.find((field) => field.id === focusedFieldId) ??
    procedure.fields.find((field) => flaggedFieldIds.includes(field.id)) ??
    procedure.fields.find((field) => field.id === 'industryCode') ??
    procedure.fields[0];

  if (!target) return ['Cách điền mẫu này ngắn gọn nhất?'];

  return [
    `Ô "${target.label}" điền thế nào?`,
    target.help.followUpChips[0] ?? 'Có được miễn nộp bản giấy không?',
    'Điền mẫu câu gợi ý cho ô này',
  ];
}

export async function askUnifiedAssistant(
  input: UnifiedAssistantRequest,
): Promise<UnifiedAssistantResponse> {
  await waitSimulated(240);
  const { procedure, activeView, focusedFieldId, flaggedFieldIds, question, region } = input;
  const normalized = question.toLowerCase();

  if (/(lừa đảo|phí xác minh|stk|chuyển khoản|link lạ)/.test(normalized)) {
    return {
      replyText:
        'Cơ quan nhà nước không thu "phí xác minh" vào tài khoản cá nhân và không gửi link lạ ngoài tên miền .gov.vn. Bạn cứ dán tin nhắn hoặc chọn ảnh ở mục "Sửa hồ sơ bị trả", hệ thống sẽ bật lá chắn kiểm tra ngay.',
      citationTitle: 'Quy tắc an toàn Anti-Scam (F3)',
      citationQuote: 'Mọi thông báo chính thức của DVCQG đều tra cứu trực tiếp qua tên miền .gov.vn hoặc tổng đài 1800 1096.',
      log: createLogEntry({
        api: 'SmartBot',
        action: 'POST /smartbot/assistant (Auto-Prompt · Zero-PII)',
        latencyMs: 228,
        status: 'ok',
        summary: 'Tự nạp prompt an toàn chống lừa đảo — không gửi dữ liệu PII người dùng',
        payloadPreview: {
          active_view: activeView,
          form_id: procedure.id,
          focused_field_id: focusedFieldId,
          backend_prompt_loaded: true,
          pii_included: false,
          user_values_sent: false,
          region,
        },
      }),
    };
  }

  const targetField = resolveTargetField(procedure, question, focusedFieldId, flaggedFieldIds);

  if (!targetField) {
    return {
      replyText: `Tôi đã tự nạp sẵn ngữ cảnh của mẫu "${procedure.shortName}". Bạn không cần nhập thông tin cá nhân vào khung chat — chỉ cần hỏi ngắn gọn tên mục hoặc thắc mắc về giấy tờ, tôi sẽ giải thích dễ hiểu ngay.`,
      citationTitle: procedure.title,
      citationQuote: procedure.plainSummary,
      log: createLogEntry({
        api: 'SmartBot',
        action: 'POST /smartbot/assistant (Auto-Prompt · Zero-PII)',
        latencyMs: 210,
        status: 'ok',
        summary: `Tự nạp ngữ cảnh mẫu ${procedure.id} — không gửi PII`,
        payloadPreview: {
          active_view: activeView,
          form_id: procedure.id,
          focused_field_id: focusedFieldId,
          backend_prompt_loaded: true,
          pii_included: false,
          user_values_sent: false,
          region,
        },
      }),
    };
  }

  let replyText = `Với ô "${targetField.label}": ${targetField.help.plainExplanation}\n\nVí dụ: "${targetField.help.example}".`;

  if (/mã|5630|5610|bánh ngọt|ăn sáng/.test(normalized) && targetField.id === 'industryCode') {
    replyText =
      'Chỉ bán cà phê, trà, nước ép thì ghi mã 5630 (Dịch vụ phục vụ đồ uống). Nếu bán thêm đồ ăn sáng hoặc bánh ngọt tại quán thì ghi thêm mã 5610.';
  } else if (/phí|tiền/.test(normalized)) {
    replyText =
      'Đơn giải trình do sáp nhập địa giới hành chính không phát sinh lệ phí giải trình mới. Bạn chỉ cần gửi kèm đúng mã hồ sơ.';
  } else if (/miễn|ct07|công chứng|thông tư 60|tt 60/.test(normalized)) {
    replyText =
      'Theo Thông tư 60/2026/TT-BKHCN, bạn không cần xin bản giấy Giấy xác nhận cư trú (CT07) nếu dữ liệu đã có trên VNeID — cơ quan có trách nhiệm tự tra cứu.';
  } else if (/mẫu|gợi ý|điền giúp/.test(normalized)) {
    replyText = `Bạn có thể bấm nút "Điền gợi ý" bên dưới để chèn câu mẫu trực tiếp trên máy bạn (không gửi dữ liệu cá nhân lên server):\n"${targetField.help.suggestedValue}"`;
  }

  return {
    replyText,
    matchedFieldId: activeView === 'form' ? targetField.id : undefined,
    matchedFieldLabel: activeView === 'form' ? targetField.label : undefined,
    citationTitle: targetField.help.citationTitle,
    citationQuote: targetField.help.citationQuote,
    suggestedValue: activeView === 'form' ? targetField.help.suggestedValue : undefined,
    log: createLogEntry({
      api: 'SmartBot',
      action: 'POST /smartbot/assistant (Auto-Prompt · Zero-PII)',
      latencyMs: 242,
      status: 'ok',
      summary: `Backend tự định tuyến tới ô "${targetField.label}" (${procedure.id}) — pii_included=false`,
      payloadPreview: {
        active_view: activeView,
        form_id: procedure.id,
        focused_field_id: focusedFieldId,
        resolved_field_id: targetField.id,
        backend_prompt_loaded: true,
        pii_included: false,
        user_values_sent: false,
        region,
      },
    }),
  };
}

export async function simulatePhotoPreCheck(
  item: PhotoCheckItem,
  mode: 'pass' | 'fail',
  fileName?: string,
): Promise<{ updated: PhotoCheckItem; log: PipelineLogEntry }> {
  await waitSimulated(300);

  if (mode === 'fail') {
    const updated: PhotoCheckItem = {
      ...item,
      status: 'failed',
      confidence: 0.58,
      originalSizeMb: 4.8,
      fileName: fileName ?? 'anh-chup-bi-mo.jpg',
      feedback:
        'Ảnh bị mờ nhẹ ở góc phải và hơi lóa đèn flash. Vui lòng chụp lại ở nơi đủ sáng, giữ điện thoại song song với mặt giấy.',
    };
    return {
      updated,
      log: createLogEntry({
        api: 'SmartReader',
        action: 'POST /smartreader/pre-check-photo',
        latencyMs: 292,
        status: 'warning',
        summary: `Ảnh "${item.name}" chưa đạt (confidence 0.58 — mờ/lóa góc)`,
        payloadPreview: {
          attachment_id: item.id,
          confidence: 0.58,
          issues: ['blur_corner', 'glare'],
        },
      }),
    };
  }

  const updated: PhotoCheckItem = {
    ...item,
    status: 'passed',
    confidence: 0.97,
    originalSizeMb: 4.3,
    compressedSizeKb: 610,
    fileName: fileName ?? 'anh-dat-chuan.jpg',
    feedback: 'Rõ nét, đủ 4 góc. Đã tự nén gọn từ 4.3 MB xuống 610 KB để nộp DVCQG không bị lỗi quá tải.',
  };

  return {
    updated,
    log: createLogEntry({
      api: 'SmartReader',
      action: 'POST /smartreader/pre-check-photo + Pillow compress',
      latencyMs: 280,
      status: 'ok',
      summary: `Ảnh "${item.name}" ĐẠT (confidence 0.97, nén 4.3 MB → 610 KB)`,
      payloadPreview: {
        attachment_id: item.id,
        confidence: 0.97,
        original_mb: 4.3,
        compressed_kb: 610,
      },
    }),
  };
}
