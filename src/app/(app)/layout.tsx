"use client"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-[280px] bg-transparent overflow-y-auto flex-shrink-0"></aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto m-2 bg-white border border-gray-200 rounded-lg">
        {children}
      </main>
    </div>
  )
}
