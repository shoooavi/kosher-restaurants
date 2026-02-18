'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Restaurant, Region, Certifier } from '@/lib/types'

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
  { value: 'bar', label: 'בר' },
  { value: 'bakery', label: 'מאפייה' },
  { value: 'other', label: 'אחר' },
]

export default function RestaurantForm({
  restaurant,
  regions,
  certifiers,
}: {
  restaurant?: Restaurant
  regions: Region[]
  certifiers: Certifier[]
}) {
  const router = useRouter()
  const isEdit = !!restaurant

  const [form, setForm] = useState({
    name: restaurant?.name || '',
    address: restaurant?.address || '',
    city: restaurant?.city || '',
    region_id: restaurant?.region_id || '',
    phone: restaurant?.phone || '',
    website: restaurant?.website || '',
    cuisine_type: restaurant?.cuisine_type || 'meat',
    restaurant_type: restaurant?.restaurant_type || 'restaurant',
    is_glatt: restaurant?.is_glatt || false,
    chalav_israel: restaurant?.chalav_israel || false,
    bishul_israel: restaurant?.bishul_israel || false,
    pas_israel: restaurant?.pas_israel || false,
    yashan: restaurant?.yashan || false,
    description: restaurant?.description || '',
  })

  const [selectedCertifiers, setSelectedCertifiers] = useState<number[]>(
    restaurant?.certifications?.map((c) => c.certifier_id) || []
  )
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function toggleCertifier(id: number) {
    setSelectedCertifiers((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const payload = {
      ...form,
      region_id: Number(form.region_id) || null,
      certifier_ids: selectedCertifiers,
      ...(isEdit && { id: restaurant!.id }),
    }

    const res = await fetch('/api/restaurants', {
      method: isEdit ? 'PATCH' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (res.ok) {
      router.push('/admin/restaurants')
      router.refresh()
    } else {
      const data = await res.json()
      setError(data.error || 'שגיאה בשמירה')
    }
    setLoading(false)
  }

  const inputClass = 'w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500'
  const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border shadow-sm p-6 space-y-5">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className={labelClass}>שם המסעדה *</label>
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>עיר *</label>
          <input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>אזור</label>
          <select value={form.region_id} onChange={(e) => setForm({ ...form, region_id: e.target.value })} className={inputClass}>
            <option value="">בחר אזור</option>
            {regions.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
        </div>

        <div className="col-span-2">
          <label className={labelClass}>כתובת *</label>
          <input required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>טלפון</label>
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} placeholder="03-1234567" />
        </div>

        <div>
          <label className={labelClass}>אתר</label>
          <input value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className={inputClass} placeholder="https://" />
        </div>

        <div>
          <label className={labelClass}>סוג מטבח *</label>
          <select required value={form.cuisine_type} onChange={(e) => setForm({ ...form, cuisine_type: e.target.value as any })} className={inputClass}>
            {CUISINE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        <div>
          <label className={labelClass}>סוג עסק *</label>
          <select required value={form.restaurant_type} onChange={(e) => setForm({ ...form, restaurant_type: e.target.value as any })} className={inputClass}>
            {TYPE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      {/* הכשרויות */}
      <div>
        <label className={labelClass}>גופי הכשר</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {certifiers.map((c) => (
            <label key={c.id} className={`flex items-center gap-2 p-2 rounded-lg border cursor-pointer transition-colors ${
              selectedCertifiers.includes(c.id) ? 'bg-blue-50 border-blue-300' : 'hover:bg-gray-50'
            }`}>
              <input
                type="checkbox"
                checked={selectedCertifiers.includes(c.id)}
                onChange={() => toggleCertifier(c.id)}
                className="accent-blue-700"
              />
              <span className="text-xs">{c.short_name || c.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* כשרות מיוחדת */}
      <div>
        <label className={labelClass}>כשרות מיוחדת</label>
        <div className="flex flex-wrap gap-4">
          {[
            { key: 'is_glatt', label: 'גלאט' },
            { key: 'chalav_israel', label: 'חלב ישראל' },
            { key: 'bishul_israel', label: 'בישול ישראל' },
            { key: 'pas_israel', label: 'פת ישראל' },
            { key: 'yashan', label: 'ישן' },
          ].map((f) => (
            <label key={f.key} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={(form as any)[f.key]}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.checked })}
                className="accent-green-700 w-4 h-4"
              />
              <span className="text-sm">{f.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* תיאור */}
      <div>
        <label className={labelClass}>תיאור (אופציונלי)</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={3}
          className={inputClass}
          placeholder="תיאור קצר של המסעדה..."
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <a href="/admin/restaurants" className="px-4 py-2 text-sm border rounded-lg hover:bg-gray-50">
          ביטול
        </a>
        <button
          type="submit"
          disabled={loading}
          className="bg-green-700 text-white px-6 py-2 rounded-lg text-sm hover:bg-green-800 disabled:opacity-50 font-medium"
        >
          {loading ? 'שומר...' : isEdit ? 'שמור שינויים' : 'הוסף מסעדה'}
        </button>
      </div>
    </form>
  )
}
