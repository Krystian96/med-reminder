import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { useState } from 'react';

interface Props {
    onStart: () => void;
}

export const WelcomeScreen = ({ onStart }: Props) => {
    const [setupState, setSetupState] = useState<'profile' | 'pin' | null>(null);
    return (
        <View style={styles.container}>
            <Text style={styles.icon}>💊</Text>
            <Text style={styles.title}>Witaj w aplikacji!</Text>
            <Text style={styles.subtitle}>Zarządzaj swoimi lekami łatwo i wygodnie.</Text>
            <View style={styles.box}>
                <Text>
                    ✓ Przypomnienia o lekach w odpowiednich godzinach

                </Text>
                <Text>
                    ✓ Historia przyjmowania leków
                </Text>
                <Text>
                    ✓ Kontrola w zarządzaniu lekami
                </Text>
                <Text>
                    ✓ Powiadomienia głosowe
                </Text>
            </View>

            <Pressable style={styles.button} onPress={onStart}>
                <Text style={styles.buttonText}>Zaczynamy</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: colors.background,
    },
    icon: {
        fontSize: 64,
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 20,
        color: colors.text,
    },
    subtitle: {
        fontSize: 16,
        marginTop: 10,
        textAlign: 'center',
        color: colors.textSecondary,
    },
    box: {
        backgroundColor: colors.surface,
        padding: 20,
        borderRadius: 10,
        marginTop: 20,
        gap: 15,
    },
    button: {
        backgroundColor: colors.primary,
        paddingVertical: 15,
        paddingHorizontal: 60,
        borderRadius: 25,
        marginTop: 40,
    },
    buttonText: {
        color:'#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});