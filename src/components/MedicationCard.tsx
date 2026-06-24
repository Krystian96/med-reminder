import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View, Platform, UIManager,LayoutAnimation } from 'react-native';
import { Medication } from '../types/medication';
import { colors } from '../theme/colors';
import { useState } from 'react';

interface MedicationCardProps {
  medication: Medication;
  onMarkTaken?: () => void;

}
// Włączenie obsługi animacji na Androidzie
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}
const statusConfig = {
  taken: { label: 'Przyjęty', color: colors.accent, bg: colors.accentSoft, icon: 'checkmark-circle' as const },
  pending: { label: 'Oczekuje', color: colors.warning, bg: colors.warningSoft, icon: 'time' as const },
  missed: { label: 'Pominięty', color: colors.danger, bg: colors.dangerSoft, icon: 'alert-circle' as const },
};

export function MedicationCard({ medication, onMarkTaken }: MedicationCardProps) {
  const status = statusConfig[medication.status];
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    // To jedno polecenie zrobi całą "magię" animacji przy zmianie stanu
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

   return (
    <Pressable style={styles.card} onPress={toggleExpand}>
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

      {/* MAGICZNA ANIMOWANA SEKCJA (Pojawi się po kliknięciu) */}
      {expanded && (
  <View style={styles.expandedContent}>
    <View style={styles.divider} />

    <View style={styles.bottleContainer}>
      <Ionicons
        name="medical"
        size={80}
        color={status.color}
      />

      <Text style={styles.quantityLarge}>
        {medication.quantity ?? 0}
      </Text>

      <Text style={styles.quantityLabel}>
        tabletek pozostało
      </Text>
    </View>

    <View style={styles.progressBar}>
      <View
        style={[
          styles.progressFill,
          {
            width: `${Math.min(
              ((medication.quantity ?? 0) / 100) * 100,
              100
            )}%`,
            backgroundColor: status.color,
          },
        ]}
      />
    </View>

    {(medication.quantity ?? 0) <= 10 && (
      <View style={styles.warningBox}>
        <Ionicons
          name="warning"
          size={18}
          color="#F59E0B"
        />
        <Text style={styles.warningText}>
          Zostało mało tabletek!
        </Text>
      </View>
    )}

    {medication.voiceReminder && (
      <View style={styles.voiceRow}>
        <Ionicons
          name="volume-high"
          size={18}
          color={colors.primary}
        />
        <Text style={styles.voiceText}>
          Przypomnienie głosowe włączone
        </Text>
      </View>
    )}

    {medication.status === 'pending' && onMarkTaken && (
      <Pressable
        style={styles.button}
        onPress={onMarkTaken}
      >
        <Ionicons
          name="checkmark"
          size={18}
          color="#FFFFFF"
        />
        <Text style={styles.buttonText}>
          Oznacz jako przyjęty
        </Text>
      </Pressable>
    )}

    <Pressable
      style={[
        styles.addButtonLarge,
        { backgroundColor: status.bg },
      ]}
      onPress={() => alert('Dodawanie ilości leku')}
    >
      <Ionicons
        name="add-circle"
        size={20}
        color={status.color}
      />
      <Text
        style={[
          styles.addButtonText,
          { color: status.color },
        ]}
      >
        Uzupełnij zapas
      </Text>
    </Pressable>
  </View>
)}
    </Pressable>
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
   expandedContent: {
    marginTop: 12,
    overflow: 'hidden', // Ważne dla płynnej animacji
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginBottom: 12,
  },
  animationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bottleIcon: {
    marginRight: 12,
  },
  quantityInfo: {
    flex: 1,
  },
  quantityText: {
    fontSize: 13,
    color: '#6B7280',
  },
  quantityValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginTop: 2,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  addButtonText: {
    fontSize: 13,
    fontWeight: '600',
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
  bottleContainer: {
  alignItems: 'center',
  paddingVertical: 16,
},

quantityLarge: {
  fontSize: 34,
  fontWeight: '800',
  color: '#111827',
  marginTop: 8,
},

quantityLabel: {
  fontSize: 14,
  color: '#6B7280',
  marginTop: 4,
},

progressBar: {
  height: 10,
  backgroundColor: '#E5E7EB',
  borderRadius: 20,
  overflow: 'hidden',
  marginTop: 12,
},

progressFill: {
  height: '100%',
  borderRadius: 20,
},

warningBox: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#FEF3C7',
  borderRadius: 12,
  padding: 10,
  marginTop: 12,
},

warningText: {
  marginLeft: 6,
  color: '#92400E',
  fontWeight: '600',
},

addButtonLarge: {
  marginTop: 12,
  paddingVertical: 12,
  borderRadius: 12,
  alignItems: 'center',
  justifyContent: 'center',
  flexDirection: 'row',
  gap: 6,
},
});
