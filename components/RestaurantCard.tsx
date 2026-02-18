import { Restaurant } from '@/lib/types'
import Link from 'next/link'

const CUISINE_LABEL: Record<string, string> = {
  meat: '🥩 בשרי',
  dairy: '🧀 חלבי',
  parve: '🥦 פרווה',
}

const CUISINE_BG: Record<string, string> = {
  meat: 'bg-red-50 text-red-700',
  dairy: 'bg-blue-50 text-blue-700',
  parve: 'bg-green-50 text-green-700',
}

const TYPE_EMOJI: Record<string, string> = {
  restaurant: '🍽️',
  cafe: '☕',
  pizza: '🍕',
  sushi: '🍣',
  burger: '🍔',
  hummus: '🥙',
  bakery: '🥐',
  bar: '🍹',
  catering: '🍱',
  other: '🏪',
}

export default function RestaurantCard({ restaurant: r }: { restaurant: Restaurant }) {
  return (
    <Link href={`/restaurants/${r.id}`}>
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 p-5 cursor-pointer border border-gray-100 h-full hover:border-green-200 hover:-translate-y-0.5">
        <div className="flex justify-between items-start mb-2 gap-2">
          <h2 className="text-lg font-bold text-gray-900 leading-tight">
            {TYPE_EMOJI[r.restaurant_type] || '🏪'} {r.name}
          </h2>
          <span className={`text-xs px-2 py-1 rounded-full font-medium shrink-0 ${CUISINE_BG[r.cuisine_type]}`}>
            {CUISINE_LABEL[r.cuisine_type]}
          </span>
        </div>

        <p className="text-sm text-gray-500 mb-3">📍 {r.address}, {r.city}</p>

        {/* הכשרים */}
        <div className="flex flex-wrap gap-1.5 mb-2">
          {r.certifications?.map(c => (
            <span key={c.id}
              className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-100">
              {c.certifier?.name}
            </span>
          ))}
        </div>

        {/* תגיות כשרות */}
        <div className="flex flex-wrap gap-1">
          {r.is_glatt && <span className="text-xs bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full border border-purple-100">גלאט</span>}
          {r.chalav_israel && <span className="text-xs bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded-full border border-yellow-100">חלב ישראל</span>}
          {r.bishul_israel && <span className="text-xs bg-orange-50 text-orange-700 px-2 py-0.5 rounded-full border border-orange-100">בישול ישראל</span>}
          {r.pas_israel && <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full border border-green-100">פת ישראל</span>}
        </div>

        {r.phone && (
          <p className="text-xs text-gray-400 mt-3">📞 {r.phone}</p>
        )}
      </div>
    </Link>
  )
}
