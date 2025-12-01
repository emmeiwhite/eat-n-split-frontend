import { createContext, useContext, useState, useEffect } from 'react'

import { api } from '../api'
import type { User } from '../types'

type AuthContextType = {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

// Step-1: Create Context
const AuthContext = createContext<AuthContextType | null>(null)

// Step-2: Create AuthProvider

function AuthProvider({
  children
}: {
  children: React.ReactNode
}): React.FC<{ children: React.ReactNode }> {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  // Hydrate on mount - calls GET /api/auth/me

  useEffect(() => {
    let mounted = true

    const load = async () => {
      try {
        const res = await api.get('/api/auth/me') // backend must read session cookie
        if (mounted) setUser(res.data.user)
      } catch (error) {
        //   not logged in or session invalid
        if (mounted) setUser(null)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    load()

    //   Cleanup function
    return () => {
      mounted = false
    }
  })

  // B) Behaviour
  async function login(email: string, password: string) {}

  return <AuthContext.Provider>{children}</AuthContext.Provider>
}
