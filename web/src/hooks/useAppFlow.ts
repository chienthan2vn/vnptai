import { useCallback, useState } from 'react';
import { getProcedureById } from '../data/mockProcedures';
import { getScenarioById } from '../data/mockScenarios';
import {
  analyzeRejectSubmission,
  askUnifiedAssistant,
  classifyNewIntent,
  createLogEntry,
  simulatePhotoPreCheck,
} from '../services/mockVnptAi.service';
import type {
  AppView,
  ChatMessage,
  DemoScenarioId,
  EkycProfile,
  PendingReadBack,
  PhotoCheckItem,
  PipelineLogEntry,
  ProcedureTemplate,
  RejectAnalysisResult,
  RejectInputFormat,
  UxMode,
  VoiceRegion,
} from '../types/domain';
import { useVoiceSpeech } from './useVoiceSpeech';

function buildInitialAttachments(procedure: ProcedureTemplate): PhotoCheckItem[] {
  return procedure.defaultAttachments.map((att) => ({
    ...att,
    status: att.exemptByTt60 ? 'passed' : 'pending',
    feedback: att.exemptByTt60 ? att.exemptReason : undefined,
  }));
}

function buildWelcomeMessage(procedure: ProcedureTemplate): ChatMessage {
  return {
    id: `welcome-${procedure.id}`,
    sender: 'assistant',
    text: `Tôi đã tự nạp sẵn hướng dẫn cho mẫu "${procedure.shortName}". Bạn không cần nhập tên hay số CCCD vào đây — chỉ cần hỏi ngắn gọn điều còn vướng mắc.`,
  };
}

export function useAppFlow() {
  const [uxMode, setUxModeState] = useState<UxMode>('fast');
  const [voiceRegion, setVoiceRegionState] = useState<VoiceRegion>('north');
  const [activeView, setActiveView] = useState<AppView>('home');
  const [activeScenarioId, setActiveScenarioId] = useState<DemoScenarioId>('kb0-minh');

  const [selectedProcedure, setSelectedProcedure] = useState<ProcedureTemplate>(() =>
    getProcedureById('hkd-cafe'),
  );
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [ekycFilledFields, setEkycFilledFields] = useState<string[]>([]);
  const [flaggedFieldIds, setFlaggedFieldIds] = useState<string[]>([]);
  const [focusedFieldId, setFocusedFieldId] = useState<string | null>(null);

  const [intentText, setIntentText] = useState(
    'Mình muốn mở quán cà phê nhỏ ở nhà, không biết điền mẫu nào.',
  );
  const [intentReason, setIntentReason] = useState<string | null>(null);
  const [hasClassifiedIntent, setHasClassifiedIntent] = useState(false);

  const [rejectFormat, setRejectFormat] = useState<RejectInputFormat>('image');
  const [rejectText, setRejectText] = useState('');
  const [rejectFileName, setRejectFileName] = useState<string | null>(null);
  const [rejectAnalysis, setRejectAnalysis] = useState<RejectAnalysisResult | null>(null);

  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [assistantMessages, setAssistantMessages] = useState<ChatMessage[]>(() => [
    buildWelcomeMessage(getProcedureById('hkd-cafe')),
  ]);
  const [pendingReadBack, setPendingReadBack] = useState<PendingReadBack | null>(null);
  const [attachments, setAttachments] = useState<PhotoCheckItem[]>(() =>
    buildInitialAttachments(getProcedureById('hkd-cafe')),
  );

  const [pipelineLogs, setPipelineLogs] = useState<PipelineLogEntry[]>([
    createLogEntry({
      api: 'SmartUX',
      action: 'init_adaptive_mode()',
      latencyMs: 12,
      status: 'ok',
      summary: 'Khởi tạo chế độ Nhanh (Fast Mode)',
      payloadPreview: { ux_mode: 'fast', region: 'north', pii_mode: 'zero-pii-assistant' },
    }),
  ]);
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [isEkycOpen, setIsEkycOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingLabel, setProcessingLabel] = useState('');

  const voice = useVoiceSpeech({ uxMode, region: voiceRegion });

  const appendLogs = useCallback((entries: PipelineLogEntry[]) => {
    setPipelineLogs((prev) => [...entries, ...prev]);
  }, []);

  const setUxMode = useCallback(
    (nextMode: UxMode) => {
      setUxModeState(nextMode);
      appendLogs([
        createLogEntry({
          api: 'SmartUX',
          action: 'switch_adaptive_mode()',
          latencyMs: 8,
          status: 'ok',
          summary:
            nextMode === 'voice-first'
              ? 'Bật chế độ Bình dân (chữ ≥20px, nút ≥56px)'
              : 'Bật chế độ Nhanh (gọn gàng)',
          payloadPreview: { ux_mode: nextMode },
        }),
      ]);
    },
    [appendLogs],
  );

  const setVoiceRegion = useCallback(
    (nextRegion: VoiceRegion) => {
      setVoiceRegionState(nextRegion);
      const label =
        nextRegion === 'north' ? 'Bắc' : nextRegion === 'central' ? 'Trung' : 'Nam';
      appendLogs([
        createLogEntry({
          api: 'SmartVoice',
          action: 'set_tts_region()',
          latencyMs: 6,
          status: 'ok',
          summary: `Chọn giọng đọc miền ${label}`,
          payloadPreview: { region: nextRegion, separate_token: 'VNPT_TTS_*' },
        }),
      ]);
    },
    [appendLogs],
  );

  const resetAssistantForProcedure = useCallback((procedure: ProcedureTemplate) => {
    setFocusedFieldId(null);
    setAssistantMessages([buildWelcomeMessage(procedure)]);
  }, []);

  const loadScenario = useCallback(
    (scenarioId: DemoScenarioId) => {
      const scenario = getScenarioById(scenarioId);
      voice.stopSpeaking();
      setActiveScenarioId(scenarioId);
      setUxModeState(scenario.uxMode);
      setVoiceRegionState(scenario.voiceRegion);
      setIsAssistantOpen(false);
      setPendingReadBack(null);
      setEkycFilledFields([]);
      setFlaggedFieldIds([]);
      setRejectAnalysis(null);
      setHasClassifiedIntent(false);
      setIntentReason(null);

      const proc = getProcedureById(
        scenario.matchedProcedureId ??
          (scenario.targetView === 'new-intake' ? 'hkd-cafe' : 'land-merger'),
      );
      setSelectedProcedure(proc);
      setFormValues({});
      setAttachments(buildInitialAttachments(proc));
      resetAssistantForProcedure(proc);

      if (scenario.targetView === 'new-intake') {
        setIntentText(scenario.intentText ?? '');
        setActiveView('new-intake');
      } else {
        setRejectFormat(scenario.rejectFormat ?? 'image');
        setRejectText(scenario.rejectSampleText ?? '');
        setRejectFileName(scenario.rejectFileName ?? null);
        setActiveView('reject-intake');
      }

      appendLogs([
        createLogEntry({
          api: 'SmartUX',
          action: 'load_demo_scenario()',
          latencyMs: 10,
          status: 'ok',
          summary: `Nạp kịch bản ${scenario.shortLabel}`,
          payloadPreview: {
            scenario_id: scenario.id,
            ux_mode: scenario.uxMode,
            region: scenario.voiceRegion,
          },
        }),
      ]);
    },
    [appendLogs, resetAssistantForProcedure, voice],
  );

  const runNewIntentClassification = useCallback(async () => {
    if (!intentText.trim()) return;
    setIsProcessing(true);
    setProcessingLabel('Đang tìm đúng mẫu biểu và sàng lọc giấy tờ...');
    try {
      const res = await classifyNewIntent(intentText);
      setSelectedProcedure(res.procedure);
      setIntentReason(res.reasonPlain);
      setHasClassifiedIntent(true);
      setAttachments(buildInitialAttachments(res.procedure));
      setFlaggedFieldIds([]);
      setRejectAnalysis(null);
      setFormValues({});
      setEkycFilledFields([]);
      resetAssistantForProcedure(res.procedure);
      appendLogs([
        ...res.logs,
        createLogEntry({
          api: 'SmartReader',
          action: 'POST /smartreader/triage-papers',
          latencyMs: 280,
          status: 'ok',
          summary: `Tự sàng lọc ${res.procedure.triageDocs.length} loại giấy tờ (kèm TT 60/2026)`,
          payloadPreview: {
            procedure_id: res.procedure.id,
            docs: res.procedure.triageDocs.map((d) => ({ name: d.name, status: d.status })),
          },
        }),
      ]);
      if (uxMode === 'voice-first') {
        voice.speak(`Đã tìm thấy mẫu: ${res.procedure.shortName}. ${res.reasonPlain}`);
      }
    } finally {
      setIsProcessing(false);
      setProcessingLabel('');
    }
  }, [appendLogs, intentText, resetAssistantForProcedure, uxMode, voice]);

  const runRejectAnalysis = useCallback(async () => {
    if (!rejectText.trim()) return;
    setIsProcessing(true);
    setProcessingLabel(
      rejectFormat === 'text'
        ? 'Đang kiểm tra an toàn và đối chiếu 3 chiều...'
        : 'Đang đọc ảnh/PDF, kiểm tra lừa đảo và đối chiếu 3 chiều...',
    );
    try {
      const res = await analyzeRejectSubmission(rejectFormat, rejectText, activeScenarioId);
      setRejectAnalysis(res.result);
      appendLogs(res.logs);

      if (res.result.isScam) {
        voice.speak(
          'Cảnh báo đỏ! Thông báo này có dấu hiệu giả mạo lừa đảo. Tuyệt đối không chuyển tiền và không bấm link lạ.',
        );
        return;
      }

      if (res.result.matchedProcedureId) {
        const proc = getProcedureById(res.result.matchedProcedureId);
        setSelectedProcedure(proc);
        setAttachments(buildInitialAttachments(proc));
        setFormValues(res.result.prefilledValues ?? {});
        setFlaggedFieldIds(res.result.deltas.map((d) => d.fieldId));
        resetAssistantForProcedure(proc);
        if (uxMode === 'voice-first' && res.result.summaryPlain) {
          voice.speak(res.result.summaryPlain);
        }
      }
    } finally {
      setIsProcessing(false);
      setProcessingLabel('');
    }
  }, [activeScenarioId, appendLogs, rejectFormat, rejectText, resetAssistantForProcedure, uxMode, voice]);

  const openFormFromIntake = useCallback(() => {
    setIsAssistantOpen(false);
    setActiveView('form');
  }, []);

  const updateFieldValue = useCallback((fieldId: string, value: string) => {
    setFormValues((prev) => ({ ...prev, [fieldId]: value }));
    setFlaggedFieldIds((prev) => prev.filter((id) => id !== fieldId));
  }, []);

  const openAssistant = useCallback(() => {
    setIsAssistantOpen(true);
    appendLogs([
      createLogEntry({
        api: 'SmartBot',
        action: 'auto_load_prompt_context()',
        latencyMs: 14,
        status: 'ok',
        summary: `Backend tự nạp prompt cho mẫu "${selectedProcedure.id}" (không gửi PII)`,
        payloadPreview: {
          active_view: activeView,
          form_id: selectedProcedure.id,
          focused_field_id: focusedFieldId,
          flagged_field_ids: flaggedFieldIds,
          pii_included: false,
          user_values_sent: false,
        },
      }),
    ]);
  }, [activeView, appendLogs, flaggedFieldIds, focusedFieldId, selectedProcedure.id]);

  const closeAssistant = useCallback(() => {
    setIsAssistantOpen(false);
  }, []);

  const sendAssistantMessage = useCallback(
    async (question: string) => {
      if (!question.trim()) return;

      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        sender: 'user',
        text: question.trim(),
      };
      setAssistantMessages((prev) => [...prev, userMsg]);

      const res = await askUnifiedAssistant({
        procedure: selectedProcedure,
        activeView,
        focusedFieldId,
        flaggedFieldIds,
        question: question.trim(),
        region: voiceRegion,
      });

      const botMsg: ChatMessage = {
        id: `bot-${Date.now() + 1}`,
        sender: 'assistant',
        text: res.replyText,
        matchedFieldId: res.matchedFieldId,
        matchedFieldLabel: res.matchedFieldLabel,
        citationTitle: res.citationTitle,
        citationQuote: res.citationQuote,
        suggestedValue: res.suggestedValue,
      };
      setAssistantMessages((prev) => [...prev, botMsg]);
      appendLogs([res.log]);
    },
    [activeView, appendLogs, flaggedFieldIds, focusedFieldId, selectedProcedure, voiceRegion],
  );

  const clearAssistantChat = useCallback(() => {
    setAssistantMessages([buildWelcomeMessage(selectedProcedure)]);
  }, [selectedProcedure]);

  const triggerFieldVoiceInput = useCallback(
    (fieldId: string) => {
      const field = selectedProcedure.fields.find((item) => item.id === fieldId);
      if (!field) return;

      voice.startPushToTalk(fieldId, field.mockVoiceTranscript, (transcript) => {
        appendLogs([
          createLogEntry({
            api: 'SmartVoice',
            action: 'POST /smartvoice/stt-batch (MP3 15s)',
            latencyMs: 360,
            status: 'ok',
            summary: `Nghe xong ô "${field.label}": "${transcript}"`,
            payloadPreview: {
              field_id: fieldId,
              transcript,
              region: voiceRegion,
              separate_token: 'VNPT_STT_*',
            },
          }),
        ]);
        setPendingReadBack({
          fieldId,
          fieldLabel: field.label,
          transcript,
        });
        voice.speak(`Tôi nghe được là: ${transcript}. Bác xem đã đúng chưa ạ?`);
      });
    },
    [appendLogs, selectedProcedure, voice, voiceRegion],
  );

  const confirmReadBack = useCallback(() => {
    if (!pendingReadBack) return;
    updateFieldValue(pendingReadBack.fieldId, pendingReadBack.transcript);
    setPendingReadBack(null);
    voice.stopSpeaking();
  }, [pendingReadBack, updateFieldValue, voice]);

  const retryReadBack = useCallback(() => {
    if (!pendingReadBack) return;
    const fieldId = pendingReadBack.fieldId;
    setPendingReadBack(null);
    triggerFieldVoiceInput(fieldId);
  }, [pendingReadBack, triggerFieldVoiceInput]);

  const applyEkycProfile = useCallback(
    (profile: EkycProfile) => {
      const filled: string[] = [];
      const nextValues: Record<string, string> = {};

      selectedProcedure.fields.forEach((field) => {
        if (!field.ekycKey) return;
        const val = profile[field.ekycKey];
        if (val) {
          nextValues[field.id] = val;
          filled.push(field.id);
        }
      });

      setFormValues((prev) => ({ ...prev, ...nextValues }));
      setEkycFilledFields(filled);
      setFlaggedFieldIds((prev) => prev.filter((id) => !filled.includes(id)));
      setIsEkycOpen(false);

      appendLogs([
        createLogEntry({
          api: 'VNPT eKYC',
          action: 'POST /ekyc/add-file + ocr-id + liveness-2d',
          latencyMs: 520,
          status: 'ok',
          summary: `Quét CCCD thành công (${profile.faceMatchScore}% khớp) — tự điền ${filled.length} ô`,
          payloadPreview: {
            token_level: '2/3',
            file_hash: profile.fileHash,
            ttl_days: profile.hashTtlDays,
            liveness_2d: profile.livenessStatus,
            filled_fields: filled,
          },
        }),
      ]);
    },
    [appendLogs, selectedProcedure],
  );

  const runPhotoCheck = useCallback(
    async (attachmentId: string, mode: 'pass' | 'fail', fileName?: string) => {
      const target = attachments.find((item) => item.id === attachmentId);
      if (!target) return;
      const res = await simulatePhotoPreCheck(target, mode, fileName);
      setAttachments((prev) =>
        prev.map((item) => (item.id === attachmentId ? res.updated : item)),
      );
      appendLogs([res.log]);
      if (mode === 'fail' && res.updated.feedback) {
        voice.speak(res.updated.feedback);
      }
    },
    [appendLogs, attachments, voice],
  );

  const activeScenario = getScenarioById(activeScenarioId);

  return {
    uxMode,
    setUxMode,
    voiceRegion,
    setVoiceRegion,
    activeView,
    setActiveView,
    activeScenarioId,
    activeScenario,
    loadScenario,
    selectedProcedure,
    formValues,
    updateFieldValue,
    ekycFilledFields,
    flaggedFieldIds,
    focusedFieldId,
    setFocusedFieldId,
    intentText,
    setIntentText,
    intentReason,
    hasClassifiedIntent,
    runNewIntentClassification,
    rejectFormat,
    setRejectFormat,
    rejectText,
    setRejectText,
    rejectFileName,
    setRejectFileName,
    rejectAnalysis,
    runRejectAnalysis,
    openFormFromIntake,
    isAssistantOpen,
    openAssistant,
    closeAssistant,
    assistantMessages,
    sendAssistantMessage,
    clearAssistantChat,
    pendingReadBack,
    confirmReadBack,
    retryReadBack,
    triggerFieldVoiceInput,
    attachments,
    runPhotoCheck,
    pipelineLogs,
    isInspectorOpen,
    setIsInspectorOpen,
    isEkycOpen,
    setIsEkycOpen,
    applyEkycProfile,
    isProcessing,
    processingLabel,
    voice,
  };
}
