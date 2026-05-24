import React from 'react'
import { MainLayout } from '../components/MainLayout'
import { Icon } from '../components/Icon'

export const Dashboard: React.FC = () => {
  return (
    <MainLayout>
      <div className="p-lg max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex justify-between items-end mb-lg">
          <div>
            <h1 className="text-2xl font-bold text-primary mb-xs">Welcome back, Admin</h1>
            <p className="text-sm text-on-surface-variant">Here's what's happening with your contracts today.</p>
          </div>
          <button className="bg-primary text-on-primary px-lg py-md rounded-lg hover:opacity-90 transition-opacity flex items-center gap-sm">
            <Icon name="file_download" />
            <span>Export Report</span>
          </button>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md mb-lg">
          {/* Stats Cards */}
          {[
            { label: 'Total Contracts', value: '248', icon: 'description', color: 'bg-primary' },
            { label: 'Pending Review', value: '32', icon: 'pending_actions', color: 'bg-orange-500' },
            { label: 'Approved', value: '156', icon: 'check_circle', color: 'bg-green-500' },
            { label: 'Extraction Progress', value: '85%', icon: 'trending_up', color: 'bg-blue-500' },
          ].map((stat, i) => (
            <div key={i} className="bg-surface-container-lowest border border-outline-variant rounded-lg p-lg shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-on-surface-variant mb-xs">{stat.label}</p>
                  <p className="text-2xl font-bold text-primary">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-md rounded-lg text-white`}>
                  <Icon name={stat.icon} className="text-[24px]" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-md">
          {/* Recent Contracts */}
          <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-lg p-lg shadow-sm">
            <h2 className="text-lg font-bold text-primary mb-md">Recent Contracts</h2>
            <div className="space-y-sm">
              {[
                { title: 'Service Agreement 2024', date: '2024-05-23', status: 'approved' },
                { title: 'NDA - Tech Consulting', date: '2024-05-22', status: 'pending' },
                { title: 'Software License Agreement', date: '2024-05-21', status: 'approved' },
              ].map((contract, i) => (
                <div key={i} className="flex items-center justify-between p-md border border-outline-variant rounded-lg hover:bg-surface-container-high transition-colors">
                  <div className="flex items-center gap-md">
                    <Icon name="description" className="text-primary text-[24px]" />
                    <div>
                      <p className="font-medium text-on-surface">{contract.title}</p>
                      <p className="text-xs text-on-surface-variant">{contract.date}</p>
                    </div>
                  </div>
                  <span className={`px-md py-xs rounded-full text-xs font-medium ${
                    contract.status === 'approved'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-lg shadow-sm">
            <h2 className="text-lg font-bold text-primary mb-md">Quick Actions</h2>
            <div className="space-y-sm">
              {[
                { label: 'Upload Contract', icon: 'cloud_upload' },
                { label: 'View Extractions', icon: 'psychology' },
                { label: 'Pending Approvals', icon: 'fact_check' },
                { label: 'Archive Search', icon: 'inventory_2' },
              ].map((action, i) => (
                <button
                  key={i}
                  className="w-full flex items-center gap-md p-md bg-surface-container hover:bg-surface-container-high border border-outline-variant rounded-lg transition-colors text-on-surface"
                >
                  <Icon name={action.icon} className="text-primary text-[20px]" />
                  <span className="text-sm">{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
