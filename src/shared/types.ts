export interface RegisterUserInput {
    name: string;
    farmName?: string | undefined;
    email: string;
    phoneNumber: string;
    password: string;
}

export interface AdminCreateUserInput {
    name: string;
    email: string;
    phoneNumber: string;
}

export interface UpdateUserInput {
    name?: string;
    email?: string;
    phoneNumber?: string;
}
