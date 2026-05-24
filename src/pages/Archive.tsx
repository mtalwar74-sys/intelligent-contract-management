import React, { useState } from 'react'
import { MainLayout } from '../components/MainLayout'
import { Icon } from '../components/Icon'

export const Archive: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')

  const archived = [
    { id: '1', title: 'Contract - 2022 Q4', archived: '2023-01-15', size: '2.4 MB', category: 'Completed' },
    { id: '2', title: 'NDA - Expired', archived: '2023-02-20', size: '1.8 MB', category: 'Expired' },
    { id: '3', title: 'Agreement - Terminated', archived: '2023-03-10', size: '3.1 MB', category: 'Terminated' },
    { id: '4', title: 'License - Old Version', archived: '2023-04-05', size: '0.9 MB', category: 'Superseded' },
  ]

  return (
    <MainLayout>
      <div className="p-lg max-w-[1400px] mx-auto">
        <div className="mb-lg">
          <h1 className="text-2xl font-bold text-primary mb-xs">Contract Archive</h1>
          <p className="text-sm text-on-surface-variant">Access and manage archived contracts</p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md mb-lg flex gap-md items-center">
          <div className="flex-1 relative">
            <Icon name="search" className="absolute left-md top-1/2 -translate-y-1/2 text-outline" />
            <input
              type="text"
              placeholder="Search archived contracts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant rounded-lg pl-xl pr-md py-sm outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <select className="bg-surface-container-low border border-outline-variant rounded-lg px-md py-sm outline-none focus:ring-1 focus:ring-primary">
            <option>All Categories</option>
            <option>Completed</option>
            <option>Expired</option>
            <option>Terminated</option>
            <option>Superseded</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
          {archived.map((item) => (
            <div key={item.id} className="bg-surface-container-lowest border border-outline-variant rounded-lg p-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-md">
                <div className="flex items-start gap-md flex-1">
                  <Icon name="archive" className="text-on-surface-variant text-[24px] mt-xs" />
                  <div>
                    <h3 className="font-medium text-on-surface">{item.title}</h3>
                    <p className="text-xs text-on-surface-variant mt-xs">Archived: {item.archived}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mb-md border-t border-outline-variant pt-md">
                <span className="text-xs text-on-surface-variant">{item.size}</span>
                <span className={`px-md py-xs rounded-full text-xs font-medium ${
                  item.category === 'Completed'
                    ? 'bg-green-100 text-green-700'
                    : item.category === 'Expired'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {item.category}
                </span>
              </div>

              <div className="flex gap-sm">
                <button className="flex-1 px-md py-xs bg-surface-container border border-outline-variant rounded-lg hover:bg-surface-container-high transition-colors text-sm font-medium flex items-center justify-center gap-xs">
                  <Icon name="download" className="text-[16px]" />
                  Download
                </button>
                <button className="flex-1 px-md py-xs bg-surface-container border border-outline-variant rounded-lg hover:bg-surface-container-high transition-colors text-sm font-medium flex items-center justify-center gap-xs">
                  <Icon name="visibility" className="text-[16px]" />
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  )
}
