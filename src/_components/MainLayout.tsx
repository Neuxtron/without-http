import type { ReactNode } from "react"

interface MainLayoutProps {
  children?: ReactNode
}
export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <main className="flex h-screen">
      {/* Sidebar */}
      <div className="bg-neutral-800 w-64 h-full sticky"></div>
      
      <div className="flex-1 h-full overflow-auto">
        {children}
      </div>
    </main>
  )
}
