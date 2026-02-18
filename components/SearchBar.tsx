'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

function SearchBarInner() {
  const router = useRouter()
  const params = useSearchParams()

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const search = (form.elements.namedItem('search') as HTMLInputElement).value
    const current = new URLSearchParams(params.toString())
    if (search) current.set('search', search)
    else current.delete('search')
    router.push(`/?${current.toString()}`)
  }

  return (
    <form onSubmit={handleSearch} className="flex gap-2">
      <input
        name="search"
        defaultValue={params.get('search') || ''}
        placeholder="חפש מסעדה לפי שם או עיר..."
        className="flex-1 border border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-green-500 bg-white shadow-sm"
      />
      <button
        type="submit"
        className="bg-green-700 text-white px-6 py-3 rounded-xl hover:bg-green-800 font-medium shadow-sm transition-colors"
      >
        חיפוש
      </button>
    </form>
  )
}

export default function SearchBar() {
  return (
    <Suspense fallback={<div className="h-12 bg-gray-100 rounded-xl animate-pulse" />}>
      <SearchBarInner />
    </Suspense>
  )
}
