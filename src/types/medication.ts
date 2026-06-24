export type MedicationStatus = 'pending' | 'taken' | 'missed';

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  time: string;
  status: MedicationStatus;
  voiceReminder: boolean;
  notificationId?: string;
  quantity?: number; // Nowa właściwość dla ilości leku
}

export interface NewMedication {
  name: string;
  dosage: string;
  time: string;
  voiceReminder: boolean;
  quantity?: number; // Nowa właściwość dla ilości leku
}


export type TabId = 'home' | 'medications' | 'add' | 'history';
