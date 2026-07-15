export type MedicationStatus = 'pending' | 'taken' | 'missed';

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  time: string;
  status: MedicationStatus;
  voiceReminder: boolean;
  notificationId?: string;
}

export interface NewMedication {
  name: string;
  dosage: string;
  time: string;
  voiceReminder: boolean;
}

export type TabId = 'home' | 'medications' | 'add' | 'profile' | 'settings';
