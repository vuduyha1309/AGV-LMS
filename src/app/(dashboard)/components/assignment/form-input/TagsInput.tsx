"use client"

import { X } from "lucide-react"
import { useRef, useState } from "react"

interface TagsInputProps {
  label?: string
  value: string[]
  onChange: (tags: string[]) => void
  placeholder?: string
  required?: boolean
  error?: string
  helperText?: string
}

export function TagsInput({
  label,
  value = [],
  onChange,
  placeholder = "Nhập tag và bấm Tab hoặc Enter",
  required,
  error,
  helperText,
}: TagsInputProps) {
  const [inputValue, setInputValue] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  const handleAddTag = () => {
    const trimmedValue = inputValue.trim()
    if (trimmedValue && !value.includes(trimmedValue) && value.length < 4) {
      onChange([...value, trimmedValue])
      setInputValue("")
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      e.preventDefault()
      handleAddTag()
    } else if (e.key === "Enter") {
      e.preventDefault()
      handleAddTag()
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    onChange(value.filter((tag) => tag !== tagToRemove))
  }

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
          <span className="text-gray-500 font-normal ml-1">({value.length}/4)</span>
        </label>
      )}

      <div className="relative">
        <div
          className={`flex items-center gap-2 px-3 py-2 h-10 bg-input-bg border border-input-border/30 rounded-full focus-within:ring-2 focus-within:ring-primary hover:border-input-border transition-colors overflow-hidden ${
            error ? "border-red-500" : ""
          }`}
        >
          {value.map((tag) => (
            <div
              key={tag}
              className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-200 text-gray-700 rounded text-sm font-medium whitespace-nowrap flex-shrink-0"
            >
              <span className="max-w-[80px] truncate" title={tag}>
                {tag.length > 6 ? `${tag.slice(0, 4)}..` : tag}
              </span>
              <button
                type="button"
                onClick={() => handleRemoveTag(tag)}
                className="hover:text-gray-600 focus:outline-none ml-1"
                aria-label={`Xóa tag ${tag}`}
              >
                <X size={14} />
              </button>
            </div>
          ))}

          {value.length < 4 && (
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={value.length === 0 ? placeholder : ""}
              maxLength={15}
              className="flex-1 min-w-[120px] text-sm bg-transparent focus:outline-none placeholder:text-gray-600 placeholder:font-medium"
            />
          )}
        </div>
      </div>

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      {helperText && !error && <p className="text-gray-500 text-sm mt-1">{helperText}</p>}
    </div>
  )
}
