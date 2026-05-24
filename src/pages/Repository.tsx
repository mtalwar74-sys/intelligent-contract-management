import React, { useState } from 'react'
import { MainLayout } from '../components/MainLayout'
import { Icon } from '../components/Icon'

export const Repository: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')

  const contracts = [
    { id: '1', title: 'Service Agreement 2024', status: 'approved', date: '2024-05-23', type: 'Service', size: '2.4 MB' },
    { id: '2', title: 'NDA - Tech Consulting', status: 'review', date: '2024-05-22', type: 'NDA', size: '1.8 MB' },
    { id: '3', title: 'Software License Agreement', status: 'approved', date: '2024-05-21', type: 'License', size: '3.1 MB' },
    { id: '4', title: 'Employment Contract Template', status: 'draft', date: '2024-05-20', type: 'Employment', size: '0.9 MB' },
    { id: '5', title: 'Vendor Agreement - Supply Chain', status: 'approved', date: '2024-05-19', type: 'Vendor', size: '2.7 MB' },
  ]

  const filteredContracts = contracts.filter(
    (c) =>
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.type.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-700'
      case 'review':
        return 'bg-blue-100 text-blue-700'
      case 'draft':
        return 'bg-gray-100 text-gray-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <MainLayout>
      <div className="p-lg max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-lg">
          <div>
            <h1 className="text-2xl font-bold text-primary mb-xs">Contract Repository</h1>
            <p className="text-sm text-on-surface-variant">Manage and search all contracts in the system</p>
          </div>
          <button className="bg-primary text-on-primary px-lg py-md rounded-lg hover:opacity-90 transition-opacity flex items-center gap-sm">
            <Icon name="add" />
            <span>Upload Contract</span>
          </button>
        </div>

        {/* Filters and Search */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md mb-lg flex gap-md items-center">
          <div className="flex-1 relative">
            <Icon name="search" className="absolute left-md top-1/2 -translate-y-1/2 text-outline" />
            <input
              type="text"
              placeholder="Search by title, type, or date..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant rounded-lg pl-xl pr-md py-sm outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <select className="bg-surface-container-low border border-outline-variant rounded-lg px-md py-sm outline-none focus:ring-1 focus:ring-primary">
            <option>All Types</option>
            <option>Service</option>
            <option>NDA</option>
            <option>License</option>
            <option>Employment</option>
          </select>
          <select className="bg-surface-container-low border border-outline-variant rounded-lg px-md py-sm outline-none focus:ring-1 focus:ring-primary">
            <option>All Status</option>
            <option>Approved</option>
            <option>Review</option>
            <option>Draft</option>
          </select>
        </div>

        {/* Contracts Table */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-surface-container border-b border-outline-variant">
                <tr>
                  <th className="px-md py-md text-left text-sm font-bold text-on-surface">Title</th>
                  <th className="px-md py-md text-left text-sm font-bold text-on-surface">Type</th>
                  <th className="px-md py-md text-left text-sm font-bold text-on-surface">Status</th>
                  <th className="px-md py-md text-left text-sm font-bold text-on-surface">Date</th>
                  <th className="px-md py-md text-left text-sm font-bold text-on-surface">Size</th>
                  <th className="px-md py-md text-center text-sm font-bold text-on-surface">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredContracts.map((contract) => (
                  <tr key={contract.id} className="border-b border-outline-variant hover:bg-surface-container-high transition-colors">
                    <td className="px-md py-md">
                      <div className="flex items-center gap-md">
                        <Icon name="description" className="text-primary text-[20px]" />
                        <span className="font-medium text-on-surface">{contract.title}</span>
                      </div>
                    </td>
                    <td className="px-md py-md text-sm text-on-surface-variant">{contract.type}</td>
                    <td className="px-md py-md">
                      <span className={`px-md py-xs rounded-full text-xs font-medium ${getStatusColor(contract.status)}`}>
                        {contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-md py-md text-sm text-on-surface-variant">{contract.date}</td>
                    <td className="px-md py-md text-sm text-on-surface-variant">{contract.size}</td>
                    <td className="px-md py-md">
                      <div className="flex justify-center gap-sm">
                        <button className="p-xs hover:bg-surface-container rounded-lg transition-colors">
                          <Icon name="visibility" className="text-on-surface-variant hover:text-primary text-[20px]" />
                        </button>
                        <button className="p-xs hover:bg-surface-container rounded-lg transition-colors">
                          <Icon name="download" className="text-on-surface-variant hover:text-primary text-[20px]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="mt-md flex items-center justify-between">
          <p className="text-sm text-on-surface-variant">Showing {filteredContracts.length} contracts</p>
          <div className="flex gap-xs">
            <button className="px-md py-xs border border-outline-variant rounded-lg hover:bg-surface-container transition-colors">
              Previous
            </button>
            <button className="px-md py-xs border border-outline-variant rounded-lg hover:bg-surface-container transition-colors">
              1
            </button>
            <button className="px-md py-xs border border-outline-variant rounded-lg hover:bg-surface-container transition-colors">
              2
            </button>
            <button className="px-md py-xs border border-outline-variant rounded-lg hover:bg-surface-container transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
