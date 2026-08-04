import { Pressable, StyleSheet, Text, View, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Userprofil } from '../../types/userprofil';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'react-native';
interface Props {
    profile: Userprofil;
    onAvatarChange: (avatar: string) => void;
    onEditProfile: () => void;
    onChangePin: () => void;
    onForgotPin: () => void;

}

export function ProfileScreen({ profile, onAvatarChange, onEditProfile, onChangePin, onForgotPin }: Props) {
    const pickImage = async () => {
        const permission =
            await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
            return;
        }
        const result =
            await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
            });

        if (!result.canceled) {

            onAvatarChange(result.assets[0].uri);
        }
    };

    return (
        <ScrollView style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}>
            <View style={styles.avatarContainer}>
                <View style={styles.avatar}>
                    {profile.avatar ? (
                        <Image
                            source={{ uri: profile.avatar }}
                            style={styles.image}
                        />) :
                        (
                            <Ionicons
                                name="person"
                                size={70}
                                color="#fff"
                            />
                        )}
                </View>

                <Pressable style={styles.camera} onPress={pickImage}>
                    <Ionicons
                        name="camera"
                        size={20}
                        color="#fff"
                    />
                </Pressable>
            </View>

            <Text style={styles.name}>
                {profile.name} {profile.surname}
            </Text>

            <View style={styles.card}>
                <View style={styles.row}>

                    <Ionicons
                        name="mail"
                        size={22}
                        color={colors.primary}
                    />

                    <Text style={styles.text}>
                        {profile.email}
                    </Text>

                </View>
                <View style={styles.row}>
                    <Ionicons
                        name="calendar"
                        size={22}
                        color={colors.primary}
                    />

                    <Text style={styles.text}>
                        {profile.birthday
                            ? profile.birthday.toLocaleDateString('pl-PL')
                            : "Brak daty urodzenia"}
                    </Text>
                </View>

                <View style={styles.row}>
                    <Ionicons
                        name={
                            profile.gender === 'male'
                                ? 'male'
                                : profile.gender === 'female'
                                    ? 'female'
                                    : 'person'

                        }
                        size={22}
                        color={colors.primary}
                    />

                    <Text style={styles.text}>
                        {
                            profile.gender === 'male'
                                ? 'Mężczyzna'
                                : profile.gender === 'female'
                                    ? 'Kobieta'
                                    : 'Nie podano'
                        }
                    </Text>
                </View>
            </View>

            <Pressable style={styles.button} onPress={onEditProfile}>
                <Ionicons
                    name="create-outline"
                    size={22}
                    color="#fff"
                />

                <Text style={styles.buttonText}>
                    Edytuj profil
                </Text>

            </Pressable>

            <Pressable style={styles.buttonSecondary} onPress={onChangePin}>
                <Ionicons
                    name="lock-closed-outline"
                    size={22}
                    color={colors.primary}
                />

                <Text style={styles.buttonSecondaryText}>
                    Zmień PIN
                </Text>

            </Pressable>

            <Pressable
                style={styles.forgotButton}
                onPress={onForgotPin}
            >
                <Text style={styles.forgotText}>
                    Nie pamiętam PIN-u
                </Text>
            </Pressable>
        </ScrollView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingHorizontal: 20,
    },

    avatarContainer: {
        marginTop: 30,
    },

    avatar: {
        width: 130,
        height: 130,
        borderRadius: 65,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },

    camera: {
        position: 'absolute',
        right: 0,
        bottom: 5,
        backgroundColor: colors.primary,
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },

    name: {
        marginTop: 20,
        fontSize: 26,
        fontWeight: '700',
    },

    card: {
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
        marginTop: 30,
    },


    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
        gap: 15,
    },

    text: {
        fontSize: 17,
    },

    button: {
        marginTop: 30,
        width: '100%',
        backgroundColor: colors.primary,
        padding: 16,
        borderRadius: 15,
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10,
    },

    buttonText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: '600',
    },

    buttonSecondary: {
        marginTop: 15,
        width: '100%',
        padding: 16,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: colors.primary,
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10,
    },

    buttonSecondaryText: {
        color: colors.primary,
        fontSize: 17,
        fontWeight: '600',
    },
    image: {
        width: 130,
        height: 130,
        borderRadius: 65,
    },

    content: {
        paddingBottom: 120,
        alignItems: 'center'
    },
    
    forgotButton: {
        marginTop: 15,
        padding: 12,
        alignItems: 'center',
    },

    forgotText: {
        color: colors.primary,
        fontSize: 16,
        fontWeight: '600',
        textDecorationLine: 'underline',
    },

});