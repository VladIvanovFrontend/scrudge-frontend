import {Dispatch, SetStateAction} from 'react';

export enum EUserLoginStep {
    ProvideEmail = 'ProvideEmail',
    ProvidePassword = 'ProvidePassword',
    CreatePassword = 'CreatePassword',
}

export interface IUserRegistrationRequest {
    email: string;
    password: string;
}

export interface ILoginStepComponentProps {
    setStep: (step: EUserLoginStep) => void;
    email: string;
    setEmail: Dispatch<SetStateAction<string>>;
}
