import { VolumeX } from 'lucide-react';
import { UnifiedAssistantDrawer } from './components/assistant/UnifiedAssistantDrawer';
import { ReviewExportView } from './components/export/ReviewExportView';
import { EkycMockModal } from './components/form/EkycMockModal';
import { InteractiveFormView } from './components/form/InteractiveFormView';
import { HomeView } from './components/home/HomeView';
import { NewIntakeView } from './components/intake/NewIntakeView';
import { PipelineInspectorDrawer } from './components/layout/PipelineInspectorDrawer';
import { ProgressStepper } from './components/layout/ProgressStepper';
import { TopHeader } from './components/layout/TopHeader';
import { RejectIntakeView } from './components/reject/RejectIntakeView';
import { useAppFlow } from './hooks/useAppFlow';

export default function App() {
  const flow = useAppFlow();
  const isRejectFlow =
    flow.activeView === 'reject-intake' ||
    Boolean(flow.rejectAnalysis && !flow.rejectAnalysis.isScam);

  return (
    <div
      data-ux-mode={flow.uxMode}
      className="app-shell flex min-h-screen flex-col bg-[var(--surface)] text-[var(--ink-primary)]"
    >
      <TopHeader
        uxMode={flow.uxMode}
        onUxModeChange={flow.setUxMode}
        activeScenarioId={flow.activeScenarioId}
        onSelectScenario={flow.loadScenario}
        logCount={flow.pipelineLogs.length}
        onToggleInspector={() => flow.setIsInspectorOpen((prev) => !prev)}
        onGoHome={() => flow.setActiveView('home')}
      />

      {flow.voice.isSpeaking && (
        <div
          role="status"
          className="no-print border-b border-[var(--voice-active)] bg-[var(--voice-active-soft)] px-4 py-2"
        >
          <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-2 text-[0.86em]">
            <p className="voice-pulse font-semibold text-[var(--voice-active)]">
              Đang đọc ({flow.voiceRegion}):{' '}
              <span className="font-normal text-[var(--ink-primary)]">
                {flow.voice.speakingText?.slice(0, 110)}
              </span>
            </p>
            <button
              type="button"
              onClick={flow.voice.stopSpeaking}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--voice-active)] bg-white px-2.5 py-1 font-semibold text-[var(--voice-active)]"
            >
              <VolumeX className="h-4 w-4" aria-hidden="true" />
              Dừng
            </button>
          </div>
        </div>
      )}

      <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-6 pb-24 md:px-6">
        {flow.activeView !== 'home' && (
          <ProgressStepper
            activeView={flow.activeView}
            isRejectFlow={isRejectFlow}
            onNavigate={flow.setActiveView}
          />
        )}

        {flow.activeView === 'home' && (
          <HomeView
            uxMode={flow.uxMode}
            onStartNew={() => flow.setActiveView('new-intake')}
            onStartReject={() => flow.setActiveView('reject-intake')}
            onLoadScenario={flow.loadScenario}
            onSpeak={flow.voice.speak}
          />
        )}

        {flow.activeView === 'new-intake' && (
          <NewIntakeView
            intentText={flow.intentText}
            onIntentTextChange={flow.setIntentText}
            onClassify={() => {
              void flow.runNewIntentClassification();
            }}
            isProcessing={flow.isProcessing}
            processingLabel={flow.processingLabel}
            hasClassified={flow.hasClassifiedIntent}
            matchedProcedure={flow.selectedProcedure}
            intentReason={flow.intentReason}
            onOpenForm={flow.openFormFromIntake}
            isRecording={flow.voice.isRecording && flow.voice.recordingFieldId === 'intent-main'}
            onVoiceIntent={() =>
              flow.voice.startPushToTalk(
                'intent-main',
                'Mình muốn mở quán cà phê nhỏ ở nhà, không biết điền mẫu nào.',
                (transcript) => flow.setIntentText(transcript),
              )
            }
          />
        )}

        {flow.activeView === 'reject-intake' && (
          <RejectIntakeView
            format={flow.rejectFormat}
            onFormatChange={flow.setRejectFormat}
            text={flow.rejectText}
            onTextChange={flow.setRejectText}
            fileName={flow.rejectFileName}
            onFileSelect={flow.setRejectFileName}
            onAnalyze={() => {
              void flow.runRejectAnalysis();
            }}
            isProcessing={flow.isProcessing}
            processingLabel={flow.processingLabel}
            analysis={flow.rejectAnalysis}
            onOpenForm={flow.openFormFromIntake}
            onSpeak={flow.voice.speak}
            onQuickPreset={flow.loadScenario}
          />
        )}

        {flow.activeView === 'form' && (
          <InteractiveFormView
            uxMode={flow.uxMode}
            procedure={flow.selectedProcedure}
            values={flow.formValues}
            onFieldChange={flow.updateFieldValue}
            ekycFilledFields={flow.ekycFilledFields}
            flaggedFieldIds={flow.flaggedFieldIds}
            focusedFieldId={flow.focusedFieldId}
            onFocusField={flow.setFocusedFieldId}
            onOpenEkyc={() => flow.setIsEkycOpen(true)}
            onVoiceInput={flow.triggerFieldVoiceInput}
            isRecording={flow.voice.isRecording}
            recordingFieldId={flow.voice.recordingFieldId}
            pendingReadBack={flow.pendingReadBack}
            onConfirmReadBack={flow.confirmReadBack}
            onRetryReadBack={flow.retryReadBack}
            onNextExport={() => flow.setActiveView('review-export')}
          />
        )}

        {flow.activeView === 'review-export' && (
          <ReviewExportView
            procedure={flow.selectedProcedure}
            values={flow.formValues}
            attachments={flow.attachments}
            rejectAnalysis={flow.rejectAnalysis}
            onRunPhotoCheck={(attachmentId, mode, fileName) => {
              void flow.runPhotoCheck(attachmentId, mode, fileName);
            }}
          />
        )}
      </main>

      <UnifiedAssistantDrawer
        isOpen={flow.isAssistantOpen}
        onOpen={flow.openAssistant}
        onClose={flow.closeAssistant}
        procedure={flow.selectedProcedure}
        activeView={flow.activeView}
        focusedFieldId={flow.focusedFieldId}
        flaggedFieldIds={flow.flaggedFieldIds}
        messages={flow.assistantMessages}
        onSend={(question) => {
          void flow.sendAssistantMessage(question);
        }}
        onClear={flow.clearAssistantChat}
        onApplySuggestedValue={flow.updateFieldValue}
        voiceRegion={flow.voiceRegion}
        onRegionChange={flow.setVoiceRegion}
        onSpeak={flow.voice.speak}
        isRecording={flow.voice.isRecording && flow.voice.recordingFieldId === 'assistant-input'}
        onVoiceQuestion={() =>
          flow.voice.startPushToTalk(
            'assistant-input',
            'Mở quán cà phê ghi mã ngành số mấy?',
            (transcript) => {
              void flow.sendAssistantMessage(transcript);
            },
          )
        }
      />

      <PipelineInspectorDrawer
        isOpen={flow.isInspectorOpen}
        onClose={() => flow.setIsInspectorOpen(false)}
        logs={flow.pipelineLogs}
      />

      <EkycMockModal
        isOpen={flow.isEkycOpen}
        profile={flow.activeScenario.ekycProfile}
        personaName={flow.activeScenario.personaName}
        onClose={() => flow.setIsEkycOpen(false)}
        onConfirmApply={flow.applyEkycProfile}
      />
    </div>
  );
}
