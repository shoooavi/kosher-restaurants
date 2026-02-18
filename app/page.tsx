import { supabase } from '@/lib/supabase'
import RestaurantCard from '@/components/RestaurantCard'
import FilterPanel from '@/components/FilterPanel'
import SearchBar from '@/components/SearchBar'
import { Restaurant, Region, Certifier } from '@/lib/types'

export const revalidate = 60

async function getRestaurants(searchParams: Record<string, string>) {
  let query = supabase
    .from('restaurants')
    .select(`
      *,
      region:regions(*),
      certifications:restaurant_certifications(*, certifier:certifiers(*))
    `)
    .eq('status', 'approved')
    .order('name')

  if (searchParams.region) query = query.eq('region_id', searchParams.region)
  if (searchParams.cuisine) query = query.eq('cuisine_type', searchParams.cuisine)
  if (searchParams.type) query = query.eq('restaurant_type', searchParams.type)
  if (searchParams.glatt === 'true') query = query.eq('is_glatt', true)
  if (searchParams.chalav === 'true') query = query.eq('chalav_israel', true)
  if (searchParams.certifier) {
    const { data: certRestIds } = await supabase
      .from('restaurant_certifications')
      .select('restaurant_id')
      .eq('certifier_id', searchParams.certifier)
    const ids = certRestIds?.map((r) => r.restaurant_id) || []
    if (ids.length) query = query.in('id', ids)
    else return []
  }
  if (searchParams.search) {
    query = query.or(`name.ilike.%${searchParams.search}%,city.ilike.%${searchParams.search}%`)
  }

  const { data } = await query
  return (data || []) as Restaurant[]
}

async function getRegions() {
  const { data } = await supabase.from('regions').select('*').order('name')
  return (data || []) as Region[]
}

async function getCertifiers() {
  const { data } = await supabase.from('certifiers').select('*').order('name')
  return (data || []) as Certifier[]
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Record<string, string>
}) {
  const [restaurants, regions, certifiers] = await Promise.all([
    getRestaurants(searchParams),
    getRegions(),
    getCertifiers(),
  ])

  return (
    <div>
      {/* Hero */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-green-800 mb-2">מדריך המסעדות הכשרות בישראל</h1>
        <p className="text-gray-500 text-lg">
          {restaurants.length} מסעדות כשרות
        </p>
      </div>

      {/* חיפוש */}
      <SearchBar />

      {/* תוכן */}
      <div className="flex gap-6 mt-6">
        <aside className="w-60 shrink-0 hidden md:block">
          <FilterPanel regions={regions} certifiers={certifiers} />
        </aside>

        <div className="flex-1">
          {restaurants.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-lg">לא נמצאו מסעדות לפי הסינון שנבחר</p>
              <a href="/" className="text-green-600 hover:underline mt-2 inline-block">נקה פילטרים</a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {restaurants.map((r) => (
                <RestaurantCard key={r.id} restaurant={r} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
