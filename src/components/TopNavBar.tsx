import React from 'react'
import { Icon } from './Icon'

interface TopNavBarProps {
  onSearchChange?: (value: string) => void
  searchPlaceholder?: string
}

export const TopNavBar: React.FC<TopNavBarProps> = ({ 
  onSearchChange, 
  searchPlaceholder = 'Search contracts...' 
}) => {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface-container-lowest flex justify-between items-center h-14 px-lg w-full border-b border-outline-variant">
      <div className="flex items-center gap-lg">
        <span className="text-lg font-bold text-primary">ContractLens Manager</span>
        <nav className="hidden md:flex gap-md items-center">
          <a className="text-sm text-on-surface-variant pb-2 hover:text-primary transition-colors cursor-pointer" href="/">
            Dashboard
          </a>
          <a className="text-sm text-on-surface-variant pb-2 hover:text-primary transition-colors cursor-pointer" href="/repository">
            Repository
          </a>
          <a className="text-sm text-on-surface-variant pb-2 hover:text-primary transition-colors cursor-pointer" href="/approvals">
            Approvals
          </a>
        </nav>
      </div>
      <div className="flex items-center gap-md">
        <div className="relative hidden lg:block">
          <Icon name="search" className="absolute left-sm top-1/2 -translate-y-1/2 text-outline text-[20px]" />
          <input
            className="bg-surface-container-low border-none rounded-lg pl-xl pr-md py-xs text-sm w-64 focus:ring-1 focus:ring-primary outline-none"
            placeholder={searchPlaceholder}
            type="text"
            onChange={(e) => onSearchChange?.(e.target.value)}
          />
        </div>
        <button className="bg-primary text-on-primary px-md py-xs rounded-lg text-sm hover:opacity-90 transition-opacity">
          Upload
        </button>
        <Icon name="notifications" className="text-on-surface-variant cursor-pointer hover:text-primary" />
        <Icon name="settings" className="text-on-surface-variant cursor-pointer hover:text-primary" />
        <div className="w-8 h-8 rounded-full overflow-hidden border border-outline-variant bg-primary-container flex items-center justify-center text-on-primary-container font-bold">
          U
        </div>
      </div>
    </header>
  )
}
