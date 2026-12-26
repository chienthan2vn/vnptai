export type UxMode = 'fast' | 'voice-first';

export type VoiceRegion = 'north' | 'central' | 'south';

export type AppView = 'home' | 'new-intake' | 'reject-intake' | 'form' | 'review-export';

export type DemoScenarioId = 'kb0-minh' | 'kb1-hung' | 'kb2-hoa' | 'kb3-tu';

export type RejectInputFormat = 'image' | 'text' | 'pdf';

export type TrafficLightLevel = 'red' | 'yellow' | 'green';

export type EkycKey = 'fullName' | 'idNumber' | 'dob' | 'address';

export interface FieldHelpSpec {
  plainExplanation: string;
  example: string;
  suggestedValue: string;
  citationTitle: string;
  citationQuote: string;
  followUpChips: string[];
}

export interface FormFieldSpec {
  id: string;
  label: string;
  officialTerm: string;
  section: string;
  type: 'text' | 'textarea' | 'date' | 'select';
  options?: string[];
  required: boolean;
  placeholder: string;
  ekycKey?: EkycKey;
  mockVoiceTranscript: string;
  help: FieldHelpSpec;
}

export interface AttachmentSpec {
  id: string;
  name: string;
  required: boolean;
  note: string;
  exemptByTt60?: boolean;
  exemptReason?: string;
}

export interface TriageDocItem {
  id: string;
  name: string;
  status: 'ready' | 'exempt' | 'missing' | 'warning';
  detail: string;
  citation?: string;
}

export interface ProcedureTemplate {
  id: string;
  code: string;
  title: string;
  shortName: string;
  decreeHeader: string;
  recipientLine: string;
  category: string;
  plainSummary: string;
  tt60ExemptItems: string[];
  fields: FormFieldSpec[];
  defaultAttachments: AttachmentSpec[];
  triageDocs: TriageDocItem[];
}

export interface EkycProfile {
  fullName: string;
  idNumber: string;
  dob: string;
  address: string;
  issuePlace: string;
  faceMatchScore: number;
  livenessStatus: 'pass';
  fileHash: string;
  hashTtlDays: number;
}

export interface DemoScenario {
  id: DemoScenarioId;
  shortLabel: string;
  personaName: string;
  personaAge: string;
  personaRole: string;
  uxMode: UxMode;
  voiceRegion: VoiceRegion;
  targetView: 'new-intake' | 'reject-intake';
  intentText?: string;
  rejectFormat?: RejectInputFormat;
  rejectSampleText?: string;
  rejectFileName?: string;
  matchedProcedureId?: string;
  ekycProfile: EkycProfile;
  summary: string;
}

export interface DeltaIssue {
  fieldId: string;
  fieldLabel: string;
  rejectQuote: string;
  regulationCitation: string;
  previousValue: string;
  fixInstruction: string;
}

export interface Tt60ExemptionNotice {
  paperName: string;
  legalBasis: string;
  explanation: string;
}

export interface RejectAnalysisResult {
  isScam: boolean;
  scamFlags: string[];
  scamAdvice?: string;
  deadlineDaysLeft?: number;
  deadlineDateLabel?: string;
  trafficLight?: TrafficLightLevel;
  matchedProcedureId?: string;
  tt60ExemptNotice?: Tt60ExemptionNotice;
  summaryPlain?: string;
  deltas: DeltaIssue[];
  prefilledValues?: Record<string, string>;
  originalDocumentText: string;
}

export interface PhotoCheckItem {
  id: string;
  name: string;
  required: boolean;
  note: string;
  exemptByTt60?: boolean;
  exemptReason?: string;
  status: 'pending' | 'failed' | 'passed';
  confidence?: number;
  originalSizeMb?: number;
  compressedSizeKb?: number;
  feedback?: string;
  fileName?: string;
}

export interface PipelineLogEntry {
  id: string;
  timestamp: string;
  api: 'SmartReader' | 'SmartBot' | 'SmartVoice' | 'VNPT eKYC' | 'SmartUX' | 'RulesEngine';
  action: string;
  latencyMs: number;
  status: 'ok' | 'warning' | 'blocked';
  summary: string;
  payloadPreview: Record<string, unknown>;
}

export interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  matchedFieldId?: string;
  matchedFieldLabel?: string;
  citationTitle?: string;
  citationQuote?: string;
  suggestedValue?: string;
}

export interface PendingReadBack {
  fieldId: string;
  fieldLabel: string;
  transcript: string;
}
