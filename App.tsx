import { useEffect, useState } from 'react';
import { Alert, SafeAreaView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Notifications from 'expo-notifications';
import { TabBar } from './src/components/TabBar';
import { mockMedications } from './src/data/mockMedications';
import { HomeScreen } from './src/screens/HomeScreen';
import { MedicationsScreen } from './src/screens/MedicationsScreen';
import { AddMedicationScreen } from './src/screens/AddMedicationScreen';
import { requestNotificationPermissions, scheduleMedicationReminder } from './src/services/notifications';
import { speakReminder } from './src/services/voice';
import { Medication, NewMedication, TabId } from './src/types/medication';
import { colors } from './src/theme/colors';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [medications, setMedications] = useState<Medication[]>(mockMedications);

  useEffect(() => {
    requestNotificationPermissions();

    const subscription = Notifications.addNotificationReceivedListener((notification) => {
      const data = notification.request.content.data;
      if (data?.voiceReminder && data.name && data.dosage && data.time) {
        speakReminder({
          name: String(data.name),
          dosage: String(data.dosage),
          time: String(data.time),
        });
      }
    });

    return () => subscription.remove();
  }, []);

  const handleMarkTaken = (id: string) => {
    setMedications((prev) =>
      prev.map((med) => (med.id === id ? { ...med, status: 'taken' as const } : med)),
    );
  };

  const handleAddMedication = async (newMed: NewMedication) => {
    const medication: Medication = {
      id: Date.now().toString(),
      ...newMed,
      status: 'pending',
    };

    const notificationId = await scheduleMedicationReminder(medication);
    const saved = { ...medication, notificationId };

    setMedications((prev) => [...prev, saved]);
    setActiveTab('home');

    if (!notificationId) {
      Alert.alert(
        'Lek dodany',
        'Lek zapisany, ale brak uprawnień do powiadomień. Włącz je w ustawieniach telefonu.',
      );
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.container}>
        {activeTab === 'home' && (
          <HomeScreen medications={medications} onMarkTaken={handleMarkTaken} />
        )}
        {activeTab === 'medications' && (
          <MedicationsScreen medications={medications} />
        )}
        {activeTab === 'add' && <AddMedicationScreen onAdd={handleAddMedication} />}
        <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.primaryDark,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
