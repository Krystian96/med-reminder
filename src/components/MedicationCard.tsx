import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View, Platform, UIManager, LayoutAnimation, Alert, Modal, TextInput } from 'react-native';
import { useState } from 'react';
import { Medication } from '../types/medication';
import { colors } from '../theme/colors';

interface MedicationCardProps {
  medication: Medication;
  onMarkTaken?: () => void;
  onAddStock?: (id: number, amount: number) => void;
//  onEdit?: (medication: Medication) => void;
//  onDelete?: (id: number) => void;
}

// Android animation
if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const statusConfig = {
  taken: {
    label: 'Przyjęty',
    color: colors.accent,
    bg: colors.accentSoft,
    icon: 'checkmark-circle' as const
  },

  pending: {
    label: 'Oczekuje',
    color: colors.warning,
    bg: colors.warningSoft,
    icon: 'time' as const
  },

  missed: {
    label: 'Pominięty',
    color: colors.danger,
    bg: colors.dangerSoft,
    icon: 'alert-circle' as const
  }
};

export function MedicationCard({ medication, onMarkTaken, onAddStock, onEdit, onDelete }: MedicationCardProps) {

  const status = statusConfig[medication.status];
  const [expanded, setExpanded] = useState(false);
  const [showAddStockModal, setShowAddStockModal] = useState(false);
  const [stockToAdd, setStockToAdd] = useState('');
  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(prev => !prev);
  };
  const addStock = () => {
    const amount = Number(stockToAdd);
    if (!amount || amount <= 0) {
      Alert.alert('Błąd', 'Podaj poprawną ilość tabletek');
      return;
    }

    if (onAddStock) {
      onAddStock(medication.id, amount);
    }

    setStockToAdd('');
    setShowAddStockModal(false);
  };

  return (
    <>
      <Pressable
        style={styles.card}
        onPress={toggleExpand}
      >
        <View style={styles.row}>
          <View
            style={[
              styles.iconWrap,
              {
                backgroundColor: status.bg
              }
            ]}
          >
            <Ionicons
              name="medical"
              size={22}
              color={status.color}
            />
          </View>

          <View style={styles.info}>
            <Text style={styles.name}>
              {medication.name}
            </Text>

            <Text style={styles.meta}>
              {medication.dosage} · {medication.time}
            </Text>
          </View>

          <View
            style={[
              styles.badge,
              {
                backgroundColor: status.bg
              }
            ]}
          >

            <Text
              style={[
                styles.badgeText,
                {
                  color: status.color
                }
              ]}
            >
              {status.label}
            </Text>
          </View>
        </View>

        {
          expanded &&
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
                    width:
                      `${Math.min(
                        ((medication.quantity ?? 0) / 100) * 100,
                        100
                      )}%`,
                    backgroundColor:
                      status.color
                  }
                ]}
              />
            </View>

            {
              (medication.quantity ?? 0) <= 10 &&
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
            }

            {
              medication.voiceReminder &&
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
            }

            {
              medication.status === 'pending' && onMarkTaken &&
              <Pressable
                style={styles.button}
                onPress={onMarkTaken}
              >

                <Ionicons
                  name="checkmark"
                  size={18}
                  color="#fff"
                />

                <Text style={styles.buttonText}>
                  Oznacz jako przyjęty
                </Text>
              </Pressable>
            }

            <Pressable
              style={[
                styles.addButtonLarge,
                {
                  backgroundColor: status.bg
                }
              ]}

              onPress={() =>
                setShowAddStockModal(true)
              }
            >

              <Ionicons
                name="add-circle"
                size={20}
                color={status.color}
              />

              <Text
                style={[
                  styles.addButtonText,
                  {
                    color: status.color
                  }
                ]} >
                Uzupełnij zapas
              </Text>
            </Pressable>
     
          </View>
        }
      </Pressable>

      <Modal
        visible={showAddStockModal}
        transparent
        animationType="fade"
      >

        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>
              Dodaj tabletki
            </Text>


            <TextInput
              style={styles.input}
              value={stockToAdd}
              onChangeText={setStockToAdd}
              keyboardType="numeric"
              placeholder="Ilość tabletek"
            />


            <View style={styles.modalButtons}>
              <Pressable onPress={() => setShowAddStockModal(false)} >
                <Text> Anuluj</Text>
              </Pressable>

              <Pressable onPress={addStock}>
                <Text>
                  Dodaj
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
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
    elevation: 3,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },

  info: {
    flex: 1,
    marginLeft: 12
  },

  name: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text
  },

  meta: {
    fontSize: 14,
    marginTop: 2,
    color: colors.textSecondary
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20
  },

  badgeText: {
    fontSize: 12,
    fontWeight: '600'
  },

  expandedContent: {
    marginTop: 12
  },

  divider: {
    height: 1,
    backgroundColor: '#E5E7EB'
  },

  bottleContainer: {
    alignItems: 'center',
    paddingVertical: 16
  },

  quantityLarge: {
    fontSize: 34,
    fontWeight: '800',
    color: '#111827'
  },

  quantityLabel: {
    fontSize: 14,
    color: '#6B7280'
  },

  progressBar: {
    height: 10,
    backgroundColor: '#E5E7EB',
    borderRadius: 20,
    overflow: 'hidden'
  },

  progressFill: {
    height: '100%',
    borderRadius: 20
  },

  warningBox: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    padding: 10,
    backgroundColor: '#FEF3C7',
    borderRadius: 12
  },

  warningText: {
    marginLeft: 6,
    fontWeight: '600',
    color: '#92400E'
  },

  voiceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12
  },

  voiceText: {
    marginLeft: 6,
    color: colors.primary
  },

  button: {
    marginTop: 12,
    backgroundColor: colors.primary,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center'
  },

  buttonText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 6
  },

  addButtonLarge: {
    marginTop: 12,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  },

  addButtonText: {
    fontWeight: '600',
    marginLeft: 6
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center'
  },

  modalBox: {
    width: '80%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 18
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 15
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12
  },

  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20
  },

  editButton: {
    marginTop: 10,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#EEF2FF',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  editText: {
    marginLeft: 8,
    color: colors.primary,
    fontWeight: '600',
  },

  deleteButton: {
    marginTop: 10,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#FEE2E2',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  deleteText: {
    marginLeft: 8,
    color: colors.danger,
    fontWeight: '600',
  },
});