// Implemented Phase 2A
import { createContext, useContext } from 'react'

const CourseContext = createContext(null)

export function CourseProvider({ children }) {
  return <CourseContext.Provider value={{}}>{children}</CourseContext.Provider>
}

export function useCourseContext() {
  return useContext(CourseContext)
}
