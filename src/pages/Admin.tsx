import React from 'react'
import { MainLayout } from '../components/MainLayout'
import { Icon } from '../components/Icon'

export const Admin: React.FC = () => {
  return (
    <MainLayout>
      <div className="p-lg max-w-[1400px] mx-auto">
        <div className="mb-lg">
          <h1 className="text-2xl font-bold text-primary mb-xs">Administration Panel</h1>
          <p className="text-sm text-on-surface-variant">System configuration and user management</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          {[
            { title: 'User Management', icon: 'people', desc: 'Add, edit, and manage system users' },
            { title: 'System Settings', icon: 'settings', desc: 'Configure extraction parameters' },
            { title: 'Audit Logs', icon: 'history', desc: 'View system activity and changes' },
            { title: 'Integration Settings', icon: 'api', desc: 'Configure third-party integrations' },
          ].map((item, i) => (
            <div key={i} className="bg-surface-container-lowest border border-outline-variant rounded-lg p-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-start justify-between mb-md">
                <div>
                  <h3 className="text-lg font-bold text-primary mb-xs">{item.title}</h3>
                  <p className="text-sm text-on-surface-variant">{item.desc}</p>
                </div>
                <div className="bg-primary p-md rounded-lg text-on-primary">
                  <Icon name={item.icon} className="text-[24px]" />
                </div>
              </div>
              <button className="text-primary text-sm font-medium hover:underline flex items-center gap-xs">
                <span>Open</span>
                <Icon name="arrow_forward" className="text-[16px]" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  )
}
