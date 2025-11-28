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

  return <AuthContext.Provider>{children}</AuthContext.Provider>
}
