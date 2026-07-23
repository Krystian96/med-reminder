export interface Userprofil {
    name: string;
    surname?: string;
    birthday?: Date;
    gender?: 'male' | 'female' | 'other';

}
export interface SavedProfile {
    profile: Userprofil;
    pin: string;
    biometricEnabled: boolean;
}