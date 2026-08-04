import { useEffect, useState } from 'react';
import { Alert, SafeAreaView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Notifications from 'expo-notifications';
import { TabBar } from './src/components/TabBar';
import { mockMedications } from './src/data/mockMedications';
import { HomeScreen } from './src/screens/HomeScreen';
import { MedicationsScreen } from './src/screens/MedicationsScreen';
import { AddMedicationScreen } from './src/screens/AddMedicationScreen';
import { WelcomeScreen } from './src/screens/WelcomeScreen';
import { CreateProfileScreen } from './src/screens/Profil/CreateProfileScreen';
import { CreatePinScreen } from './src/screens/PIN/PinSetUpScreen';
import { ProfileScreen } from './src/screens/Profil/ProfilScreen';
import { EditProfileScreen } from './src/screens/Profil/EditProfil Screen';
import { ChangePinScreen } from './src/screens/PIN/ChangePinScreen';
import { SucessScreen } from './src/screens/SucessScreem';
import { ForgotPinScreen } from './src/screens/PIN/ForgotPinScreen';
import { requestNotificationPermissions, scheduleMedicationReminder } from './src/services/notifications';
import { speakReminder } from './src/services/voice';
import { getProfile, loadMedications, saveMedications, saveProfile, checkWelcomeShown, saveWelcomeShown } from './src/services/storage';
import { Medication, NewMedication, TabId } from './src/types/medication';
import { Userprofil } from './src/types/userprofil';
import { colors } from './src/theme/colors';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [medications, setMedications] = useState<Medication[]>([]);
  const [profile, setProfile] = useState<Userprofil | null>(null);
  const [tempProfile, setTempProfile] = useState<Userprofil | null>(null);
  const [loading, setLoading] = useState(true);
  const [showWelcome, setShowWelcome] = useState(false);
  const [setupState, setSetupState] = useState<'profile' | 'pin' | null>(null);
  const [showProfileCreated, setShowProfileCreated] = useState(false);
  const [profileEdit, setProfileEdit] = useState(false);
  const [changePin, setChangePin] = useState(false);
  const [forgotPin, setForgotPin] = useState(false);

  useEffect(() => {
    async function startApp() {
      const savedMeds =
        await loadMedications();
      if (savedMeds) {
        setMedications(savedMeds);
      } else {
        setMedications(mockMedications);
        await saveMedications(
          mockMedications
        );
      }

      const savedProfile =
        await getProfile();
      const welcome =
        await checkWelcomeShown();
      if (!welcome) {
        setShowWelcome(true);
      } else if (!savedProfile) {
        setSetupState('profile');
      } else {
        setProfile(savedProfile);
      }
      setLoading(false);
    }
    startApp();
    requestNotificationPermissions();

    const subscription =
      Notifications
        .addNotificationReceivedListener(
          notification => {

            const data =
              notification.request.content.data;

            if (
              data?.voiceReminder &&
              data.name &&
              data.dosage &&
              data.time
            ) {

              speakReminder({
                name: String(data.name),
                dosage: String(data.dosage),
                time: String(data.time)
              });
            }
          }
        );
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    if (medications.length) {
      saveMedications(medications);
    }
  }, [medications]);
  const handleWelcomeComplete = async () => {
    await saveWelcomeShown();
    setShowWelcome(false);
    setSetupState('profile');
  }

  if (loading) {
    return null;
  }

  if (setupState === 'profile') {

    return (
      <CreateProfileScreen
        onNext={(profile) => {
          setTempProfile(profile);
          setSetupState('pin');
        }}
      />
    );
  }

  const handleMarkTaken =
    (id: number) => {
      setMedications(prev =>
        prev.map(med => {
          if (med.id !== id)
            return med;
          const amount =
            med.doseQuantity ?? 1;
          return {
            ...med,
            status: 'taken',
            quantity:
              Math.max(
                0,
                (med.quantity ?? 0) - amount
              )
          };
        })
      );
    };

  const handleAddStock =
    (id: number, amount: number) => {
      setMedications(prev =>
        prev.map(med =>
          med.id === id
            ?
            {
              ...med,
              quantity:
                (med.quantity ?? 0) + amount
            }
            :
            med
        )
      );
    };

  const handleAddMedication = async (newMed: NewMedication) => {
    const medication: Medication = {
      id: Date.now(),
      ...newMed,
      status: 'pending',
      active: true,
    };
    const notificationId = await scheduleMedicationReminder(medication);
    const saved = {
      ...medication,
      notificationId,
    };

    setMedications(prev => [...prev, saved]);
    setActiveTab('home');
  }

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

  const handleAvatarChange = async (avatar: string) => {
    if (!profile) return;
    const updatedProfile: Userprofil = {
      ...profile,
      avatar,
    };
    setProfile(updatedProfile);
    await saveProfile(updatedProfile);
  };
  const handleSaveProfile = async (updatedProfile: Userprofil) => {
    setProfile(updatedProfile);
    await saveProfile(updatedProfile);
    Alert.alert(
      'Sukces',
      'Dane profilu zostały zmienione'
    );
    setProfileEdit(false);
  };

  const handleEditProfile = () => {
    setProfileEdit(true);
  };

  const handleChangePin = () => {
    setChangePin(true);
  };

  const handleSavePin = async (updatedProfile: Userprofil) => {
    setProfile(updatedProfile);
    await saveProfile(updatedProfile);

    Alert.alert(
      'Sukces',
      'PIN został zmieniony.'
    );

    setChangePin(false);
  };

  const handleForgotPinSuccess = async (newPin: string) => {
    if (!profile) return;

    const updatedProfile = {
      ...profile,
      pin: newPin,
    };

    setProfile(updatedProfile);
    await saveProfile(updatedProfile);

    setForgotPin(false);
    setChangePin(false);

    Alert.alert(
      'Sukces',
      'PIN został zmieniony.'
    );
  };

  const handleForgotPin = async () => {

    if (!profile?.email) {
      Alert.alert(
        'Brak email',
        'Profil nie posiada adresu email'
      );
      return;
    }

    const code =
      Math.floor(
        1000 + Math.random() * 9000
      ).toString();

    await AsyncStorage.setItem(
      'pinRecovery',
      JSON.stringify({
        code,
        expires: Date.now() + 30000,

      })
    );

    Alert.alert(
      'Kod odzyskiwania',
      `Kod dla ${profile.email}\n\n${code}\n\nKod ważny 30 sekund`
    );

    setForgotPin(true);
  };

  // zmiana PIN
  if (changePin && profile) {
    return (
      <ChangePinScreen
        profile={profile}
        onSave={handleSavePin}
      />
    );
  }

  if (forgotPin && profile) {

    return (
      <ForgotPinScreen
        profile={profile}
        onSuccess={handleForgotPinSuccess}
      />
    );
  }


  // ekran powitalny
  if (showWelcome) {
    return (
      <WelcomeScreen
        onStart={handleWelcomeComplete}
      />
    );
  }

  // ustawianie PIN
  if (setupState === 'pin') {
    return (
      <CreatePinScreen
        profile={tempProfile}
        onFinish={async (pin) => {
          if (!tempProfile) {
            return;
          }
          const completeProfile: Userprofil = {
            ...tempProfile,
            pin,
            biometricEnabled: false,
          };
          await saveProfile(
            completeProfile
          );
          setProfile(
            completeProfile
          );
          setTempProfile(null);
          setSetupState(null);
          setShowProfileCreated(true);
        }}
      />
    );
  }

  // ekran po utworzeniu konta
  if (
    showProfileCreated &&
    profile
  ) {

    return (
      <SucessScreen
        name={profile.name}
        onContinue={() => {
          setShowProfileCreated(false);
        }}
      />
    );
  }

  // edycja profilu
  if (
    profileEdit &&
    profile
  ) {
    return (
      <EditProfileScreen
        profile={profile}
        onSave={handleSaveProfile}
      />
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.container}>

        {
          activeTab === 'home' && (
            <HomeScreen
              medications={medications}
              onMarkTaken={handleMarkTaken}
              onAddStock={handleAddStock}
              onEdit={handleEditMedication}
              onDelete={handleDeleteMedication}
            />
          )
        }

        {
          activeTab === 'medications' && (
            <MedicationsScreen
              medications={medications}
            />
          )
        }

        {
          activeTab === 'add' && (
            <AddMedicationScreen
              onAdd={handleAddMedication}
            />
          )
        }

        {
          activeTab === 'profile' && profile && (
            <ProfileScreen
              profile={profile}
              onAvatarChange={handleAvatarChange}
              onEditProfile={handleEditProfile}
              onChangePin={handleChangePin}
              onForgotPin={handleForgotPin}
            />
          )
        }

        <TabBar
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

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