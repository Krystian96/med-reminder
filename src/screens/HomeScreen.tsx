import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Medication } from '../types/medication';
import { colors } from '../theme/colors';
import { Header } from '../components/Header';
import { StatCard } from '../components/StatCard';
import { VoiceAlertBanner } from '../components/VoiceAlertBanner';
import { MedicationCard } from '../components/MedicationCard';
import { speakReminder } from '../services/voice';

interface HomeScreenProps {
  medications: Medication[];
  onMarkTaken: (id: number) => void;
  onAddStock: (id: number, amount: number) => void;
//  onEdit: (medication: Medication) => void;
//  onDelete: (id: number) => void;
}

export function HomeScreen({ medications, onMarkTaken, onAddStock }: HomeScreenProps) {
  const taken = medications.filter((m) => m.status === 'taken').length;
  const pending = medications.filter((m) => m.status === 'pending').length;
  const nextMed = medications.find((m) => m.status === 'pending');
  const activeMedications = medications.filter((m) => m.active);

  return (
    <View style={styles.container}>
      <Header
        title="MedReminder"
        subtitle="Twój inteligentny asystent leków"
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {pending > 0 && nextMed && (
          <VoiceAlertBanner
            message={`Hej! Nie przyjąłeś jeszcze ${nextMed.name} (${nextMed.dosage}) o ${nextMed.time}. Czas na dawkę!`}
            onListen={
              nextMed.voiceReminder ? () => speakReminder(nextMed) : undefined
            }
          />
        )}

        <View style={styles.statsRow}>
          <StatCard
            label="Przyjęte dziś"
            value={taken}
            accentColor={colors.accent}
            backgroundColor={colors.accentSoft}
          />
          <View style={styles.statsGap} />
          <StatCard
            label="Do przyjęcia"
            value={pending}
            accentColor={colors.warning}
            backgroundColor={colors.warningSoft}
          />
        </View>

        <Text style={styles.sectionTitle}>Harmonogram na dziś</Text>
        {activeMedications.map((med) => (
          <MedicationCard
            key={med.id}
            medication={med}
            onMarkTaken={
              med.status === 'pending' ? () => onMarkTaken(med.id) : undefined
            }
            onAddStock={onAddStock}
           
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
    marginTop: -16,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  statsGap: {
    width: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  }
});
