import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Medication } from '../types/medication';
import { colors } from '../theme/colors';

interface MedicationCardProps {
  medication: Medication;
  onMarkTaken?: () => void;
}

const statusConfig = {
  taken: { label: 'Przyjęty', color: colors.accent, bg: colors.accentSoft, icon: 'checkmark-circle' as const },
  pending: { label: 'Oczekuje', color: colors.warning, bg: colors.warningSoft, icon: 'time' as const },
  missed: { label: 'Pominięty', color: colors.danger, bg: colors.dangerSoft, icon: 'alert-circle' as const },
};

export function MedicationCard({ medication, onMarkTaken }: MedicationCardProps) {
  const status = statusConfig[medication.status];

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={[styles.iconWrap, { backgroundColor: status.bg }]}>
          <Ionicons name="medical" size={22} color={status.color} />
        </View>
        <View style={styles.info}>
          <Text style={styles.name}>{medication.name}</Text>
          <Text style={styles.meta}>
            {medication.dosage} · {medication.time}
          </Text>
        </View>
        <View style={[styles.badge, { backgroundColor: status.bg }]}>
          <Text style={[styles.badgeText, { color: status.color }]}>{status.label}</Text>
        </View>
      </View>

      {medication.voiceReminder && (
        <View style={styles.voiceRow}>
          <Ionicons name="volume-high" size={16} color={colors.primary} />
          <Text style={styles.voiceText}>Przypomnienie głosowe włączone</Text>
        </View>
      )}

      {medication.status === 'pending' && onMarkTaken && (
        <Pressable style={styles.button} onPress={onMarkTaken}>
          <Ionicons name="checkmark" size={18} color="#FFFFFF" />
          <Text style={styles.buttonText}>Oznacz jako przyjęty</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
  },
  meta: {
    marginTop: 2,
    fontSize: 14,
    color: colors.textSecondary,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  voiceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: 6,
  },
  voiceText: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '500',
  },
  button: {
    marginTop: 12,
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
