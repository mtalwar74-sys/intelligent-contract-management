import { create } from 'zustand'
import type { User } from './types'

interface AppState {
  currentUser: User | null
  isLoggedIn: boolean
  login: (user: User) => void
  logout: () => void
}

export const useAppStore = create<AppState>((set) => ({
  currentUser: null,
  isLoggedIn: false,
  login: (user: User) => set({ currentUser: user, isLoggedIn: true }),
  logout: () => set({ currentUser: null, isLoggedIn: false }),
}))
