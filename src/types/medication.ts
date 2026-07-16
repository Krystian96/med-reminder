export type MedicationStatus = 'pending' | 'taken' | 'missed';

export interface Medication {
  id: number;
  name: string;
  dosage: string;
  time: string;
  status: MedicationStatus;
  voiceReminder: boolean;
  notificationId?: string;
  quantity?: number;
  doseQuantity?: number;
  active: boolean;
}

export interface NewMedication {
  name: string;
  dosage: string;
  time: string;
  voiceReminder: boolean;
  quantity?: number; 
  doseQuantity?: number;
}

export type TabId = 'home' | 'medications' | 'add' | 'profile' | 'settings';
