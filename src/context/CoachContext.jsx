// Implemented Phase 2D
import { createContext, useContext } from 'react'

const CoachContext = createContext(null)

export function CoachProvider({ children }) {
  return <CoachContext.Provider value={{}}>{children}</CoachContext.Provider>
}

export function useCoachContext() {
  return useContext(CoachContext)
}
