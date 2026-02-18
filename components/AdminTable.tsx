'use client'
import { Restaurant } from '@/lib/types'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'

const STATUS_LABEL: Record<string, string> = {
  pending: '⏳ ממתין',
  approved: '✅ מאושר',
  rejected: '❌ נדחה',
}

const STATUS_BG: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  approved: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
}

const CUISINE_LABEL: Record<string, string> = {
  meat: '🥩 בשרי',
  dairy: '🧀 חלבי',
  parve: '🥦 פרווה',
}

export default function AdminTable({ restaurants }: { restaurants: Restaurant[] }) {
  const [data, setData] = useState(restaurants)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  async function updateStatus(id: string, status: string) {
    await supabase.from('restaurants').update({ status }).eq('id', id)
    setData(prev => prev.map(r => r.id === id ? { ...r, status: status as any } : r))
  }

  const filtered = data.filter(r => {
    if (filter !== 'all' && r.status !== filter) return false
    if (search && !r.name.includes(search) && !r.city.includes(search)) return false
    return true
  })

  const counts = {
    all: data.length,
    pending: data.filter(r => r.status === 'pending').length,
    approved: data.filter(r => r.status === 'approved').length,
    rejected: data.filter(r => r.status === 'rejected').length,
  }

  return (
    <div>
      {/* פילטר וחיפוש */}
      <div className="flex gap-3 mb-4 items-center flex-wrap">
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
          {Object.entries({ all: 'הכל', pending: 'ממתינים', approved: 'מאושרים', rejected: 'נדחו' }).map(([key, label]) => (
            <button key={key} onClick={() => setFilter(key)}
              className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${filter === key ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>
              {label} ({counts[key as keyof typeof counts]})
            </button>
          ))}
        </div>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="חפש שם או עיר..."
          className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 text-right border-b border-gray-100">
            <tr>
              <th className="px-4 py-3 font-medium">שם</th>
              <th className="px-4 py-3 font-medium">עיר</th>
              <th className="px-4 py-3 font-medium">מטבח</th>
              <th className="px-4 py-3 font-medium">הכשר</th>
              <th className="px-4 py-3 font-medium">סטטוס</th>
              <th className="px-4 py-3 font-medium">פעולות</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map(r => (
              <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-900">{r.name}</td>
                <td className="px-4 py-3 text-gray-500">{r.city}</td>
                <td className="px-4 py-3">{CUISINE_LABEL[r.cuisine_type]}</td>
                <td className="px-4 py-3 text-gray-500 text-xs">
                  {r.certifications?.map(c => c.certifier?.name).join(', ') || '—'}
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${STATUS_BG[r.status]}`}>
                    {STATUS_LABEL[r.status]}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2 items-center">
                    <a href={`/admin/restaurants/${r.id}/edit`}
                      className="text-blue-600 hover:underline text-xs font-medium">
                      עריכה
                    </a>
                    {r.status !== 'approved' && (
                      <button onClick={() => updateStatus(r.id, 'approved')}
                        className="text-green-600 hover:underline text-xs">
                        אשר
                      </button>
                    )}
                    {r.status !== 'rejected' && (
                      <button onClick={() => updateStatus(r.id, 'rejected')}
                        className="text-red-500 hover:underline text-xs">
                        דחה
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">אין תוצאות</div>
        )}
      </div>
    </div>
  )
}
