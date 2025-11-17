'use client'

import { useState, useEffect } from 'react'
import { FileText, Shield, Users, Activity, Plus, Search, Filter } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const [stats, setStats] = useState({
    totalDocuments: 0,
    activeWorkflows: 0,
    pendingApprovals: 0,
    recentActivities: 0,
  })
  const [documents, setDocuments] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  useEffect(() => {
    fetchStats()
    fetchDocuments()
  }, [])

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/stats')
      if (res.ok) {
        const data = await res.json()
        setStats(data)
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    }
  }

  const fetchDocuments = async () => {
    try {
      const res = await fetch('/api/documents')
      if (res.ok) {
        const data = await res.json()
        setDocuments(data)
      }
    } catch (error) {
      console.error('Failed to fetch documents:', error)
    }
  }

  const filteredDocuments = documents.filter((doc: any) => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.documentNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === 'all' || doc.documentType?.type === filterType
    return matchesSearch && matchesFilter
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-blue-900 text-white p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Shield className="w-8 h-8" />
            Pharmaceutical DMS
          </h1>
          <div className="flex gap-4">
            <Link href="/documents/new" className="bg-blue-700 hover:bg-blue-600 px-4 py-2 rounded-lg flex items-center gap-2">
              <Plus className="w-4 h-4" />
              New Document
            </Link>
            <Link href="/document-types" className="bg-blue-700 hover:bg-blue-600 px-4 py-2 rounded-lg">
              Document Types
            </Link>
            <Link href="/workflows" className="bg-blue-700 hover:bg-blue-600 px-4 py-2 rounded-lg">
              Workflows
            </Link>
            <Link href="/audit-trail" className="bg-blue-700 hover:bg-blue-600 px-4 py-2 rounded-lg">
              Audit Trail
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Documents</p>
                <p className="text-3xl font-bold text-blue-900">{stats.totalDocuments}</p>
              </div>
              <FileText className="w-12 h-12 text-blue-500" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Active Workflows</p>
                <p className="text-3xl font-bold text-green-900">{stats.activeWorkflows}</p>
              </div>
              <Activity className="w-12 h-12 text-green-500" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Pending Approvals</p>
                <p className="text-3xl font-bold text-orange-900">{stats.pendingApprovals}</p>
              </div>
              <Users className="w-12 h-12 text-orange-500" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Recent Activities</p>
                <p className="text-3xl font-bold text-purple-900">{stats.recentActivities}</p>
              </div>
              <Shield className="w-12 h-12 text-purple-500" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Document Repository</h2>
            <div className="flex gap-4">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search documents..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <select
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="Manual">Manual</option>
                <option value="Procedure">Procedure</option>
                <option value="Process">Process</option>
                <option value="Work Instruction">Work Instruction</option>
                <option value="Policy">Policy</option>
                <option value="Checklist">Checklist</option>
                <option value="Format">Format</option>
                <option value="Template">Template</option>
                <option value="Masters">Masters</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b-2 border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Document Number</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Title</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Version</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Type</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Security</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Effective Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDocuments.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-4 py-8 text-center text-gray-500">
                      No documents found. Create your first document to get started.
                    </td>
                  </tr>
                ) : (
                  filteredDocuments.map((doc: any) => (
                    <tr key={doc.id} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm">{doc.documentNumber}</td>
                      <td className="px-4 py-3 text-sm font-medium">{doc.title}</td>
                      <td className="px-4 py-3 text-sm">{doc.version}</td>
                      <td className="px-4 py-3 text-sm">{doc.documentType?.type || 'N/A'}</td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          doc.status === 'Approved' ? 'bg-green-100 text-green-800' :
                          doc.status === 'Draft' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {doc.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          doc.securityLevel === 'Confidential' ? 'bg-red-100 text-red-800' :
                          doc.securityLevel === 'Restricted' ? 'bg-orange-100 text-orange-800' :
                          doc.securityLevel === 'Internal' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {doc.securityLevel}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        {doc.effectiveFrom ? new Date(doc.effectiveFrom).toLocaleDateString() : 'N/A'}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <Link href={`/documents/${doc.id}`} className="text-blue-600 hover:text-blue-800 mr-3">
                          View
                        </Link>
                        <Link href={`/documents/${doc.id}/edit`} className="text-green-600 hover:text-green-800">
                          Edit
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Compliance Standards</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">21 CFR Part 11</h4>
              <p className="text-sm text-gray-600">Electronic records and signatures compliance</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">ISO 9001</h4>
              <p className="text-sm text-gray-600">Quality management systems</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">ICH Q7 / GMP</h4>
              <p className="text-sm text-gray-600">Good manufacturing practices</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
