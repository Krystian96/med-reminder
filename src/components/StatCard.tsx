import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

interface StatCardProps {
  label: string;
  value: string | number;
  accentColor: string;
  backgroundColor: string;
}

export function StatCard({ label, value, accentColor, backgroundColor }: StatCardProps) {
  return (
    <View style={[styles.card, { backgroundColor }]}>
      <Text style={[styles.value, { color: accentColor }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    minHeight: 88,
    justifyContent: 'center',
  },
  value: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 4,
  },
  label: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});
