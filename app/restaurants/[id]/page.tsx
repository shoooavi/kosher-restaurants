import { supabase } from '@/lib/supabase'
import { notFound } from 'next/navigation'

const CUISINE_LABEL: Record<string, string> = {
  meat: '🥩 בשרי',
  dairy: '🧀 חלבי',
  parve: '🥦 פרווה',
}

export default async function RestaurantPage({ params }: { params: { id: string } }) {
  const { data: restaurant } = await supabase
    .from('restaurants')
    .select(`
      *,
      region:regions(*),
      certifications:restaurant_certifications(*, certifier:certifiers(*)),
      reviews(*)
    `)
    .eq('id', params.id)
    .eq('status', 'approved')
    .single()

  if (!restaurant) notFound()

  const avgRating = restaurant.reviews?.length
    ? restaurant.reviews.reduce((s: number, r: any) => s + r.rating, 0) / restaurant.reviews.length
    : null

  return (
    <div className="max-w-2xl mx-auto">
      <a href="/" className="text-green-700 hover:underline text-sm mb-4 inline-block">← חזרה לרשימה</a>

      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-3xl font-bold text-gray-900">{restaurant.name}</h1>
          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
            {CUISINE_LABEL[restaurant.cuisine_type]}
          </span>
        </div>

        <p className="text-gray-500 mb-2">📍 {restaurant.address}, {restaurant.city}</p>
        {restaurant.phone && <p className="text-gray-500 mb-2">📞 {restaurant.phone}</p>}
        {restaurant.website && (
          <a href={restaurant.website} target="_blank" rel="noopener noreferrer"
            className="text-green-600 hover:underline mb-4 block">
            🌐 אתר המסעדה
          </a>
        )}

        {avgRating && (
          <p className="text-yellow-600 font-medium mb-4">
            ⭐ {avgRating.toFixed(1)} ({restaurant.reviews.length} ביקורות)
          </p>
        )}

        {restaurant.description && (
          <p className="text-gray-700 mb-6 leading-relaxed">{restaurant.description}</p>
        )}

        {/* כשרויות */}
        <div className="border-t pt-4">
          <h2 className="font-bold text-gray-800 mb-3">הכשרות</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {restaurant.certifications?.map((c: any) => (
              <span key={c.id}
                className="bg-blue-50 text-blue-700 border border-blue-100 px-3 py-1 rounded-full text-sm">
                {c.certifier?.name}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 text-sm">
            {restaurant.is_glatt && <span className="flex items-center gap-1">✅ גלאט</span>}
            {restaurant.chalav_israel && <span className="flex items-center gap-1">✅ חלב ישראל</span>}
            {restaurant.bishul_israel && <span className="flex items-center gap-1">✅ בישול ישראל</span>}
            {restaurant.pas_israel && <span className="flex items-center gap-1">✅ פת ישראל</span>}
            {restaurant.yashan && <span className="flex items-center gap-1">✅ ישן</span>}
          </div>
        </div>
      </div>
    </div>
  )
}
