// src/app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/lib/CartContext'
import Navbar from '@/components/Navbar'

const inter = Inter({ subsets: ['latin'] })
export const metadata: Metadata = { title: 'VSN Savouries & Sweets', description: 'Order delicious, homemade sweets and savouries online.' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className + ' bg-gray-50 text-gray-800'}>
        <CartProvider>
          <Navbar />
          {children}
        </CartProvider>
      </body>
    </html>
  )
}