import AsyncStorage from '@react-native-async-storage/async-storage';
import { Medication } from '../types/medication';
import { Userprofil } from '../types/userprofil';

const STORAGE_KEY = 'medications';
const WELCOME_KEY = 'welcomeShown';
const PROFILE_KEY = 'userProfile';
const PIN_KEY = 'userPin';
export async function saveMedications(
  medications: Medication[]
) {
  try {
    const json = JSON.stringify(medications);

    await AsyncStorage.setItem(
      STORAGE_KEY,
      json
    );

  } catch(error) {
    console.log(
      'Błąd zapisu leków:',
      error
    );
  }
}



export async function loadMedications()
: Promise<Medication[] | null> {

  try {

    const json =
      await AsyncStorage.getItem(STORAGE_KEY);


    if(!json) {
      return null;
    }


    return JSON.parse(json);

  } catch(error) {

    console.log(
      'Błąd odczytu leków:',
      error
    );

    return null;
  }

}
export async function checkWelcomeShown(): Promise<boolean> {
const value = await AsyncStorage.getItem(WELCOME_KEY);
return value === 'true';
}

export async function saveWelcomeShown(): Promise<void> {
  await AsyncStorage.setItem(WELCOME_KEY, 'true');
}

export async function saveProfile(data: {
  profile: Userprofil;
  pin: string;
  biometricEnabled: boolean;
}) {

  await AsyncStorage.setItem(
    PROFILE_KEY,
    JSON.stringify({
      ...data.profile,
      birthday: data.profile.birthday,
      biometricEnabled:data.biometricEnabled
    })
  );


  await AsyncStorage.setItem(
    PIN_KEY,
    data.pin
  );
}



export async function loadProfile(): Promise<Userprofil | null> {

    const data = await AsyncStorage.getItem(PROFILE_KEY);
    if(!data) {
      return null;
    }
    const profile = JSON.parse(data);

    
    
    return{ ...profile,birthday: profile.birthday ? new Date(profile.birthday) : undefined
    };
  }
export async function getProfile() {

  const profile = await AsyncStorage.getItem(PROFILE_KEY);

  if(!profile){
    return null;
  }

  return JSON.parse(profile);
}



export async function checkPin(pin:string){

  const savedPin =
    await AsyncStorage.getItem(PIN_KEY);

  return savedPin === pin;
}
