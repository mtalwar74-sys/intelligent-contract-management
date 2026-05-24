import React, { ReactNode } from 'react'
import { TopNavBar } from './TopNavBar'
import { Sidebar } from './Sidebar'

interface MainLayoutProps {
  children: ReactNode
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="h-screen flex flex-col">
      <TopNavBar />
      <div className="flex flex-1 overflow-hidden pt-14">
        <Sidebar />
        <main className="ml-sidebar-width flex-1 overflow-auto bg-background">
          {children}
        </main>
      </div>
    </div>
  )
}
