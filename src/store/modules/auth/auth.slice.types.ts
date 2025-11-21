export const AuthSliceName = 'auth';

export interface IAuthSliceState {
    token: string | null;
    email: string | null;
}

export interface ISetUserPayload {
    email: string;
    token: string;
}
