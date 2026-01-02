export const CourseStatusBadge = ({ status }: { status: string }) => {
  const styles = {
    PUBLISHED: "bg-primary/10 text-primary border-primary/20",
    DRAFT: "bg-muted text-muted-foreground border-border",
    ARCHIVED: "bg-destructive/10 text-destructive border-destructive/20",
  }

  const label: Record<string, string> = {
    PUBLISHED: "Đã xuất bản",
    DRAFT: "Bản nháp",
    ARCHIVED: "Lưu trữ",
  }

  const currentStyle = styles[status as keyof typeof styles] || styles.DRAFT

  return (
    <span
      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${currentStyle} shadow-sm whitespace-nowrap`}
    >
      {label[status] || status}
    </span>
  )
}
