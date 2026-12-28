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

export const TransactionType = {
    income: 'income',
    expense: 'expense'
} as const
export type TransactionType = typeof TransactionType[keyof typeof TransactionType]

export interface Transaction {
    id: string
    description: string
    amount: number
    type: TransactionType
    date: string
    userId: string
    user?: User
    categoryId: string
    category?: Category
    createdAt: string
    updated: string
}

export interface CreateTransactionInput {
    description: string
    amount: number
    type: TransactionType
    categoryId: string
    date?: string
}

export interface Category {
    id: string
    name: string
    description?: string
    icon: string
    color: string
    createdAt: string
    updatedAt: string
    userId: string
}

export interface CategoryInput {
    name: string
    description?: string
    icon: string
    color: string
}

export type LogoutMutationData = {
    logout: boolean
}