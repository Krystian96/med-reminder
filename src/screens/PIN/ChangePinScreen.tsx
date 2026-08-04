import { useState } from 'react';
import {
    Pressable,
    StyleSheet,
    Text,
    View,
    Alert
} from 'react-native';

import { FormInput } from '../../components/FormInput';
import { Header } from '../../components/Header';
import { colors } from '../../theme/colors';
import { Userprofil } from '../../types/userprofil';



interface Props {

    profile: Userprofil;

    onSave:
    (profile: Userprofil) => void;
}
   
export function ChangePinScreen({
    profile,
    onSave,

}: Props) {


    const [oldPin, setOldPin] = useState('');
    const [newPin, setNewPin] = useState('');
    const [repeatPin, setRepeatPin] = useState('');



    const handleSave = () => {


        if (oldPin == profile.pin) {

            Alert.alert(
                'Błąd',
                'Niepoprawny obecny PIN'
            );

            return;

        }



        if (newPin.length !== 4) {

            Alert.alert(
                'Błąd',
                'PIN musi mieć 4 cyfry'
            );

            return;

        }



        if (newPin !== repeatPin) {

            Alert.alert(
                'Błąd',
                'PIN-y nie są takie same'
            );

            return;

        }



        onSave({
            ...profile,
            pin: newPin
        });


    };



    return (

        <View style={styles.container}>


            <Header
                title="Zmiana PIN"
                subtitle="Zabezpiecz swoje konto"
            />


            <View style={styles.content}>


                <FormInput
                    label="Obecny PIN"
                    value={oldPin}
                    onChangeText={
                        t => setOldPin(t.slice(0, 4))
                    }
                    keyboardType="numeric"
                    secureTextEntry
                    maxLength={4}
                />



                <FormInput
                    label="Nowy PIN"
                    value={newPin}
                    onChangeText={
                        t => setNewPin(t.slice(0, 4))
                    }
                    keyboardType="numeric"
                    secureTextEntry
                    maxLength={4}
                />



                <FormInput
                    label="Powtórz PIN"
                    value={repeatPin}
                    onChangeText={
                        t => setRepeatPin(t.slice(0, 4))
                    }
                    keyboardType="numeric"
                    secureTextEntry
                    maxLength={4}
                />



                <Pressable
                    style={styles.button}
                    onPress={handleSave}
                >

                    <Text style={styles.buttonText}>
                        Zapisz PIN
                    </Text>

                </Pressable>


            </View>

        </View>

    );

}



const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: colors.background
    },


    content: {
        padding: 20
    },


    button: {
        backgroundColor: colors.primary,
        padding: 16,
        borderRadius: 15,
        marginTop: 30,
        alignItems: 'center'
    },


    buttonText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: '700'
    },


    forgotButton: {
        marginTop: 20,
        alignItems: 'center'
    },


    forgotText: {
        color: colors.primary,
        fontSize: 16,
        fontWeight: '600',
        textDecorationLine: 'underline'
    }


});