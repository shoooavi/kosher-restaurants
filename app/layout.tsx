import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'כשר - מדריך המסעדות הכשרות בישראל',
  description: 'מצא מסעדות כשרות לפי אזור, סוג הכשר וסוג מסעדה',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body>
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <a href="/" className="text-2xl font-bold text-green-700 flex items-center gap-2">
              🟢 כשר
            </a>
            <nav className="flex gap-6 text-sm font-medium">
              <a href="/" className="text-gray-600 hover:text-green-700 transition-colors">מסעדות</a>
              <a href="/submit" className="text-gray-600 hover:text-green-700 transition-colors">הוסף מסעדה</a>
              <a href="/admin/restaurants" className="text-gray-400 hover:text-green-700 transition-colors text-xs">ניהול</a>
            </nav>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-4 py-8 min-h-screen">
          {children}
        </main>
        <footer className="text-center text-sm text-gray-400 py-8 mt-8 border-t border-gray-100">
          © 2025 כשר — מדריך המסעדות הכשרות בישראל
        </footer>
      </body>
    </html>
  )
}
