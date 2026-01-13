import { useState } from "react"
import { useQuery } from "@blitzjs/rpc"
import getStudents from "@/students/queries/get-students.query"

const ITEMS_PER_PAGE = 5

export const useStudentList = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [currentTab, setCurrentTab] = useState<"MINE" | "ALL">("MINE")
  const [currentPage, setCurrentPage] = useState(0)

  const [data, { isLoading, refetch }] = useQuery(
    getStudents,
    {
      search: searchTerm,
      tab: currentTab,
      page: currentPage,
      perPage: ITEMS_PER_PAGE,
    },
    {
      suspense: false,
      refetchOnWindowFocus: false,
    }
  )

  const students = data?.students || []
  const totalCount = data?.count || 0
  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE)
  const handleTabChange = (tab: "MINE" | "ALL") => {
    setCurrentTab(tab)
    setCurrentPage(0)
  }

  const handleSearchChange = (val: string) => {
    setSearchTerm(val)
    setCurrentPage(0)
  }

  return {
    students,
    searchTerm,
    setSearchTerm: handleSearchChange,
    currentTab,
    setCurrentTab: handleTabChange,
    currentPage,
    setCurrentPage,
    totalPages,
    totalCount,
    isLoading,
    refetch,
    isEmpty: students.length === 0 && searchTerm === "" && currentTab === "MINE",
    isNotFound: students.length === 0 && searchTerm !== "",
  }
}
