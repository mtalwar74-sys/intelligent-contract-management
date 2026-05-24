import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Icon } from './Icon'

interface NavItem {
  icon: string
  label: string
  href: string
  id: string
}

const navItems: NavItem[] = [
  { icon: 'dashboard', label: 'Analytics', href: '/', id: 'analytics' },
  { icon: 'description', label: 'Contracts', href: '/repository', id: 'contracts' },
  { icon: 'psychology', label: 'Extraction', href: '/extraction', id: 'extraction' },
  { icon: 'admin_panel_settings', label: 'Admin', href: '/admin', id: 'admin' },
  { icon: 'fact_check', label: 'Review', href: '/review', id: 'review' },
  { icon: 'inventory_2', label: 'Archive', href: '/archive', id: 'archive' },
]

export const Sidebar: React.FC = () => {
  const location = useLocation()

  const isActive = (href: string) => {
    if (href === '/' && location.pathname === '/') return true
    if (href !== '/' && location.pathname.startsWith(href)) return true
    return false
  }

  return (
    <aside className="fixed left-0 top-14 h-[calc(100vh-3.5rem)] w-sidebar-width z-40 bg-surface border-r border-outline-variant flex flex-col py-md px-sm gap-xs">
      <div className="px-sm mb-md">
        <div className="flex items-center gap-sm mb-xs">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-on-primary">
            <Icon name="gavel" className="text-[20px]" />
          </div>
          <div>
            <h2 className="font-bold text-primary leading-tight">ContractLens</h2>
            <p className="text-xs text-on-surface-variant">Enterprise Tier</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 flex flex-col gap-xs">
        {navItems.map((item) => (
          <Link
            key={item.id}
            to={item.href}
            className={`flex items-center gap-md px-sm py-md rounded-lg transition-all ${
              isActive(item.href)
                ? 'bg-secondary-container text-on-secondary-container font-bold'
                : 'text-secondary hover:bg-surface-container-high'
            }`}
          >
            <Icon name={item.icon} className="text-[20px]" />
            <span className="text-sm">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="border-t border-outline-variant pt-sm mt-auto flex flex-col gap-xs">
        <a
          className="flex items-center gap-md px-sm py-md text-secondary hover:bg-surface-container-high rounded-lg transition-all"
          href="#"
        >
          <Icon name="help" className="text-[20px]" />
          <span className="text-sm">Support</span>
        </a>
        <a
          className="flex items-center gap-md px-sm py-md text-secondary hover:bg-surface-container-high rounded-lg transition-all"
          href="#"
        >
          <Icon name="logout" className="text-[20px]" />
          <span className="text-sm">Logout</span>
        </a>
      </div>
    </aside>
  )
}
