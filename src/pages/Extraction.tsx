import React, { useState } from 'react'
import { MainLayout } from '../components/MainLayout'
import { Icon } from '../components/Icon'

export const Extraction: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<string | null>(null)

  const parameters = [
    { id: '1', name: 'Contract Value', type: 'Currency', category: 'Financial', required: true },
    { id: '2', name: 'Start Date', type: 'Date', category: 'Dates', required: true },
    { id: '3', name: 'End Date', type: 'Date', category: 'Dates', required: true },
    { id: '4', name: 'Payment Terms', type: 'Text', category: 'Financial', required: false },
    { id: '5', name: 'Renewal Clause', type: 'Boolean', category: 'Terms', required: false },
    { id: '6', name: 'Termination Clause', type: 'Text', category: 'Terms', required: true },
    { id: '7', name: 'Jurisdiction', type: 'Text', category: 'Legal', required: true },
    { id: '8', name: 'Confidentiality Period', type: 'Duration', category: 'Legal', required: false },
  ]

  const recentExtractions = [
    { id: '1', document: 'Service Agreement 2024', status: 'completed', date: '2024-05-23', extracted: 8 },
    { id: '2', document: 'NDA - Tech Consulting', status: 'processing', date: '2024-05-22', extracted: 5 },
    { id: '3', document: 'Software License', status: 'completed', date: '2024-05-21', extracted: 7 },
  ]

  return (
    <MainLayout>
      <div className="p-lg max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-lg">
          <h1 className="text-2xl font-bold text-primary mb-xs">Data Extraction & Mapping</h1>
          <p className="text-sm text-on-surface-variant">Configure extraction parameters and manage AI-powered data extraction</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
          {/* Left: Parameter Management */}
          <div className="lg:col-span-2">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-lg shadow-sm mb-lg">
              <div className="flex justify-between items-center mb-md">
                <h2 className="text-lg font-bold text-primary">Master Parameters</h2>
                <button className="bg-primary text-on-primary px-md py-xs rounded-lg hover:opacity-90 transition-opacity flex items-center gap-sm text-sm">
                  <Icon name="add" />
                  <span>Add Parameter</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-surface-container border-b border-outline-variant">
                    <tr>
                      <th className="px-md py-md text-left text-sm font-bold text-on-surface">Parameter Name</th>
                      <th className="px-md py-md text-left text-sm font-bold text-on-surface">Type</th>
                      <th className="px-md py-md text-left text-sm font-bold text-on-surface">Category</th>
                      <th className="px-md py-md text-left text-sm font-bold text-on-surface">Required</th>
                      <th className="px-md py-md text-center text-sm font-bold text-on-surface">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {parameters.map((param) => (
                      <tr key={param.id} className="border-b border-outline-variant hover:bg-surface-container-high transition-colors">
                        <td className="px-md py-md text-sm font-medium text-on-surface">{param.name}</td>
                        <td className="px-md py-md text-sm text-on-surface-variant">
                          <span className="bg-surface-container px-sm py-xs rounded text-xs">{param.type}</span>
                        </td>
                        <td className="px-md py-md text-sm text-on-surface-variant">{param.category}</td>
                        <td className="px-md py-md text-sm">
                          {param.required ? (
                            <span className="text-green-600 font-medium">✓ Yes</span>
                          ) : (
                            <span className="text-gray-400">No</span>
                          )}
                        </td>
                        <td className="px-md py-md">
                          <div className="flex justify-center gap-sm">
                            <button className="p-xs hover:bg-surface-container rounded-lg transition-colors">
                              <Icon name="edit" className="text-on-surface-variant hover:text-primary text-[18px]" />
                            </button>
                            <button className="p-xs hover:bg-surface-container rounded-lg transition-colors">
                              <Icon name="delete" className="text-on-surface-variant hover:text-error text-[18px]" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Extractions */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-lg shadow-sm">
              <h2 className="text-lg font-bold text-primary mb-md">Recent Extractions</h2>
              <div className="space-y-sm">
                {recentExtractions.map((extraction) => (
                  <div key={extraction.id} className="flex items-center justify-between p-md border border-outline-variant rounded-lg hover:bg-surface-container-high transition-colors">
                    <div className="flex items-center gap-md flex-1">
                      <Icon name="description" className="text-primary text-[24px]" />
                      <div className="flex-1">
                        <p className="font-medium text-on-surface">{extraction.document}</p>
                        <p className="text-xs text-on-surface-variant">{extraction.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-on-surface">{extraction.extracted} fields</p>
                        <span className={`text-xs px-md py-xs rounded-full ${
                          extraction.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {extraction.status === 'completed' ? 'Completed' : 'Processing'}
                        </span>
                      </div>
                    </div>
                    <button className="ml-md p-xs hover:bg-surface-container rounded-lg transition-colors">
                      <Icon name="arrow_forward" className="text-on-surface-variant hover:text-primary text-[20px]" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Quick Stats */}
          <div className="flex flex-col gap-lg">
            {/* Stats */}
            {[
              { label: 'Total Parameters', value: '32', icon: 'settings', color: 'bg-blue-500' },
              { label: 'Extractions Today', value: '12', icon: 'trending_up', color: 'bg-green-500' },
              { label: 'Accuracy Rate', value: '94%', icon: 'verified', color: 'bg-purple-500' },
            ].map((stat, i) => (
              <div key={i} className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md shadow-sm">
                <div className="flex items-start justify-between mb-sm">
                  <p className="text-sm text-on-surface-variant">{stat.label}</p>
                  <div className={`${stat.color} p-sm rounded text-white`}>
                    <Icon name={stat.icon} className="text-[18px]" />
                  </div>
                </div>
                <p className="text-xl font-bold text-primary">{stat.value}</p>
              </div>
            ))}

            {/* File Upload */}
            <div className="bg-surface-container-lowest border-2 border-dashed border-outline-variant rounded-lg p-lg shadow-sm text-center cursor-pointer hover:border-primary transition-colors">
              <Icon name="cloud_upload" className="text-primary text-[32px] mx-auto mb-sm" />
              <p className="font-medium text-on-surface mb-xs">Upload Contract</p>
              <p className="text-xs text-on-surface-variant mb-md">Drag and drop or click to browse</p>
              <input type="file" className="hidden" />
              <button className="w-full bg-primary text-on-primary px-md py-xs rounded-lg hover:opacity-90 transition-opacity text-sm">
                Select File
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
