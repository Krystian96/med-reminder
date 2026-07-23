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
import { getProfile, loadMedications, loadProfile, saveMedications, saveProfile } from './src/services/storage';
import { checkWelcomeShown, saveWelcomeShown } from './src/services/storage';
import { WelcomeScreen } from './src/screens/WelcomeScreen';
import { CreateProfileScreen } from './src/screens/CreateProfileScreen';
import { Userprofil, SavedProfile } from './src/types/userprofil';
import { CreatePinScreen } from './src/screens/PinSetUpScreen';
import { SucessScreen } from './src/screens/SucessScreem';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [medications, setMedications] = useState<Medication[]>([]);
  const [showWelcome, setShowWelcome] = useState(false);
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState<SavedProfile | null>(null);
  const [setupState, setSetUpState] = useState<'profile' | 'pin' | null>(null);
  const [tempProfile, setTempProfile] = useState<Userprofil | null>(null);
  const [showProfileCreated, setShowProfileCreated] = useState(false);

  useEffect(() => {

    async function loadData() {
      const saved = await loadMedications();

      if (saved) {
        setMedications(saved);
      } else {
        setMedications(mockMedications);
        await saveMedications(mockMedications);
      }
    }
    loadData();
    requestNotificationPermissions();
    const subscription =
      Notifications.addNotificationReceivedListener(
        (notification) => {
          const data = notification.request.content.data;


          if (
            data?.voiceReminder &&
            data.name &&
            data.dosage &&
            data.time
          ) {

            speakReminder({
              name: String(data.name),
              dosage: String(data.dosage),
              time: String(data.time),
            });

          }

        }
      );


    return () => subscription.remove();


  }, []);

  useEffect(() => {
    async function start() {
      //AsyncStorage.clear(); //funkcja do testów
      const savedProfile = await getProfile();
      const seen = await checkWelcomeShown();
      if (!seen) {
        // pierwszy start aplikacji
        setShowWelcome(true);
      }
      else if (!savedProfile) {
        
        // welcome był, ale profil nie istnieje
        setSetUpState('profile');
      }
      else {
        // użytkownik już istnieje
        setProfile(savedProfile);
      }
      setLoading(false);
    }
    start();
  }, []);

  const handleMarkTaken = (id: number) => {
    setMedications((prev) =>
      prev.map((med) => {

        if (med.id !== id) {
          return med;
        }

        const currentQuantity = med.quantity ?? 0;
        const DoseQuantity = med.doseQuantity ?? 1;
        return {
          ...med,
          status: 'taken' as const,
          quantity: Math.max(0, currentQuantity - DoseQuantity, 0
          ),
        };

      }
      )
    );
  };

  useEffect(() => {
    if (medications.length > 0) {
      saveMedications(medications);
    }
  }, [medications]);

  const handleAddStock = (id: number, amount: number) => {
    setMedications((prev) =>
      prev.map((med) =>
        med.id === id
          ? { ...med, quantity: (med.quantity || 0) + amount }
          : med
      )
    );
  };
  const handleEditMedication = (updatedMed: Medication) => {
    setMedications((prev) =>
      prev.map((med) => (med.id === updatedMed.id ? updatedMed : med))
    );
  };
  const handleDeleteMedication = (id: number) => {
    Alert.alert(
      'Usuń lek',
      'Czy na pewno chcesz usunąć ten lek?',
      [
        { text: 'Anuluj', style: 'cancel' },
        {
          text: 'Usuń',
          style: 'destructive',
          onPress: () => {
            setMedications((prev) => prev.filter((med) => med.id !== id));
          },
        },
      ]
    );
  }

  const handleAddMedication = async (newMed: NewMedication) => {
    const medication: Medication = {
      id: Date.now(),
      ...newMed,
      status: 'pending',
      active: true,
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
  const handleWelcomeComplete = async () => {
    await saveWelcomeShown();
    setShowWelcome(false);
    setSetUpState('profile');
  }

  if (loading) {
    return null;
  }


  if (showWelcome) {

    return (
      <WelcomeScreen
        onStart={handleWelcomeComplete}
      />
    );
  }

  if (setupState === 'profile') {

    return (
      <CreateProfileScreen
        onNext={(profile) => {
          setTempProfile(profile);
          setSetUpState('pin');
        }}
      />
    );
  }


  if (setupState === 'pin') {

    return (
      <CreatePinScreen
        profile={tempProfile}
        onFinish={async (pin) => {

          if (!tempProfile) {
            return;
          }

          const completeProfile = {
            profile: tempProfile,
            pin,
            biometricEnabled: false
          };

          await saveProfile(completeProfile);

          setProfile(completeProfile);
          setTempProfile(null);
          setSetUpState(null);
          setShowProfileCreated(true);

        }}
      />
    );
  }
  if (showProfileCreated && profile) {
  return (
    <SucessScreen
      name={profile.profile.name}
      onContinue={() => setShowProfileCreated(false)}
    />
  );
}
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.container}>
        {activeTab === 'home' && (
          <HomeScreen medications={medications} onMarkTaken={handleMarkTaken} onAddStock={handleAddStock} onEdit={handleEditMedication} onDelete={handleDeleteMedication} />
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
