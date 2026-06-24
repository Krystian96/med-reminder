import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

interface VoiceAlertBannerProps {
  message: string;
  onListen?: () => void;
}

export function VoiceAlertBanner({ message, onListen }: VoiceAlertBannerProps) {
  return (
    <View style={styles.banner}>
      <View style={styles.iconCircle}>
        <Ionicons name="mic" size={20} color={colors.primary} />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>Inteligentne przypomnienie</Text>
        <Text style={styles.message}>{message}</Text>
        {onListen && (
          <Pressable style={styles.listenButton} onPress={onListen}>
            <Ionicons name="play" size={16} color="#FFFFFF" />
            <Text style={styles.listenText}>Posłuchaj przypomnienia</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    backgroundColor: '#EEF2FF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#C7D2FE',
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primaryDark,
    marginBottom: 2,
  },
  message: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  listenButton: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  listenText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
});
