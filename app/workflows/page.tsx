'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, Activity } from 'lucide-react'

export default function Workflows() {
  const [workflows, setWorkflows] = useState([])

  useEffect(() => {
    fetchWorkflows()
  }, [])

  const fetchWorkflows = async () => {
    try {
      const res = await fetch('/api/workflows')
      if (res.ok) {
        const data = await res.json()
        setWorkflows(data)
      }
    } catch (error) {
      console.error('Failed to fetch workflows:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-blue-900 text-white p-4 shadow-lg">
        <div className="container mx-auto flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 hover:text-blue-200">
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>
          <h1 className="text-2xl font-bold">Workflows</h1>
        </div>
      </nav>

      <div className="container mx-auto p-6">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Activity className="w-6 h-6 text-blue-600" />
              Active Workflows
            </h2>
          </div>

          <div className="p-6">
            {workflows.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Activity className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p className="text-lg">No workflows found</p>
                <p className="text-sm mt-2">Workflows will appear here when documents enter review processes</p>
              </div>
            ) : (
              <div className="space-y-4">
                {workflows.map((workflow: any) => (
                  <div key={workflow.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold">{workflow.name}</h3>
                        <p className="text-sm text-gray-600">
                          Document: {workflow.document.documentNumber} - {workflow.document.title}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                          Stage {workflow.currentStage} of {workflow.totalStages}
                        </p>
                      </div>
                      <span
                        className={`px-4 py-2 rounded-full text-sm font-semibold ${
                          workflow.status === 'Completed'
                            ? 'bg-green-100 text-green-800'
                            : workflow.status === 'Pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {workflow.status}
                      </span>
                    </div>

                    {workflow.actions && workflow.actions.length > 0 && (
                      <div className="space-y-2 mt-4">
                        <h4 className="font-semibold text-sm text-gray-700">Actions:</h4>
                        {workflow.actions.map((action: any) => (
                          <div
                            key={action.id}
                            className="flex justify-between items-center bg-gray-50 p-3 rounded"
                          >
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{action.actionType}</span>
                                <span className="text-sm text-gray-500">
                                  (Stage {action.stage})
                                </span>
                              </div>
                              <p className="text-sm text-gray-600 mt-1">
                                Assigned to: {action.user.name}
                              </p>
                              {action.comments && (
                                <p className="text-sm text-gray-500 mt-1 italic">
                                  {action.comments}
                                </p>
                              )}
                            </div>
                            <div className="text-right">
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                  action.status === 'Completed'
                                    ? 'bg-green-100 text-green-800'
                                    : action.status === 'In Progress'
                                    ? 'bg-blue-100 text-blue-800'
                                    : 'bg-yellow-100 text-yellow-800'
                                }`}
                              >
                                {action.status}
                              </span>
                              {action.completedAt && (
                                <p className="text-xs text-gray-500 mt-1">
                                  {new Date(action.completedAt).toLocaleDateString()}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-4 flex gap-4 text-xs text-gray-500">
                      <span>Created: {new Date(workflow.createdAt).toLocaleDateString()}</span>
                      {workflow.completedAt && (
                        <span>Completed: {new Date(workflow.completedAt).toLocaleDateString()}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
