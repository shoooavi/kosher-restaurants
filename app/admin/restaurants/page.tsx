import { supabaseAdmin } from '@/lib/supabase'
import AdminTable from '@/components/AdminTable'

export const revalidate = 0

export default async function AdminRestaurantsPage() {
  const { data: restaurants } = await supabaseAdmin
    .from('restaurants')
    .select(`
      *,
      region:regions(*),
      certifications:restaurant_certifications(*, certifier:certifiers(*))
    `)
    .order('created_at', { ascending: false })

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">ניהול מסעדות</h1>
          <p className="text-sm text-gray-500 mt-1">{restaurants?.length || 0} מסעדות במערכת</p>
        </div>
        <a
          href="/admin/restaurants/new"
          className="bg-green-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-800 transition-colors"
        >
          + הוסף מסעדה
        </a>
      </div>
      <AdminTable restaurants={restaurants || []} />
    </div>
  )
}
