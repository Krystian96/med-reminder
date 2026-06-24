import { Medication } from '../types/medication';

export const mockMedications: Medication[] = [
  {
    id: '1',
    name: 'Aspiryna',
    dosage: '100 mg',
    time: '08:00',
    status: 'taken',
    voiceReminder: true,
  },
  {
    id: '2',
    name: 'Metformina',
    dosage: '500 mg',
    time: '12:00',
    status: 'pending',
    voiceReminder: true,
  },
  {
    id: '3',
    name: 'Witamina D3',
    dosage: '2000 IU',
    time: '20:00',
    status: 'pending',
    voiceReminder: false,
  },
];
