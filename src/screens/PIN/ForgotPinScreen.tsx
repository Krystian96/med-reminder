import { useState } from 'react';
import {
    Alert,
    Pressable,
    StyleSheet,
    Text,
    View
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { FormInput } from '../../components/FormInput';
import { Header } from '../../components/Header';
import { colors } from '../../theme/colors';
import { Userprofil } from '../../types/userprofil';



interface Props {

    profile: Userprofil;

    onSuccess: (newPin: string) => void;

}



export function ForgotPinScreen({
    profile,
    onSuccess

}: Props) {


    const [code, setCode] = useState('');

    const [newPin, setNewPin] = useState('');

    const [repeatPin, setRepeatPin] = useState('');



    const handleVerify = async () => {


        const saved =
            await AsyncStorage.getItem(
                'pinRecovery'
            );


        if (!saved) {

            Alert.alert(
                'Błąd',
                'Kod nie istnieje'
            );

            return;

        }



        const data = JSON.parse(saved);



        if (Date.now() > data.expires) {


            Alert.alert(
                'Kod wygasł',
                'Wygeneruj nowy'
            );


            await AsyncStorage.removeItem(
                'pinRecovery'
            );


            return;

        }



        if (code !== data.code) {

            Alert.alert(
                'Błąd',
                'Niepoprawny kod'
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



        await AsyncStorage.removeItem(
            'pinRecovery'
        );



        onSuccess(newPin);


    }



    return (

        <View style={styles.container}>


            <Header

                title="Odzyskaj PIN"

                subtitle={`Kod dla ${profile.email}`}

            />


            <View style={styles.content}>


                <Text style={styles.info}>

                    Wpisz wygenerowany kod i ustaw nowy PIN

                </Text>



                <FormInput

                    label="Kod 4 cyfrowy"

                    value={code}

                    onChangeText={(t) =>
                        setCode(t.slice(0, 4))
                    }

                    keyboardType="numeric"

                    maxLength={4}

                    placeholder="0000"

                />



                <FormInput

                    label="Nowy PIN"

                    value={newPin}

                    onChangeText={(t) =>
                        setNewPin(t.slice(0, 4))
                    }

                    keyboardType="numeric"

                    secureTextEntry

                    maxLength={4}

                    placeholder="••••"

                />



                <FormInput

                    label="Powtórz PIN"

                    value={repeatPin}

                    onChangeText={(t) =>
                        setRepeatPin(t.slice(0, 4))
                    }

                    keyboardType="numeric"

                    secureTextEntry

                    maxLength={4}

                    placeholder="••••"

                />




                <Pressable

                    style={styles.button}

                    onPress={handleVerify}

                >


                    <Text style={styles.buttonText}>

                        Zmień PIN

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


    info: {
        textAlign: 'center',
        color: colors.textSecondary,
        marginBottom: 20,
        fontSize: 16
    },


    button: {
        marginTop: 30,
        backgroundColor: colors.primary,
        padding: 16,
        borderRadius: 15,
        alignItems: 'center'
    },


    buttonText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: '700'
    }


});