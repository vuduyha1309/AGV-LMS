import { useState, useMemo } from "react"
import { useQuery } from "@blitzjs/rpc"
import getStudents from "@/students/queries/get-students.query"

export const useStudentList = () => {
  const [searchTerm, setSearchTerm] = useState("")

  const [data] = useQuery(getStudents, { search: searchTerm })
  const students = useMemo(() => data || [], [data])

  const filteredStudents = useMemo(() => {
    const lowerTerm = searchTerm.toLowerCase()
    return students.filter(
      (s) => s.name?.toLowerCase().includes(lowerTerm) || s.email.toLowerCase().includes(lowerTerm)
    )
  }, [students, searchTerm])

  return {
    students: filteredStudents,
    searchTerm,
    setSearchTerm,
    isEmpty: students.length === 0 && searchTerm === "",
    isNotFound: students.length > 0 && filteredStudents.length === 0,
  }
}
