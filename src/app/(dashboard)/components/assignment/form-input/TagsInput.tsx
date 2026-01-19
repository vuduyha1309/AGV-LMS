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
    if (trimmedValue && !value.includes(trimmedValue)) {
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
        </label>
      )}

      <div className="space-y-2">
        {value.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {value.map((tag) => (
              <div
                key={tag}
                className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-900 rounded-full text-sm font-medium"
              >
                <span>{tag}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  className="hover:text-blue-700 focus:outline-none"
                  aria-label={`Xóa tag ${tag}`}
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        )}

        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`w-full px-3 py-2 text-sm bg-input-bg border border-input-border/30 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-input-border transition-colors placeholder:text-gray-600 placeholder:font-medium ${
            error ? "border-red-500" : ""
          }`}
        />
      </div>

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
      {helperText && !error && <p className="text-gray-500 text-sm mt-1">{helperText}</p>}
    </div>
  )
}
