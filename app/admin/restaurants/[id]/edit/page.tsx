'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { Region, Certifier } from '@/lib/types'

export default function EditRestaurantPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [regions, setRegions] = useState<Region[]>([])
  const [certifiers, setCertifiers] = useState<Certifier[]>([])
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [selectedCertifiers, setSelectedCertifiers] = useState<number[]>([])

  const [form, setForm] = useState<any>({
    name: '', address: '', city: '', region_id: '',
    phone: '', website: '', description: '',
    cuisine_type: 'meat', restaurant_type: 'restaurant',
    is_glatt: false, chalav_israel: false, bishul_israel: false,
    pas_israel: false, yashan: false, status: 'approved',
  })

  useEffect(() => {
    async function load() {
      const [{ data: r }, { data: regs }, { data: certs }, { data: existing }] = await Promise.all([
        supabase.from('restaurants').select('*').eq('id', params.id).single(),
        supabase.from('regions').select('*'),
        supabase.from('certifiers').select('*'),
        supabase.from('restaurant_certifications').select('certifier_id').eq('restaurant_id', params.id),
      ])
      if (r) setForm(r)
      setRegions(regs || [])
      setCertifiers(certs || [])
      setSelectedCertifiers(existing?.map((e: any) => e.certifier_id) || [])
      setLoading(false)
    }
    load()
  }, [params.id])

  function set(field: string, value: any) {
    setForm((prev: any) => ({ ...prev, [field]: value }))
  }

  function toggleCertifier(id: number) {
    setSelectedCertifiers(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    )
  }

  async function handleSave() {
    setSaving(true)
    await supabase.from('restaurants').update({
      ...form,
      region_id: Number(form.region_id) || null,
      updated_at: new Date().toISOString(),
    }).eq('id', params.id)

    // עדכן הכשרויות
    await supabase.from('restaurant_certifications').delete().eq('restaurant_id', params.id)
    for (const certId of selectedCertifiers) {
      await supabase.from('restaurant_certifications').insert({
        restaurant_id: params.id,
        certifier_id: certId,
      })
    }

    router.push('/admin/restaurants')
  }

  async function handleDelete() {
    if (!confirm(`האם למחוק את "${form.name}"?`)) return
    await supabase.from('restaurants').delete().eq('id', params.id)
    router.push('/admin/restaurants')
  }

  if (loading) return <div className="text-center py-20 text-gray-400">טוען...</div>

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <a href="/admin/restaurants" className="text-green-700 hover:underline">← חזרה</a>
        <h1 className="text-2xl font-bold">עריכה: {form.name}</h1>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 space-y-5 border border-gray-100">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">שם המסעדה</label>
          <input value={form.name} onChange={e => set('name', e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">כתובת</label>
            <input value={form.address} onChange={e => set('address', e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">עיר</label>
            <input value={form.city} onChange={e => set('city', e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">אזור</label>
          <select value={form.region_id || ''} onChange={e => set('region_id', e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500">
            <option value="">-- בחר אזור --</option>
            {regions.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">טלפון</label>
            <input value={form.phone || ''} onChange={e => set('phone', e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">אתר</label>
            <input value={form.website || ''} onChange={e => set('website', e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">מטבח</label>
            <select value={form.cuisine_type} onChange={e => set('cuisine_type', e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500">
              <option value="meat">🥩 בשרי</option>
              <option value="dairy">🧀 חלבי</option>
              <option value="parve">🥦 פרווה</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">סוג</label>
            <select value={form.restaurant_type} onChange={e => set('restaurant_type', e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500">
              <option value="restaurant">מסעדה</option>
              <option value="cafe">קפה</option>
              <option value="pizza">פיצה</option>
              <option value="sushi">סושי</option>
              <option value="burger">המבורגר</option>
              <option value="hummus">חומוס</option>
              <option value="bakery">מאפייה</option>
              <option value="bar">בר</option>
              <option value="catering">קייטרינג</option>
              <option value="other">אחר</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">גוף הכשר</label>
          <div className="grid grid-cols-2 gap-2">
            {certifiers.map(c => (
              <label key={c.id} className="flex items-center gap-2 cursor-pointer text-sm p-2 rounded-lg hover:bg-gray-50">
                <input type="checkbox"
                  checked={selectedCertifiers.includes(c.id)}
                  onChange={() => toggleCertifier(c.id)}
                  className="accent-green-700" />
                {c.name}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">פרטי כשרות נוספים</label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { key: 'is_glatt', label: 'גלאט' },
              { key: 'chalav_israel', label: 'חלב ישראל' },
              { key: 'bishul_israel', label: 'בישול ישראל' },
              { key: 'pas_israel', label: 'פת ישראל' },
              { key: 'yashan', label: 'ישן' },
            ].map(f => (
              <label key={f.key} className="flex items-center gap-2 cursor-pointer text-sm p-2 rounded-lg hover:bg-gray-50">
                <input type="checkbox"
                  checked={form[f.key] || false}
                  onChange={e => set(f.key, e.target.checked)}
                  className="accent-green-700" />
                {f.label}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">תיאור</label>
          <textarea value={form.description || ''} onChange={e => set('description', e.target.value)}
            rows={3}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">סטטוס</label>
          <select value={form.status} onChange={e => set('status', e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500">
            <option value="approved">✅ מאושר</option>
            <option value="pending">⏳ ממתין</option>
            <option value="rejected">❌ נדחה</option>
          </select>
        </div>

        <div className="flex gap-3 pt-2">
          <button onClick={handleSave} disabled={saving}
            className="flex-1 bg-green-700 text-white py-3 rounded-lg font-medium hover:bg-green-800 disabled:opacity-50 transition-colors">
            {saving ? 'שומר...' : '✅ שמור שינויים'}
          </button>
          <button onClick={handleDelete}
            className="px-6 bg-red-50 text-red-600 border border-red-200 py-3 rounded-lg font-medium hover:bg-red-100 transition-colors">
            🗑️ מחק
          </button>
        </div>
      </div>
    </div>
  )
}
