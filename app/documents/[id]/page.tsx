'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, FileText, Clock, Shield, Users, Edit, CheckCircle } from 'lucide-react'

export default function DocumentView() {
  const params = useParams()
  const [document, setDocument] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('details')

  useEffect(() => {
    if (params.id) {
      fetchDocument()
    }
  }, [params.id])

  const fetchDocument = async () => {
    try {
      const res = await fetch(`/api/documents/${params.id}`)
      if (res.ok) {
        const data = await res.json()
        setDocument(data)
      }
    } catch (error) {
      console.error('Failed to fetch document:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading document...</div>
      </div>
    )
  }

  if (!document) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Document not found</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-blue-900 text-white p-4 shadow-lg">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 hover:text-blue-200">
              <ArrowLeft className="w-5 h-5" />
              Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold">Document Details</h1>
          </div>
          <Link
            href={`/documents/${params.id}/edit`}
            className="bg-blue-700 hover:bg-blue-600 px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Edit Document
          </Link>
        </div>
      </nav>

      <div className="container mx-auto p-6">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-3xl font-bold mb-2">{document.title}</h2>
                <p className="text-blue-100 text-lg">{document.documentNumber}</p>
              </div>
              <div className="text-right">
                <span
                  className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                    document.status === 'Approved'
                      ? 'bg-green-500'
                      : document.status === 'Draft'
                      ? 'bg-yellow-500'
                      : 'bg-blue-500'
                  }`}
                >
                  {document.status}
                </span>
                <div className="mt-2">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs ${
                      document.securityLevel === 'Confidential'
                        ? 'bg-red-500'
                        : document.securityLevel === 'Restricted'
                        ? 'bg-orange-500'
                        : document.securityLevel === 'Internal'
                        ? 'bg-blue-500'
                        : 'bg-gray-500'
                    }`}
                  >
                    <Shield className="w-3 h-3 inline mr-1" />
                    {document.securityLevel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-b border-gray-200">
            <div className="flex gap-6 px-6">
              <button
                onClick={() => setActiveTab('details')}
                className={`py-4 px-2 border-b-2 font-medium ${
                  activeTab === 'details'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
              >
                <FileText className="w-4 h-4 inline mr-2" />
                Details
              </button>
              <button
                onClick={() => setActiveTab('audit')}
                className={`py-4 px-2 border-b-2 font-medium ${
                  activeTab === 'audit'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
              >
                <Clock className="w-4 h-4 inline mr-2" />
                Audit Trail ({document.auditLogs?.length || 0})
              </button>
              <button
                onClick={() => setActiveTab('signatures')}
                className={`py-4 px-2 border-b-2 font-medium ${
                  activeTab === 'signatures'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
              >
                <CheckCircle className="w-4 h-4 inline mr-2" />
                Signatures ({document.signatures?.length || 0})
              </button>
              <button
                onClick={() => setActiveTab('workflows')}
                className={`py-4 px-2 border-b-2 font-medium ${
                  activeTab === 'workflows'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
              >
                <Users className="w-4 h-4 inline mr-2" />
                Workflows ({document.workflows?.length || 0})
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'details' && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Version</label>
                    <p className="text-lg font-semibold">{document.version}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Document Type</label>
                    <p className="text-lg font-semibold">{document.documentType?.type || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Category</label>
                    <p className="text-lg font-semibold">{document.category}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Created By</label>
                    <p className="text-lg">{document.createdBy?.name || 'Unknown'}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(document.dateCreated).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Issued By</label>
                    <p className="text-lg">{document.issuedBy?.name || 'Not issued'}</p>
                    {document.issuerRole && (
                      <p className="text-sm text-gray-500">{document.issuerRole}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Date of Issue</label>
                    <p className="text-lg">
                      {document.dateOfIssue
                        ? new Date(document.dateOfIssue).toLocaleDateString()
                        : 'Not issued'}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Effective From</label>
                    <p className="text-lg">
                      {document.effectiveFrom
                        ? new Date(document.effectiveFrom).toLocaleDateString()
                        : 'N/A'}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Next Issue Date</label>
                    <p className="text-lg">
                      {document.dateOfNextIssue
                        ? new Date(document.dateOfNextIssue).toLocaleDateString()
                        : 'N/A'}
                    </p>
                  </div>
                </div>

                {document.content && (
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">Content</label>
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <pre className="whitespace-pre-wrap text-sm">{document.content}</pre>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'audit' && (
              <div>
                <h3 className="text-xl font-bold mb-4">Audit Trail</h3>
                <div className="space-y-4">
                  {document.auditLogs && document.auditLogs.length > 0 ? (
                    document.auditLogs.map((log: any) => (
                      <div key={log.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <span className="font-semibold text-blue-900">{log.action}</span>
                            <span className="text-gray-600 ml-2">by {log.user.name}</span>
                          </div>
                          <span className="text-sm text-gray-500">
                            {new Date(log.timestamp).toLocaleString()}
                          </span>
                        </div>
                        {log.ipAddress && (
                          <p className="text-sm text-gray-500">IP: {log.ipAddress}</p>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500">No audit logs available</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'signatures' && (
              <div>
                <h3 className="text-xl font-bold mb-4">Electronic Signatures</h3>
                <div className="space-y-4">
                  {document.signatures && document.signatures.length > 0 ? (
                    document.signatures.map((sig: any) => (
                      <div key={sig.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <span className="font-semibold text-green-900">
                              {sig.user.name}
                            </span>
                            <span className="text-gray-600 ml-2">({sig.meaning})</span>
                          </div>
                          <span className="text-sm text-gray-500">
                            {new Date(sig.signedAt).toLocaleString()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">Reason: {sig.reason}</p>
                        <p className="text-xs text-gray-500 font-mono">Hash: {sig.hash}</p>
                        {sig.verified && (
                          <span className="inline-block mt-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                            Verified
                          </span>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500">No signatures recorded</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'workflows' && (
              <div>
                <h3 className="text-xl font-bold mb-4">Workflows</h3>
                <div className="space-y-4">
                  {document.workflows && document.workflows.length > 0 ? (
                    document.workflows.map((workflow: any) => (
                      <div key={workflow.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-semibold text-lg">{workflow.name}</h4>
                            <p className="text-sm text-gray-600">
                              Stage {workflow.currentStage} of {workflow.totalStages}
                            </p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-sm ${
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
                          <div className="space-y-2">
                            {workflow.actions.map((action: any) => (
                              <div
                                key={action.id}
                                className="flex justify-between items-center bg-gray-50 p-3 rounded"
                              >
                                <div>
                                  <span className="font-medium">{action.actionType}</span>
                                  <span className="text-gray-600 ml-2">
                                    - {action.user.name}
                                  </span>
                                  {action.comments && (
                                    <p className="text-sm text-gray-500 mt-1">
                                      {action.comments}
                                    </p>
                                  )}
                                </div>
                                <span
                                  className={`px-2 py-1 rounded text-xs ${
                                    action.status === 'Completed'
                                      ? 'bg-green-100 text-green-800'
                                      : 'bg-yellow-100 text-yellow-800'
                                  }`}
                                >
                                  {action.status}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500">No workflows defined</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
