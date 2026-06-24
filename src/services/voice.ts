import * as Speech from 'expo-speech';
import { Medication } from '../types/medication';

export function buildReminderMessage(medication: Pick<Medication, 'name' | 'dosage' | 'time'>): string {
  return `Hej! Nie zapomnij przyjąć ${medication.name}, dawka ${medication.dosage}. Zaplanowana godzina to ${medication.time}.`;
}

export function speakReminder(medication: Pick<Medication, 'name' | 'dosage' | 'time'>): void {
  Speech.stop();
  Speech.speak(buildReminderMessage(medication), {
    language: 'pl-PL',
    pitch: 1,
    rate: 0.9,
  });
}
