import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

interface Props {
    name: string;
    onContinue: () => void;
}

export function SucessScreen({
    name,
    onContinue,
}: Props) {

    return (
        <View style={styles.container}>

            <Ionicons
                name="checkmark-circle"
                size={120}
                color="#22C55E"
            />

            <Text style={styles.title}>
                Profil utworzony!
            </Text>

            <Text style={styles.subtitle}>
                Witaj {name} 👋
            </Text>

            <Text style={styles.description}>
                Twoje konto zostało poprawnie skonfigurowane.
                Możesz rozpocząć korzystanie z aplikacji.
            </Text>

            <Pressable
                style={styles.button}
                onPress={onContinue}
            >
                <Text style={styles.buttonText}>
                    Rozpocznij
                </Text>
            </Pressable>

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 25,
        backgroundColor: colors.background,
    },

    title: {
        fontSize: 30,
        fontWeight: '700',
        marginTop: 25,
    },

    subtitle: {
        marginTop: 15,
        fontSize: 22,
        fontWeight: '600',
    },

    description: {
        marginTop: 18,
        textAlign: 'center',
        fontSize: 16,
        color: '#666',
        lineHeight: 24,
    },

    button: {
        marginTop: 40,
        backgroundColor: colors.primary,
        paddingHorizontal: 45,
        paddingVertical: 16,
        borderRadius: 16,
    },

    buttonText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 18,
    },
});