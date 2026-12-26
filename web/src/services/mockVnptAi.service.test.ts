import { describe, expect, it } from 'vitest';
import { getProcedureById } from '../data/mockProcedures';
import {
  askUnifiedAssistant,
  calculateTrafficLight,
  classifyNewIntent,
  detectTt60Exemption,
  evaluateAntiScam,
} from './mockVnptAi.service';

describe('evaluateAntiScam', () => {
  it('flags scam messages asking for verification fees, personal bank accounts, and fake links', () => {
    const scamSample =
      'THÔNG BÁO KHẨN: Đề nghị chuyển khoản 150.000đ phí xác minh vào STK 0987654321 hoặc truy cập http://dvc-xacminh-hoso.vip trong vòng 2 giờ để không bị hủy hồ sơ.';

    const result = evaluateAntiScam(scamSample);

    expect(result.isScam).toBe(true);
    expect(result.flags.length).toBeGreaterThanOrEqual(3);
  });

  it('does not flag legitimate DVCQG notices', () => {
    const validSample =
      'Cổng DVCQG thông báo: Hồ sơ mã 000.00.24.G18-261224-0089 đề nghị bổ sung bản giải trình tại https://dichvucong.gov.vn trước ngày 31/12/2026.';

    const result = evaluateAntiScam(validSample);

    expect(result.isScam).toBe(false);
    expect(result.flags).toHaveLength(0);
  });
});

describe('calculateTrafficLight', () => {
  it('maps deadline days left to deterministic traffic light levels', () => {
    expect(calculateTrafficLight(1)).toBe('red');
    expect(calculateTrafficLight(3)).toBe('red');
    expect(calculateTrafficLight(4)).toBe('yellow');
    expect(calculateTrafficLight(5)).toBe('yellow');
    expect(calculateTrafficLight(7)).toBe('yellow');
    expect(calculateTrafficLight(8)).toBe('green');
    expect(calculateTrafficLight(14)).toBe('green');
  });
});

describe('detectTt60Exemption', () => {
  it('detects CT07 residence confirmation requests under TT 60/2026', () => {
    const notice = detectTt60Exemption(
      'Đề nghị công dân bổ sung Giấy xác nhận thông tin về cư trú (mẫu CT07) bản giấy.',
    );

    expect(notice).not.toBeNull();
    expect(notice?.legalBasis).toContain('60/2026');
  });

  it('returns null when the request does not match an exempt paper', () => {
    const notice = detectTt60Exemption('Vui lòng nộp bản sao hợp đồng thuê mặt bằng kinh doanh.');

    expect(notice).toBeNull();
  });
});

describe('classifyNewIntent', () => {
  it('maps plain-language intents to the expected procedure template', async () => {
    const cafeResult = await classifyNewIntent('Mình muốn mở quán cà phê nhỏ ở nhà');
    expect(cafeResult.procedure.id).toBe('hkd-cafe');

    const landResult = await classifyNewIntent('Sổ đỏ nhà tôi bị lệch tên xã sau sáp nhập');
    expect(landResult.procedure.id).toBe('land-merger');

    const ct07Result = await classifyNewIntent('Tôi bị đòi giấy xác nhận cư trú CT07 bản giấy');
    expect(ct07Result.procedure.id).toBe('tt60-exemption');
  });
});

describe('askUnifiedAssistant (Zero-PII Auto-Prompt)', () => {
  it('routes keyword questions to industryCode without sending any PII', async () => {
    const procedure = getProcedureById('hkd-cafe');
    const response = await askUnifiedAssistant({
      procedure,
      activeView: 'form',
      focusedFieldId: null,
      flaggedFieldIds: [],
      question: 'Bán cà phê và trà sữa ghi mã ngành số mấy?',
      region: 'north',
    });

    expect(response.matchedFieldId).toBe('industryCode');
    expect(response.replyText).toContain('5630');
    expect(response.log.payloadPreview.backend_prompt_loaded).toBe(true);
    expect(response.log.payloadPreview.pii_included).toBe(false);
    expect(response.log.payloadPreview.user_values_sent).toBe(false);
  });

  it('falls back to focusedFieldId when the user asks a generic question', async () => {
    const procedure = getProcedureById('land-merger');
    const response = await askUnifiedAssistant({
      procedure,
      activeView: 'form',
      focusedFieldId: 'mergerExplanation',
      flaggedFieldIds: ['addressAfterMerger', 'mergerExplanation'],
      question: 'Ô này điền thế nào cho dễ?',
      region: 'central',
    });

    expect(response.matchedFieldId).toBe('mergerExplanation');
    expect(response.log.payloadPreview.pii_included).toBe(false);
  });
});
