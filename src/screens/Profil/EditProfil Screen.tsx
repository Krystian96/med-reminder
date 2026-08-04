import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { FormInput } from '../../components/FormInput';
import { Header } from '../../components/Header';
import { colors } from '../../theme/colors';
import { Userprofil } from '../../types/userprofil';

interface Props {
    profile: Userprofil;
    onSave: (profile: Userprofil) => void;
}

export function EditProfileScreen({
    profile,
    onSave
}: Props) {


    const [name, setName] = useState(profile.name);
    const [surname, setSurname] = useState(profile.surname ?? '');
    const [email, setEmail] = useState(profile.email ?? '');

    const [birthday, setBirthday] = useState(
        profile.birthday ?? new Date()
    );

    const [gender, setGender] = useState(
        profile.gender ?? 'male'
    );


    const handleSave = () => {
        if (!name.trim()) {
            return;
        }

        onSave({
            ...profile,
            name: name.trim(),
            surname: surname.trim(),
            email: email.trim(),
            birthday,
            gender,
        });

    };


    return (
        <View style={styles.container}>

            <Header
                title="Edytuj profil"
                subtitle="Zmień swoje dane"
            />

            <View style={styles.content}>

                <FormInput
                    label="Imię"
                    value={name}
                    onChangeText={setName}
                />


                <FormInput
                    label="Nazwisko"
                    value={surname}
                    onChangeText={setSurname}
                />

                <FormInput
                    label="Email"
                    value={email}
                    onChangeText={setEmail}
                />

                <FormInput
                    label="Data urodzenia"
                    value={
                        birthday
                            .toISOString()
                            .split('T')[0]
                    }
                    onChangeText={(text) => {

                        const date =
                            new Date(text);

                        if (!isNaN(date.getTime())) {
                            setBirthday(date);
                        }
                    }}
                />



                <Text style={styles.label}>
                    Płeć
                </Text>

                <Pressable
                    style={[
                        styles.option,
                        gender === 'male' &&
                        styles.active
                    ]}
                    onPress={() => setGender('male')}
                >
                    <Text>
                        👨 Mężczyzna
                    </Text>
                </Pressable>

                <Pressable
                    style={[
                        styles.option,
                        gender === 'female' &&
                        styles.active
                    ]}
                    onPress={() => setGender('female')}
                >
                    <Text>
                        👩 Kobieta
                    </Text>
                </Pressable>

                <Pressable
                    style={styles.button}
                    onPress={handleSave}
                >

                    <Text style={styles.buttonText}>
                        Zapisz zmiany
                    </Text>

                </Pressable>
            </View>
        </View>
    );
}
const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: colors.background,
    },

    content: {
        padding: 20,
    },

    label: {
        marginTop: 20,
        fontSize: 16,
        fontWeight: '600',
    },


    option: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 15,
        marginTop: 10,
    },

    active: {
        borderWidth: 2,
        borderColor: colors.primary,
    },

    button: {
        marginTop: 30,
        backgroundColor: colors.primary,
        padding: 16,
        borderRadius: 15,
        alignItems: 'center',
    },

    buttonText: {
        color: '#fff',
        fontSize: 18,
    }

});