export interface IUserLoginRequest {
    email: string;
    password: string;
}

export interface ICheckUserEmailRequest {
    email: string;
}

export interface ICheckUserEmailResponse {
    id: string;
}

export interface IUserLoginResponse {
    token: string;
}

export interface IUserRegistrationResponse {
    token: string;
}
