export const extractAnswerValue = (answer: unknown): string | null => {
  if (typeof answer === "object" && answer !== null && "text" in answer) {
    return (answer as { text: string }).text
  }
  if (typeof answer === "object" && answer !== null && "value" in answer) {
    return (answer as { value: string }).value
  }
  if (typeof answer === "string") {
    return answer
  }
  return null
}
