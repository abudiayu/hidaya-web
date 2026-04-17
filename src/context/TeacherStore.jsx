import { createContext, useContext, useState } from 'react'

const TeacherStoreContext = createContext(null)

// Seed data — daily topics submitted by teachers
const seedTopics = [
  { id: 1, teacherId: 'T001', teacherName: 'Mr. Ali',    subject: 'Math',    date: '2026-04-17', title: 'Quadratic Equations', desc: 'Introduced the quadratic formula and solved 10 practice problems with the class.', submittedAt: '08:45 AM' },
  { id: 2, teacherId: 'T001', teacherName: 'Mr. Ali',    subject: 'Math',    date: '2026-04-16', title: 'Factoring Polynomials', desc: 'Covered factoring by grouping and difference of squares.', submittedAt: '09:10 AM' },
  { id: 3, teacherId: 'T002', teacherName: 'Ms. Sara',   subject: 'Science', date: '2026-04-17', title: 'Cell Division — Mitosis', desc: 'Explained the 4 phases of mitosis with diagrams. Students completed a labeling worksheet.', submittedAt: '08:30 AM' },
  { id: 4, teacherId: 'T002', teacherName: 'Ms. Sara',   subject: 'Science', date: '2026-04-16', title: 'DNA Structure', desc: 'Covered the double helix model and base pairing rules.', submittedAt: '08:55 AM' },
  { id: 5, teacherId: 'T003', teacherName: 'Mr. Omar',   subject: 'English', date: '2026-04-15', title: 'Argumentative Essay', desc: 'Introduced the structure of argumentative essays. Students drafted thesis statements.', submittedAt: '10:00 AM' },
  { id: 6, teacherId: 'T004', teacherName: 'Ms. Fatima', subject: 'History', date: '2026-04-17', title: 'Ottoman Empire — Rise', desc: 'Discussed the founding of the Ottoman Empire and early expansion under Osman I.', submittedAt: '09:20 AM' },
  { id: 7, teacherId: 'T004', teacherName: 'Ms. Fatima', subject: 'History', date: '2026-04-16', title: 'Byzantine Empire Fall', desc: 'Covered the fall of Constantinople in 1453 and its historical significance.', submittedAt: '09:05 AM' },
]

const seedFeedback = []

export function TeacherStoreProvider({ children }) {
  const [topics, setTopics] = useState(seedTopics)
  const [feedback, setFeedback] = useState(seedFeedback)
  const [actions, setActions] = useState([])
  const [studentResults, setStudentResults] = useState([])

  const addTopic = (topic) => {
    setTopics(prev => [{ ...topic, id: Date.now() }, ...prev])
  }

  const addFeedback = (entry) => {
    setFeedback(prev => [{ ...entry, id: Date.now(), date: new Date().toLocaleDateString() }, ...prev])
    setActions(prev => [{ ...entry, id: Date.now(), type: 'feedback', date: new Date().toLocaleString() }, ...prev])
  }

  const logAction = (entry) => {
    setActions(prev => [{ ...entry, id: Date.now(), date: new Date().toLocaleString() }, ...prev])
  }

  const submitResults = (results) => {
    setStudentResults(prev => {
      const filtered = prev.filter(r => r.subject !== results.subject)
      return [...filtered, results]
    })
  }

  return (
    <TeacherStoreContext.Provider value={{ topics, feedback, actions, studentResults, addTopic, addFeedback, logAction, submitResults }}>
      {children}
    </TeacherStoreContext.Provider>
  )
}

export const useTeacherStore = () => useContext(TeacherStoreContext)
