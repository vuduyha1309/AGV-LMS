export const getQuestionType = (content: unknown): string | null => {
  if (typeof content === "object" && content !== null && "type" in content) {
    return (content as { type?: string }).type || null
  }
  return null
}
