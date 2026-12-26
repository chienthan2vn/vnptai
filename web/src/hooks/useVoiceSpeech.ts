import { useCallback, useEffect, useRef, useState } from 'react';
import type { UxMode, VoiceRegion } from '../types/domain';

interface SpeechOptions {
  uxMode: UxMode;
  region: VoiceRegion;
}

export function useVoiceSpeech({ uxMode, region }: SpeechOptions) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingText, setSpeakingText] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingFieldId, setRecordingFieldId] = useState<string | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);
  const recordTimerRef = useRef<number | null>(null);

  const stopSpeaking = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setSpeakingText(null);
  }, []);

  const speak = useCallback(
    (text: string) => {
      stopSpeaking();
      const cleaned = text.trim();
      if (!cleaned) return;

      setIsSpeaking(true);
      setSpeakingText(cleaned);

      const canUseBrowserTts =
        typeof window !== 'undefined' &&
        'speechSynthesis' in window &&
        typeof SpeechSynthesisUtterance !== 'undefined';

      if (!canUseBrowserTts) {
        fallbackTimerRef.current = window.setTimeout(() => {
          setIsSpeaking(false);
          setSpeakingText(null);
        }, 3200);
        return;
      }

      const voices = window.speechSynthesis.getVoices();
      const viVoice = voices.find((voice) => voice.lang.toLowerCase().startsWith('vi'));

      if (!viVoice) {
        fallbackTimerRef.current = window.setTimeout(() => {
          setIsSpeaking(false);
          setSpeakingText(null);
        }, 3200);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = 'vi-VN';
      utterance.voice = viVoice;
      const baseRate = uxMode === 'voice-first' ? 0.88 : 1.0;
      const regionPitch = region === 'central' ? 0.96 : region === 'south' ? 1.04 : 1.0;
      utterance.rate = baseRate;
      utterance.pitch = regionPitch;
      utterance.onend = () => {
        setIsSpeaking(false);
        setSpeakingText(null);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setSpeakingText(null);
      };

      window.speechSynthesis.speak(utterance);
    },
    [region, stopSpeaking, uxMode],
  );

  const startPushToTalk = useCallback(
    (fieldId: string, mockTranscript: string, onResult: (transcript: string) => void) => {
      if (recordTimerRef.current !== null) {
        window.clearTimeout(recordTimerRef.current);
      }
      stopSpeaking();
      setIsRecording(true);
      setRecordingFieldId(fieldId);

      recordTimerRef.current = window.setTimeout(() => {
        setIsRecording(false);
        setRecordingFieldId(null);
        onResult(mockTranscript);
      }, 1350);
    },
    [stopSpeaking],
  );

  useEffect(() => {
    return () => {
      stopSpeaking();
      if (recordTimerRef.current !== null) {
        window.clearTimeout(recordTimerRef.current);
      }
    };
  }, [stopSpeaking]);

  return {
    isSpeaking,
    speakingText,
    isRecording,
    recordingFieldId,
    speak,
    stopSpeaking,
    startPushToTalk,
  };
}
