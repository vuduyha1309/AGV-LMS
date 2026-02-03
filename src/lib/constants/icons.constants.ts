import { TripleCircleIcon } from "@/components/ui/triple-circle-icon"
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  CircleCheckBig,
  CirclePlay,
  Clipboard,
  Clock,
  Download,
  Eye,
  EyeOff,
  FileCheck,
  FileText,
  Filter,
  Funnel,
  HelpCircle,
  Info,
  MessageCircle,
  Plus,
  Save,
  Search,
  Settings,
  SquarePen,
  Star,
  Trash2,
  TrendingUp,
  TriangleAlert,
  Upload,
  UserPlus,
  Users,
  X,
} from "lucide-react"

export const SEARCH_FILTER_ICONS = {
  SEARCH: Search,
  FILTER: Filter,
}

export const ASSIGNMENT_TABLE_ICONS = {
  FILE_TEXT: FileText,
  CALENDAR: Calendar,
  USERS: Users,
}

export const FORM_HEADER_ICONS = {
  CHEVRON_LEFT: ChevronLeft,
  ARROW_LEFT: ArrowLeft,
}

export const ASSIGNMENT_PAGE_ICONS = {
  CHEVRON_UP: ChevronUp,
  CHEVRON_DOWN: ChevronDown,
  PLUS: Plus,
  SAVE: Save,
  FILE_TEXT: FileText,
  CALENDAR: Calendar,
  CLOCK: Clock,
  CLIPBOARD: Clipboard,
  SETTINGS: Settings,
  UPLOAD: Upload,
  TRASH: Trash2,
  TRIPLE_CIRCLE: TripleCircleIcon,
  EYE: Eye,
  EYE_OFF: EyeOff,
  X: X,
  STAR: Star,
  DOWNLOAD: Download,
  CHECK: Check,
}

export const FILE_UPLOAD_ICONS = {
  UPLOAD: Upload,
  TRASH: Trash2,
  DOWNLOAD: Download,
} as const

export const LESSON_TYPE_ICONS = {
  VIDEO: CirclePlay,
  TEXT: FileText,
  QUIZ: HelpCircle,
  ASSIGNMENT: SquarePen,
  CHECK_COMPLETE: CircleCheckBig,
} as const

export const COURSE_STUDENTS_ICONS = {
  ADD_STUDENT: UserPlus,
} as const

export const GRADEBOOK_ICONS = {
  EXPORT: Download,
  FILTER: Funnel,
  TRENDING: TrendingUp,
} as const

export const COURSE_EDIT_ICONS = {
  PREVIEW: Eye,
  SAVE: Save,
} as const

export const NOTIFICATION_ICONS = {
  CircleCheckBig,
  Info,
  MessageCircle,
  Clock,
  UserPlus,
  FileCheck,
  TriangleAlert,
}
