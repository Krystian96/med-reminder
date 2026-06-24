import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { Medication } from '../types/medication';
import { buildReminderMessage } from './voice';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function requestNotificationPermissions(): Promise<boolean> {
  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === 'granted') return true;

  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

export async function scheduleMedicationReminder(medication: Medication): Promise<string | undefined> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('medications', {
      name: 'Przypomnienia o lekach',
      importance: Notifications.AndroidImportance.HIGH,
      sound: 'default',
    });
  }

  const granted = await requestNotificationPermissions();
  if (!granted) return undefined;

  const [hours, minutes] = medication.time.split(':').map(Number);

  return Notifications.scheduleNotificationAsync({
    content: {
      title: 'MedReminder — czas na lek',
      body: buildReminderMessage(medication),
      data: {
        medicationId: medication.id,
        voiceReminder: medication.voiceReminder,
        name: medication.name,
        dosage: medication.dosage,
        time: medication.time,
      },
      sound: true,
    },
    trigger: {
      hour: hours,
      minute: minutes,
      repeats: true,
    },
  });
}

export async function cancelMedicationReminder(notificationId?: string): Promise<void> {
  if (notificationId) {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  }
}
