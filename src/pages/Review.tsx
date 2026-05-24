import React from 'react'
import { MainLayout } from '../components/MainLayout'
import { Icon } from '../components/Icon'

export const Review: React.FC = () => {
  const pendingReviews = [
    { id: '1', contract: 'Service Agreement 2024', reviewer: 'Jane Doe', priority: 'high', submitted: '2024-05-22' },
    { id: '2', contract: 'NDA - Tech Consulting', reviewer: 'Bob Wilson', priority: 'medium', submitted: '2024-05-21' },
    { id: '3', contract: 'Employment Contract', reviewer: 'Alice Brown', priority: 'high', submitted: '2024-05-20' },
  ]

  return (
    <MainLayout>
      <div className="p-lg max-w-[1400px] mx-auto">
        <div className="mb-lg">
          <h1 className="text-2xl font-bold text-primary mb-xs">Review Management</h1>
          <p className="text-sm text-on-surface-variant">Track and manage contract reviews</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-md mb-lg">
          {[
            { label: 'Pending Reviews', count: 24, color: 'bg-blue-500' },
            { label: 'In Progress', count: 12, color: 'bg-orange-500' },
            { label: 'Completed', count: 156, color: 'bg-green-500' },
          ].map((stat, i) => (
            <div key={i} className="bg-surface-container-lowest border border-outline-variant rounded-lg p-lg shadow-sm">
              <p className="text-sm text-on-surface-variant mb-xs">{stat.label}</p>
              <div className="flex items-end justify-between">
                <p className="text-2xl font-bold text-primary">{stat.count}</p>
                <div className={`${stat.color} p-md rounded-lg text-white`}>
                  <Icon name="article" className="text-[24px]" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-surface-container border-b border-outline-variant">
                <tr>
                  <th className="px-md py-md text-left text-sm font-bold text-on-surface">Contract</th>
                  <th className="px-md py-md text-left text-sm font-bold text-on-surface">Assigned To</th>
                  <th className="px-md py-md text-left text-sm font-bold text-on-surface">Priority</th>
                  <th className="px-md py-md text-left text-sm font-bold text-on-surface">Submitted</th>
                  <th className="px-md py-md text-center text-sm font-bold text-on-surface">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingReviews.map((review) => (
                  <tr key={review.id} className="border-b border-outline-variant hover:bg-surface-container-high transition-colors">
                    <td className="px-md py-md">
                      <div className="flex items-center gap-md">
                        <Icon name="description" className="text-primary text-[20px]" />
                        <span className="font-medium text-on-surface">{review.contract}</span>
                      </div>
                    </td>
                    <td className="px-md py-md text-sm text-on-surface-variant">{review.reviewer}</td>
                    <td className="px-md py-md">
                      <span className={`px-md py-xs rounded-full text-xs font-medium ${
                        review.priority === 'high'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {review.priority.charAt(0).toUpperCase() + review.priority.slice(1)}
                      </span>
                    </td>
                    <td className="px-md py-md text-sm text-on-surface-variant">{review.submitted}</td>
                    <td className="px-md py-md">
                      <div className="flex justify-center gap-sm">
                        <button className="p-xs hover:bg-surface-container rounded-lg transition-colors">
                          <Icon name="edit" className="text-on-surface-variant hover:text-primary text-[18px]" />
                        </button>
                        <button className="p-xs hover:bg-surface-container rounded-lg transition-colors">
                          <Icon name="eye" className="text-on-surface-variant hover:text-primary text-[18px]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
