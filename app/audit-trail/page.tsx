'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, Shield, Search } from 'lucide-react'

export default function AuditTrail() {
  const [auditLogs, setAuditLogs] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchAuditLogs()
  }, [])

  const fetchAuditLogs = async () => {
    try {
      const res = await fetch('/api/audit-logs')
      if (res.ok) {
        const data = await res.json()
        setAuditLogs(data)
      }
    } catch (error) {
      console.error('Failed to fetch audit logs:', error)
    }
  }

  const filteredLogs = auditLogs.filter((log: any) => {
    const searchLower = searchTerm.toLowerCase()
    return (
      log.action.toLowerCase().includes(searchLower) ||
      log.user.name.toLowerCase().includes(searchLower) ||
      log.document.documentNumber.toLowerCase().includes(searchLower) ||
      log.document.title.toLowerCase().includes(searchLower)
    )
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-blue-900 text-white p-4 shadow-lg">
        <div className="container mx-auto flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 hover:text-blue-200">
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </Link>
          <h1 className="text-2xl font-bold">Audit Trail</h1>
        </div>
      </nav>

      <div className="container mx-auto p-6">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-bold">21 CFR Part 11 Compliance Audit Trail</h2>
            </div>
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search audit logs..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="p-6">
            {filteredLogs.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <Shield className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p className="text-lg">
                  {searchTerm ? 'No matching audit logs found' : 'No audit logs available'}
                </p>
                <p className="text-sm mt-2">
                  All document activities will be automatically logged here
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredLogs.map((log: any) => (
                  <div
                    key={log.id}
                    className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              log.action === 'CREATE'
                                ? 'bg-green-100 text-green-800'
                                : log.action === 'UPDATE'
                                ? 'bg-blue-100 text-blue-800'
                                : log.action === 'DELETE'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {log.action}
                          </span>
                          <span className="font-semibold text-gray-900">
                            {log.user.name}
                          </span>
                          <span className="text-gray-500 text-sm">
                            ({log.user.email})
                          </span>
                        </div>

                        <div className="mb-2">
                          <span className="text-sm text-gray-600">Document: </span>
                          <Link
                            href={`/documents/${log.documentId}`}
                            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                          >
                            {log.document.documentNumber} - {log.document.title}
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm text-gray-500">
                          {log.ipAddress && (
                            <div>
                              <span className="font-medium">IP Address:</span> {log.ipAddress}
                            </div>
                          )}
                          <div>
                            <span className="font-medium">Timestamp:</span>{' '}
                            {new Date(log.timestamp).toLocaleString()}
                          </div>
                        </div>

                        {log.userAgent && (
                          <div className="text-xs text-gray-400 mt-2 truncate">
                            User Agent: {log.userAgent}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-blue-50 border-t border-blue-200 p-4">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="text-sm text-blue-900">
                <p className="font-semibold mb-1">Regulatory Compliance</p>
                <p className="text-blue-800">
                  This audit trail is maintained in accordance with 21 CFR Part 11 requirements for
                  electronic records and electronic signatures. All entries are timestamped,
                  immutable, and include user identification and action details.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
