import React from 'react'
import { MainLayout } from '../components/MainLayout'
import { Icon } from '../components/Icon'

export const ApprovalQueue: React.FC = () => {
  const approvals = [
    { id: '1', contract: 'Service Agreement 2024', reviewer: 'John Smith', status: 'pending', submitted: '2024-05-23', due: '2024-05-25' },
    { id: '2', contract: 'NDA - Tech Consulting', reviewer: 'Sarah Johnson', status: 'approved', submitted: '2024-05-22', due: '2024-05-24' },
    { id: '3', contract: 'Software License', reviewer: 'Mike Chen', status: 'pending', submitted: '2024-05-21', due: '2024-05-26' },
  ]

  return (
    <MainLayout>
      <div className="p-lg max-w-[1400px] mx-auto">
        <div className="mb-lg">
          <h1 className="text-2xl font-bold text-primary mb-xs">Approval Queue</h1>
          <p className="text-sm text-on-surface-variant">Manage contract approvals and track reviewer progress</p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-surface-container border-b border-outline-variant">
                <tr>
                  <th className="px-md py-md text-left text-sm font-bold text-on-surface">Contract</th>
                  <th className="px-md py-md text-left text-sm font-bold text-on-surface">Reviewer</th>
                  <th className="px-md py-md text-left text-sm font-bold text-on-surface">Status</th>
                  <th className="px-md py-md text-left text-sm font-bold text-on-surface">Submitted</th>
                  <th className="px-md py-md text-left text-sm font-bold text-on-surface">Due Date</th>
                  <th className="px-md py-md text-center text-sm font-bold text-on-surface">Actions</th>
                </tr>
              </thead>
              <tbody>
                {approvals.map((approval) => (
                  <tr key={approval.id} className="border-b border-outline-variant hover:bg-surface-container-high transition-colors">
                    <td className="px-md py-md">
                      <div className="flex items-center gap-md">
                        <Icon name="description" className="text-primary text-[20px]" />
                        <span className="font-medium text-on-surface">{approval.contract}</span>
                      </div>
                    </td>
                    <td className="px-md py-md text-sm text-on-surface-variant">{approval.reviewer}</td>
                    <td className="px-md py-md">
                      <span className={`px-md py-xs rounded-full text-xs font-medium ${
                        approval.status === 'approved'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {approval.status.charAt(0).toUpperCase() + approval.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-md py-md text-sm text-on-surface-variant">{approval.submitted}</td>
                    <td className="px-md py-md text-sm text-on-surface-variant">{approval.due}</td>
                    <td className="px-md py-md">
                      <div className="flex justify-center gap-sm">
                        <button className="px-md py-xs bg-primary text-on-primary rounded-lg text-xs hover:opacity-90 transition-opacity">
                          Approve
                        </button>
                        <button className="px-md py-xs bg-error text-on-error rounded-lg text-xs hover:opacity-90 transition-opacity">
                          Reject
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
