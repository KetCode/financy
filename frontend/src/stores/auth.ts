import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { apolloClient } from '@/lib/graphql/apollo'
import { REGISTER } from '@/lib/graphql/mutations/register'
import type { LoginInput, RegisterInput, User } from '@/types'
import { LOGIN } from '@/lib/graphql/mutations/login'

interface AuthState {
    user: User | null
    token: string | null
    refreshToken: string | null
    isAuthenticated: boolean
    setToken: (token: string | null) => void
    signup: (data: RegisterInput) => Promise<boolean>
    login: (data: LoginInput) => Promise<boolean>
    updateUser: (User: Partial<User>) => void
    logout: () => void
}

export const useAuthStore = create<AuthState>() (
    persist(
        (set) => ({
            user: null,
            token: null,
            refreshToken: null,
            isAuthenticated: false,
            setToken: (token) => set({ token, isAuthenticated: Boolean(token) }),
            login: async (LoginData: LoginInput) => {
                try {
                    const { data } = await apolloClient.mutate({
                        mutation: LOGIN,
                        variables: {
                            data: {
                                email: LoginData.email,
                                password: LoginData.password
                            }
                        }
                    })
                    if(data?.login) {
                        const { token, refreshToken = null, user } = data.login
                        set({ 
                            token, 
                            refreshToken,
                            user: {
                                id: user.id,
                                name: user.name,
                                email: user.email,
                                createdAt: user.createdAt,
                                updatedAt: user.updatedAt
                            }, 
                            isAuthenticated: true,
                        })
                        return true
                    }
                    return false
                } catch (error) {
                    console.log('Erro ao fazer o login')
                    throw error
                }
            },
            signup: async (registerData: RegisterInput) => {
                try {
                    const { data } = await apolloClient.mutate({
                        mutation: REGISTER,
                        variables: {
                            data: {
                                name: registerData.name,
                                email: registerData.email,
                                password: registerData.password
                            }
                        }
                    })
                    if(data?.register) {
                        const { token, refreshToken = null, user } = data.register
                        set({ 
                            token, 
                            refreshToken,
                            user: {
                                id: user.id,
                                name: user.name,
                                email: user.email,
                                createdAt: user.createdAt,
                                updatedAt: user.updatedAt
                            }, 
                            isAuthenticated: true
                        })
                        return true
                    }
                    return false
                } catch (error) {
                    console.log('Erro ao fazer o cadastro')
                    throw error
                }
            },
            logout: () => {
                set({
                    user: null,
                    token: null,
                    refreshToken: null,
                    isAuthenticated: false
                })
            },
            updateUser: (updateData) => {
                set((state) => ({
                    user: state.user ? { ...state.user, ...updateData } : null
                }))
            }
        }),
        {
            name: 'auth-storage',
        }
    )
)