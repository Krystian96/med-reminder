import { useState } from 'react';
import {
    View,
    Text,
    Pressable,
    StyleSheet
} from 'react-native';

import { FormInput } from '../../components/FormInput';
import { colors } from '../../theme/colors';


interface Props {
    profile: any;
    onFinish: (pin: string) => void;
}


export function CreatePinScreen({
    profile,
    onFinish
}: Props) {

    const [pin, setPin] = useState('');
    const [repeat, setRepeat] = useState('');


    const save = () => {
        if (pin.length !== 4) {
            return;
        }

        if (pin !== repeat) {
            return;
        }
        onFinish(pin);

    };

    return (
        <View style={styles.container}>
            <Text style={styles.icon}>
                🔐
            </Text>

            <Text style={styles.title}>
                Utwórz PIN
            </Text>

            <Text>
                PIN będzie chronił Twoje dane
            </Text>

            <FormInput
                label="PIN"
                value={pin}
                onChangeText={setPin}
                keyboardType="number-pad"
                secureTextEntry
            />

            <FormInput
                label="Powtórz PIN"
                value={repeat}
                onChangeText={setRepeat}
                keyboardType="number-pad"
                secureTextEntry
            />

            <Pressable
                style={styles.button}
                onPress={save}
            >

                <Text style={styles.text}>
                    Zapisz
                </Text>
            </Pressable>

        </View>
    )
}


const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 20
    },

    icon: {
        fontSize: 70,
        textAlign: 'center'
    },

    title: {
        fontSize: 26,
        fontWeight: '700',
        textAlign: 'center'
    },

    button: {
        backgroundColor: colors.primary,
        padding: 15,
        borderRadius: 15,
        marginTop: 30,
        alignItems: 'center'
    },

    text: {
        color: '#fff',
        fontSize: 18
    }

});