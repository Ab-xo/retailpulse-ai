import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { api } from '@api/client'

export interface User {
  id: string
  email: string
  full_name: string | null
  role: 'admin' | 'manager' | 'operator' | 'viewer'
  is_active: boolean
  is_superuser: boolean
  organization_id: string
}

export interface AuthState {
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null

  // Actions
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  refreshAccessToken: () => Promise<void>
  setUser: (user: User) => void
  clearError: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: true,
      error: null,

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null })
        try {
          const response = await api.post('/auth/login', { email, password })
          const { access_token, refresh_token, user } = response.data

          // Store tokens
          api.defaults.headers.common['Authorization'] = `Bearer ${access_token}`

          set({
            user,
            accessToken: access_token,
            refreshToken: refresh_token,
            isAuthenticated: true,
            isLoading: false,
          })
        } catch (error: any) {
          set({
            error: error.response?.data?.detail || 'Login failed',
            isLoading: false,
          })
          throw error
        }
      },

      logout: () => {
        delete api.defaults.headers.common['Authorization']
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
        })
      },

      refreshAccessToken: async () => {
        const { refreshToken } = get()
        if (!refreshToken) {
          get().logout()
          return
        }

        try {
          const response = await api.post('/auth/refresh', { refresh_token: refreshToken })
          const { access_token } = response.data

          api.defaults.headers.common['Authorization'] = `Bearer ${access_token}`

          set({ accessToken: access_token })
        } catch {
          get().logout()
        }
      },

      setUser: (user: User) => {
        set({ user })
      },

      clearError: () => {
        set({ error: null })
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.accessToken) {
          api.defaults.headers.common['Authorization'] = `Bearer ${state.accessToken}`
        }
        state?.setIsLoading?.(false)
      },
    }
  )
)

// Add a method to set loading state after rehydration
useAuthStore.setIsLoading = (loading: boolean) => {
  useAuthStore.setState({ isLoading: loading })
}