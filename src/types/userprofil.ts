export interface Userprofil {
    name: string;
    surname?: string;
    birthday?: Date;
    gender?: 'male' | 'female' | 'other';
    avatar?: string;
    pin?: string;
    email?: string,
    biometricEnabled?: boolean;

}
