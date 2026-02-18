'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import { Region, Certifier } from '@/lib/types'
import { Suspense } from 'react'

const CUISINE_OPTIONS = [
  { value: 'meat', label: '🥩 בשרי' },
  { value: 'dairy', label: '🧀 חלבי' },
  { value: 'parve', label: '🥦 פרווה' },
]

const TYPE_OPTIONS = [
  { value: 'restaurant', label: 'מסעדה' },
  { value: 'cafe', label: 'קפה' },
  { value: 'pizza', label: 'פיצה' },
  { value: 'sushi', label: 'סושי' },
  { value: 'burger', label: 'המבורגר' },
  { value: 'hummus', label: 'חומוס' },
  { value: 'bakery', label: 'מאפייה' },
  { value: 'bar', label: 'בר' },
]

function FilterPanelInner({ regions, certifiers }: { regions: Region[]; certifiers: Certifier[] }) {
  const router = useRouter()
  const params = useSearchParams()

  function setFilter(key: string, value: string | null) {
    const current = new URLSearchParams(params.toString())
    if (value) current.set(key, value)
    else current.delete(key)
    router.push(`/?${current.toString()}`)
  }

  function toggle(key: string, current_value: string) {
    const curr = params.get(key)
    setFilter(key, curr === current_value ? null : current_value)
  }

  const active = 'bg-green-100 text-green-800 font-semibold'
  const inactive = 'hover:bg-gray-100 text-gray-700'

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 space-y-5 sticky top-20 border border-gray-100">

      {/* אזור */}
      <div>
        <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">אזור</h3>
        <div className="space-y-0.5">
          <button onClick={() => setFilter('region', null)}
            className={`block w-full text-right px-3 py-1.5 rounded-lg text-sm ${!params.get('region') ? active : inactive}`}>
            🇮🇱 כל הארץ
          </button>
          {regions.map(r => (
            <button key={r.id} onClick={() => toggle('region', String(r.id))}
              className={`block w-full text-right px-3 py-1.5 rounded-lg text-sm ${params.get('region') === String(r.id) ? active : inactive}`}>
              {r.name}
            </button>
          ))}
        </div>
      </div>

      {/* מטבח */}
      <div>
        <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">מטבח</h3>
        <div className="space-y-0.5">
          {CUISINE_OPTIONS.map(o => (
            <button key={o.value} onClick={() => toggle('cuisine', o.value)}
              className={`block w-full text-right px-3 py-1.5 rounded-lg text-sm ${params.get('cuisine') === o.value ? active : inactive}`}>
              {o.label}
            </button>
          ))}
        </div>
      </div>

      {/* סוג */}
      <div>
        <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">סוג מסעדה</h3>
        <div className="space-y-0.5">
          {TYPE_OPTIONS.map(o => (
            <button key={o.value} onClick={() => toggle('type', o.value)}
              className={`block w-full text-right px-3 py-1.5 rounded-lg text-sm ${params.get('type') === o.value ? active : inactive}`}>
              {o.label}
            </button>
          ))}
        </div>
      </div>

      {/* גוף כשר */}
      <div>
        <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">גוף כשר</h3>
        <div className="space-y-0.5">
          {certifiers.map(c => (
            <button key={c.id} onClick={() => toggle('certifier', String(c.id))}
              className={`block w-full text-right px-3 py-1.5 rounded-lg text-sm ${params.get('certifier') === String(c.id) ? active : inactive}`}>
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* פילטרים נוספים */}
      <div>
        <h3 className="font-bold text-gray-800 mb-2 text-sm uppercase tracking-wide">כשרות מיוחדת</h3>
        <div className="space-y-1.5">
          {[
            { key: 'glatt', label: 'גלאט' },
            { key: 'chalav', label: 'חלב ישראל' },
          ].map(f => (
            <label key={f.key} className="flex items-center gap-2 cursor-pointer text-sm">
              <input type="checkbox"
                checked={!!params.get(f.key)}
                onChange={e => setFilter(f.key, e.target.checked ? 'true' : null)}
                className="accent-green-700 w-4 h-4" />
              <span>{f.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* נקה */}
      {params.toString() && (
        <button onClick={() => router.push('/')}
          className="w-full text-sm text-gray-500 hover:text-red-600 py-2 border border-gray-200 rounded-lg hover:border-red-200 transition-colors">
          ✕ נקה פילטרים
        </button>
      )}
    </div>
  )
}

export default function FilterPanel({ regions, certifiers }: { regions: Region[]; certifiers: Certifier[] }) {
  return (
    <Suspense fallback={<div className="w-60 h-96 bg-white rounded-2xl animate-pulse" />}>
      <FilterPanelInner regions={regions} certifiers={certifiers} />
    </Suspense>
  )
}
