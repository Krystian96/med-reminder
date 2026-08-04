import { useState, useEffect } from 'react';
import { Pressable, StyleSheet, Text, View, KeyboardAvoidingView, Platform, ScrollView, ActionSheetIOS, Alert } from 'react-native';
import { FormInput } from '../../components/FormInput';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Userprofil } from '../../types/userprofil';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
interface Props {
    onNext: (profile: Userprofil) => void;
}

export const CreateProfileScreen = ({ onNext }: Props) => {
    const [name, setName] = useState('');
    const [surname, setSurname] = useState('');
    const [email, setEmail] = useState('');
    const [birthday, setBirthday] = useState(new Date());
    const [gender, setGender] = useState<'male' | 'female'>('male');
    const [errors, setErrors] = useState({ name: '', surname: '', });
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [avatar, setAvatar] = useState<string>();
    useEffect(() => {
        const nextErrors = {
            name: '',
            surname: '',
        };

        if (!name.trim()) {
            nextErrors.name = 'Podaj imię';
        }

        if (!surname.trim()) {
            nextErrors.surname = 'Podaj nazwisko';
        }
        if (!validateEmail(email)) {
            Alert.alert(
                'Błąd',
                'Podaj poprawny adres email'
            );
            return;
        }

        setErrors(nextErrors);
    }, [name, surname]);

    const isValid =
        name.trim().length > 0 &&
        surname.trim().length > 0;


    const handleNext = () => {

        if (!isValid) {
            return;
        }

        onNext({
            name: name.trim(),
            surname: surname.trim(),
            email: email.trim(),
            birthday,
            gender,
            avatar
        });

    };

    const onChangeDate = (_: any, selectedDate?: Date) => {
        setShowDatePicker(false);

        if (selectedDate) {
            setBirthday(selectedDate);
        }
    };
    const pickImage = async () => {

        if (Platform.OS === 'ios') {

            ActionSheetIOS.showActionSheetWithOptions(
                {
                    options: [
                        'Anuluj',
                        'Zrób zdjęcie',
                        'Wybierz z galerii',
                        ...(avatar ? ['Usuń zdjęcie'] : [])
                    ],
                    cancelButtonIndex: 0,
                    destructiveButtonIndex: avatar ? 3 : undefined,
                },
                async (buttonIndex) => {
                    if (buttonIndex === 1) {
                        takePhoto();
                    }
                    if (buttonIndex === 2) {
                        chooseFromGallery();
                    }
                    if (avatar && buttonIndex === 3) {
                        setAvatar(undefined);
                    }
                }
            );

        } else {

            Alert.alert(
                'Zdjęcie profilowe',
                'Wybierz opcję',
                [
                    {
                        text: 'Aparat',
                        onPress: takePhoto
                    },
                    {
                        text: 'Galeria',
                        onPress: chooseFromGallery
                    },
                    ...(avatar
                        ? [{
                            text: 'Usuń zdjęcie',
                            style: 'destructive' as const,
                            onPress: () => setAvatar(undefined)
                        }]
                        : []),
                    {
                        text: 'Anuluj',
                        style: 'cancel'
                    }
                ]
            );
        }
    };

    const takePhoto = async () => {
        const permission =
            await ImagePicker.requestCameraPermissionsAsync();

        if (!permission.granted) {
            Alert.alert(
                'Brak uprawnień',
                'Aplikacja potrzebuje dostępu do aparatu.'
            );
            return;
        }

        const result =
            await ImagePicker.launchCameraAsync({
                allowsEditing: true,
                aspect: [1, 1],
                quality: 1,
            });

        if (!result.canceled) {
            setAvatar(result.assets[0].uri);
        }
    };
    const chooseFromGallery = async () => {

        const permission =
            await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
            Alert.alert(
                'Brak uprawnień',
                'Aplikacja potrzebuje dostępu do galerii.'
            );

            return;
        }

        const result =
            await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                allowsEditing: true,
                aspect: [1, 1],
                quality: 1
            });

        if (!result.canceled) {
            setAvatar(result.assets[0].uri);
        }
    };

    const validateEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            .test(email);
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <Header title="Utwórz profil"
                    subtitle="Podstawowe informacje" />

                <View style={styles.content}>
                    <Pressable
                        style={styles.avatarContainer}
                        onPress={pickImage}
                    >
                        {
                            avatar ? (
                                <Image
                                    source={{ uri: avatar }}
                                    style={styles.avatar}
                                />
                            ) : (
                                <View style={styles.avatarPlaceholder}>
                                    <Ionicons
                                        name="person"
                                        size={70}
                                        color="#999"
                                    />
                                </View>
                            )
                        }
                        <View style={styles.cameraButton}>
                            <Ionicons
                                name="camera"
                                size={20}
                                color="#fff"
                            />
                        </View>
                    </Pressable>

                    <Text style={styles.title}>Powiedz nam coś o sobie?</Text>
                    <View style={styles.progressContainer}>
                        <View style={styles.progressBackground}>
                            <View
                                style={[
                                    styles.progressFill,
                                    {
                                        width: '50%'
                                    }
                                ]}
                            />

                        </View>

                        <Text style={styles.progressText}>
                            Krok 1 z 2
                        </Text>
                    </View>

                    <FormInput
                        label="Imię"
                        value={name}
                        onChangeText={setName}
                        placeholder="np. Max"
                        error={errors.name}

                    />
                    <FormInput
                        label="Nazwisko"
                        value={surname}
                        onChangeText={setSurname}
                        placeholder="np. Mustermann"
                        error={errors.surname}

                    />

                    <FormInput
                        label="Adres email"
                        value={email}
                        onChangeText={setEmail}
                        placeholder="np. adam@gmail.com"
                        keyboardType="email-address"
                    />

                    <Text style={styles.label}>
                        Data urodzenia
                    </Text>

                    <Pressable
                        style={styles.dateButton}
                        onPress={() => setShowDatePicker(true)}
                    >
                        <Text style={styles.dateText}>
                            {birthday.toLocaleDateString('pl-PL')}
                        </Text>
                    </Pressable>

                    {showDatePicker && (
                        <DateTimePicker
                            value={birthday}
                            mode="date"
                            display="default"
                            maximumDate={new Date()}
                            onChange={onChangeDate}
                        />
                    )}
                    <Text style={styles.label}>
                        Wybierz płeć
                    </Text>

                    <View style={styles.genderRow}>
                        <Pressable
                            style={[
                                styles.genderCard,
                                gender === 'male' && styles.genderActive
                            ]}
                            onPress={() => setGender('male')}
                        >
                            <Text style={styles.genderIcon}>
                                👨
                            </Text>
                            <Text>
                                Mężczyzna
                            </Text>
                        </Pressable>

                        <Pressable
                            style={[
                                styles.genderCard,
                                gender === 'female' && styles.genderActive
                            ]}
                            onPress={() => setGender('female')}
                        >
                            <Text style={styles.genderIcon}>
                                👩
                            </Text>
                            <Text>
                                Kobieta
                            </Text>
                        </Pressable>

                    </View>
                    <Pressable
                        disabled={!isValid}
                        onPress={handleNext}
                        style={[
                            styles.button,
                            !isValid && styles.buttonDisabled
                        ]}
                    >
                        <Text style={styles.buttonText}>
                            Dalej
                        </Text>
                    </Pressable>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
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

    icon: {
        fontSize: 64,
        textAlign: 'center',
        marginVertical: 20,
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },

    button: {
        backgroundColor: colors.primary,
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 20,
    },

    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },

    label: {
        fontSize: 16,
        fontWeight: '600',
        marginTop: 20,
    },

    genderRow: {
        flexDirection: 'row',
        gap: 15,
        marginTop: 10,
    },

    dateButton: {
        marginTop: 8,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 12,
        padding: 16,
        backgroundColor: '#fff',
    },

    dateText: {
        fontSize: 16,
        color: colors.text,
    },

    genderCard: {
        flex: 1,
        padding: 20,
        borderRadius: 16,
        backgroundColor: '#fff',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
    },

    genderActive: {
        borderColor: colors.primary,
        backgroundColor: '#EEF2FF',
    },

    genderIcon: {
        fontSize: 40,
    },

    buttonDisabled: {
        opacity: 0.5
    },
    progressContainer: {
        marginHorizontal: 20,
        marginTop: 15,
        marginBottom: 10
    },

    progressBackground: {
        height: 8,
        backgroundColor: "#E5E7EB",
        borderRadius: 10,
        overflow: 'hidden'
    },

    progressFill: {
        height: '100%',
        backgroundColor: colors.primary
    },

    progressText: {
        marginTop: 8,
        textAlign: 'center',
        color: colors.textSecondary,
        fontWeight: '600'
    },

    avatarContainer: {
        alignSelf: 'center',
        marginVertical: 20,
    },

    avatar: {
        width: 140,
        height: 140,
        borderRadius: 70,
    },

    avatarPlaceholder: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: '#ECECEC',
        justifyContent: 'center',
        alignItems: 'center',
    },

    cameraButton: {
        position: 'absolute',
        right: 5,
        bottom: 5,
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: '#fff',
    },
});