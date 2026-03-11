import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@/styles/globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Homefax v1 - Property Intelligence',
  description: 'Property intelligence platform for Calgary with comprehensive property profiles, owner claims, and maintenance tracking.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <header className="bg-white shadow">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-blue-600">Homefax v1</h1>
                <ul className="flex space-x-6">
                  <li><a href="/" className="hover:text-blue-600">Home</a></li>
                  <li><a href="/search" className="hover:text-blue-600">Search</a></li>
                  <li><a href="/auth" className="hover:text-blue-600">Login</a></li>
                </ul>
              </div>
            </nav>
          </header>
          <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
          <footer className="bg-gray-100 border-t">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-gray-600">
              <p>&copy; 2026 Homefax v1. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
