export interface User {
    id: string
    name: string
    email: string
    createdAt?: string
    updatedAt?: string
}

export interface RegisterInput {
    name: string
    email: string
    password: string
}

export interface RegisterMutationData {
    register: {
        token: string
        refreshToken: string
        user: User
    }
}

export interface LoginInput {
    email: string
    password: string
}

export interface LoginMutationData {
    login: {
        token: string
        refreshToken: string
        user: User
    }
}