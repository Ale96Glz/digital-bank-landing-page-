import type { ReactNode } from 'react'
import Header from './header'
import Footer from './footer'

interface MainLayoutProps {
  children: ReactNode
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-neutral-white">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
