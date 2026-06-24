import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Medication } from '../types/medication';
import { colors } from '../theme/colors';
import { Header } from '../components/Header';
import { MedicationCard } from '../components/MedicationCard';

interface MedicationsScreenProps {
  medications: Medication[];
}

export function MedicationsScreen({ medications }: MedicationsScreenProps) {
  return (
    <View style={styles.container}>
      <Header title="Twoje leki" subtitle={`${medications.length} leków w harmonogramie`} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {medications.map((med) => (
          <MedicationCard key={med.id} medication={med} />
        ))}

        <View style={styles.tipCard}>
          <Ionicons name="information-circle" size={22} color={colors.primary} />
          <Text style={styles.tipText}>
            Dodaj nowy lek w zakładce „Dodaj”. Możesz włączyć przypomnienie głosowe i codzienne
            powiadomienia push.
          </Text>
        </View>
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
  tipCard: {
    flexDirection: 'row',
    backgroundColor: colors.warningSoft,
    borderRadius: 14,
    padding: 14,
    gap: 10,
    alignItems: 'flex-start',
    marginTop: 8,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
});
