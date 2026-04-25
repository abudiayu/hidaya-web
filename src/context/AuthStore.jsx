import { createContext, useContext, useState } from 'react'

const AuthContext = createContext({
  currentUser: null,
  login: () => ({ success: false }),
  logout: () => {},
})

// Teacher credentials — login with t01/pass01, t02/pass02, etc.
export const TEACHER_ACCOUNTS = [
  { id: 'T001', loginId: 't01', password: 'pass01', name: 'Mr. Ali',    subject: 'Mathematics', img: 'https://i.pravatar.cc/80?img=13' },
  { id: 'T002', loginId: 't02', password: 'pass02', name: 'Ms. Sara',   subject: 'Science',     img: 'https://i.pravatar.cc/80?img=44' },
  { id: 'T003', loginId: 't03', password: 'pass03', name: 'Mr. Omar',   subject: 'English',     img: 'https://i.pravatar.cc/80?img=59' },
  { id: 'T004', loginId: 't04', password: 'pass04', name: 'Ms. Fatima', subject: 'History',     img: 'https://i.pravatar.cc/80?img=47' },
]

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)

  const login = (loginId, password, role) => {
    if (role === 'teacher') {
      const teacher = TEACHER_ACCOUNTS.find(
        t => t.loginId.toLowerCase() === loginId.toLowerCase() && t.password === password
      )
      if (teacher) {
        setCurrentUser({ ...teacher, role: 'teacher' })
        return { success: true, user: teacher }
      }
      // Demo fallback — any ID still works, default to T001
      const fallback = TEACHER_ACCOUNTS[0]
      setCurrentUser({ ...fallback, role: 'teacher' })
      return { success: true, user: fallback, demo: true }
    }
    // Other roles — just set a generic user
    setCurrentUser({ role, name: role.charAt(0).toUpperCase() + role.slice(1) })
    return { success: true }
  }

  const logout = () => setCurrentUser(null)

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
