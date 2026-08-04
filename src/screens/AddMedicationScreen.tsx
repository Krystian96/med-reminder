import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { FormInput } from '../components/FormInput';
import { Header } from '../components/Header';
import { speakReminder } from '../services/voice';
import { colors } from '../theme/colors';
import { Medication, NewMedication } from '../types/medication';
import { isValidTime } from '../utils/time';

interface AddMedicationScreenProps {
  onAdd: (medication: NewMedication) => Promise<void>;
  editMedication?: Medication;
  onEdit?: (medication: Medication) => Promise<void>;
}

const timePresets = ['08:00', '12:00', '18:00', '20:00'];

export function AddMedicationScreen({ onAdd }: AddMedicationScreenProps) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState(''); // Nowa właściwość dla ilości leku
  const [dosage, setDosage] = useState('');
  const [time, setTime] = useState('08:00');
  const [voiceReminder, setVoiceReminder] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [doseQuantity, setDoseQuantity] = useState(''); // Nowa właściwość dla ilości dawki
  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Nazwa leku obowiązkowa';
    if (!dosage.trim()) nextErrors.dosage = 'Podaj dawkę';
    if (!isValidTime(time)) nextErrors.time = 'Format godziny: HH:MM (np. 08:30)';
    if (quantity && Number(quantity) < 0) {
      nextErrors.quantity = 'Ilość tabletek musi być liczbą dodatnią';
      
    }
    if (doseQuantity && Number(doseQuantity) < 0) {
      nextErrors.doseQuantity = 'Ilość tabletek jest wymagana (zobacz opokowanie)';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  const handleSubmit = async () => {
    if (!validate()) return;

    setSaving(true);
    try {
      await onAdd({ name: name.trim(), quantity: quantity ? parseInt(quantity) : 0, dosage: dosage.trim(), time: time.trim(), voiceReminder, doseQuantity: doseQuantity ? parseInt(doseQuantity) : 1 });
      setName('');
      setDosage('');
      setQuantity('');
      setDoseQuantity('');
      setTime('08:00');
      setVoiceReminder(true);
      setErrors({});
    } catch {
      Alert.alert('Błąd', 'Nie udało się dodać leku. Spróbuj ponownie.');
    } finally {
      setSaving(false);
    }
  };

  const handleTestVoice = () => {
    if (!name.trim() || !dosage.trim()) {
      Alert.alert('Uzupełnij dane', 'Wpisz nazwę i dawkę, aby przetestować przypomnienie głosowe.');
      return;
    }
    speakReminder({ name: name.trim(), dosage: dosage.trim(), time: time.trim() || '08:00' });
  };

    return (
      <View style={styles.container}>
        <Header title="Dodaj lek" subtitle="Uzupełnij harmonogram i powiadomienia" />
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <FormInput

              label="Nazwa leku"
              style={styles.input}
              placeholder="np. Metformina"
              value={name}
              onChangeText={setName}
              error={errors.name}
            />
            <FormInput
              label="Dawka"
              placeholder="np. 500 mg"
              value={dosage}
              onChangeText={setDosage}
              error={errors.dosage}
            />
            <FormInput
              label="Ilość tabletek w opakowaniu"
              placeholder="np. 30"
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="number-pad"
              error={errors.quantity}
            />

            <FormInput
              label="Ilość tabletek na dawkę"
              placeholder="np. 1"
              value={doseQuantity}
              onChangeText={setDoseQuantity}
              keyboardType="number-pad"
              error={errors.doseQuantity}
            />
            <Text style={styles.label}>Godzina przyjęcia</Text>
            <View style={styles.presets}>
              {timePresets.map((preset) => (
                <Pressable
                  key={preset}
                  style={[styles.preset, time === preset && styles.presetActive]}
                  onPress={() => setTime(preset)}
                >
                  <Text style={[styles.presetText, time === preset && styles.presetTextActive]}>
                    {preset}
                  </Text>
                </Pressable>
              ))}
            </View>
            <FormInput
              label="Własna godzina"
              placeholder="HH:MM"
              value={time}
              onChangeText={setTime}
              keyboardType="numbers-and-punctuation"
              error={errors.time}
            />

            <View style={styles.switchRow}>
              <View style={styles.switchInfo}>
                <Text style={styles.switchTitle}>Przypomnienie głosowe</Text>
                <Text style={styles.switchDesc}>
                  Aplikacja powie na głos, gdy pora na lek
                </Text>
              </View>
              <Switch
                value={voiceReminder}
                onValueChange={setVoiceReminder}
                trackColor={{ false: colors.border, true: colors.primaryLight }}
                thumbColor={voiceReminder ? colors.primary : '#FFFFFF'}
              />
            </View>

            {voiceReminder && (
              <Pressable style={styles.testButton} onPress={handleTestVoice}>
                <Ionicons name="volume-high" size={20} color={colors.primary} />
                <Text style={styles.testButtonText}>Przetestuj głos</Text>
              </Pressable>
            )}

            <Pressable
              style={[styles.submit, saving && styles.submitDisabled]}
              onPress={handleSubmit}
              disabled={saving}
            >
              <Ionicons name="add-circle" size={22} color="#FFFFFF" />
              <Text style={styles.submitText}>{saving ? 'Zapisywanie...' : 'Dodaj lek'}</Text>
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    );
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,

    },
    flex: {
      flex: 1,
    },
    input: {

    },
    scroll: {
      flex: 1,
      marginTop: -16,
    },
    content: {
      paddingHorizontal: 20,
      paddingBottom: 24,
      zIndex: 5,
      backgroundColor: colors.surface,
      borderRadius: 18,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 1,
      shadowRadius: 12,
      elevation: 3,
    },
    label: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 8,
    },
    presets: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginBottom: 12,
    },
    preset: {
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 20,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    presetActive: {
      backgroundColor: '#EEF2FF',
      borderColor: colors.primary,
    },
    presetText: {
      fontSize: 14,
      color: colors.textSecondary,
      fontWeight: '500',
    },
    presetTextActive: {
      color: colors.primary,
      fontWeight: '600',
    },
    switchRow: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: colors.border,
    },
    switchInfo: {
      flex: 1,
      marginRight: 12,
    },
    switchTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.text,
    },
    switchDesc: {
      marginTop: 4,
      fontSize: 13,
      color: colors.textSecondary,
      lineHeight: 18,
    },
    testButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingVertical: 12,
      borderRadius: 12,
      backgroundColor: '#EEF2FF',
      marginBottom: 16,
    },
    testButtonText: {
      fontSize: 15,
      fontWeight: '600',
      color: colors.primary,
    },
    submit: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      backgroundColor: colors.primary,
      borderRadius: 14,
      paddingVertical: 14,
    },
    submitDisabled: {
      opacity: 0.7,
    },
    submitText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '700',
    }
  });