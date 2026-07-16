import AsyncStorage from '@react-native-async-storage/async-storage';
import { Medication } from '../types/medication';

const STORAGE_KEY = 'medications';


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