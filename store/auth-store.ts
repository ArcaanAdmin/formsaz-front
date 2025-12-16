import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { User, Organization } from "@/types/form"

interface AuthState {
  user: User | null
  organization: Organization | null
  isAuthenticated: boolean
  isLoading: boolean

  // Actions
  setUser: (user: User | null) => void
  setOrganization: (org: Organization | null) => void
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  register: (name: string, email: string, password: string) => Promise<void>
}

// Mock user for demo
const mockUser: User = {
  id: "user_1",
  email: "demo@formflow.io",
  name: "Demo User",
  role: "owner",
  organizationId: "org_1",
}

const mockOrganization: Organization = {
  id: "org_1",
  name: "Demo Organization",
  slug: "demo-org",
  members: [mockUser],
  plan: "pro",
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      organization: null,
      isAuthenticated: false,
      isLoading: false,

      setUser: (user) => set({ user, isAuthenticated: !!user }),

      setOrganization: (organization) => set({ organization }),

      login: async (email, password) => {
        set({ isLoading: true })
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))
        set({
          user: mockUser,
          organization: mockOrganization,
          isAuthenticated: true,
          isLoading: false,
        })
      },

      logout: () => {
        set({
          user: null,
          organization: null,
          isAuthenticated: false,
        })
      },

      register: async (name, email, password) => {
        set({ isLoading: true })
        await new Promise((resolve) => setTimeout(resolve, 1000))
        const newUser = { ...mockUser, name, email }
        set({
          user: newUser,
          organization: { ...mockOrganization, members: [newUser] },
          isAuthenticated: true,
          isLoading: false,
        })
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        organization: state.organization,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
)
