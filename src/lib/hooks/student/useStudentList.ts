import getStudents from "@/app/(dashboard)/data/queries/students/get-students.query"
import { useQuery } from "@blitzjs/rpc"
import { useState } from "react"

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
      // refetchOnWindowFocus: true,
      // refetchInterval: 3000,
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
    isEmpty: !isLoading && students.length === 0 && searchTerm === "",
    isNotFound: !isLoading && students.length === 0 && searchTerm !== "",
  }
}
