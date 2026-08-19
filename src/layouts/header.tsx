import { useState } from 'react'
import logo_dark from '../assets/images/logo-dark.svg'
import icon_hamburger from '../assets/images/icon-hamburger.svg'
import icon_close from '../assets/images/icon-close.svg'
import Button from '../components/button'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/blog', label: 'Blog' },
  { href: '/login', label: 'Careers' },
] as const

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      <header className="relative z-20 flex w-full shrink-0 items-center justify-between bg-neutral-white px-10 py-6 md:justify-around">
        <img src={logo_dark} className="h-6 w-36" alt="Digitalbank" />

        <nav
          id="primary-nav"
          className={`${isMenuOpen ? 'flex' : 'hidden'} max-md:absolute max-md:inset-x-0 max-md:top-full max-md:z-20 max-md:mt-2 max-md:flex-col max-md:items-center max-md:gap-6 max-md:rounded-md max-md:bg-neutral-white max-md:px-6 max-md:py-8 max-md:shadow-lg md:flex`}
        >
          <ul className="flex flex-col items-center gap-6 text-lg font-normal text-primary-blue-950 md:flex-row md:gap-8 md:text-[14px] md:text-neutral-gray-600">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  className="transition-colors duration-200 hover:text-primary-green-500"
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="md:hidden">
            <Button />
          </div>
        </nav>

        <div className="hidden md:block">
          <Button />
        </div>

        <button
          type="button"
          className="cursor-pointer transition-opacity duration-200 hover:opacity-70 md:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="primary-nav"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <img src={isMenuOpen ? icon_close : icon_hamburger} alt="" />
        </button>
      </header>

      {isMenuOpen && (
        <div
          className="fixed inset-0 z-10 bg-primary-blue-950/50 md:hidden"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  )
}
