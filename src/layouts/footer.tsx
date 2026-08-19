import logo_light from '../assets/images/logo-light.svg'
import icon_facebook from '../assets/images/icon-facebook.svg'
import icon_youtube from '../assets/images/icon-youtube.svg'
import icon_twitter from '../assets/images/icon-twitter.svg'
import icon_pinterest from '../assets/images/icon-pinterest.svg'
import icon_instagram from '../assets/images/icon-instagram.svg'
import Button from '../components/button'

const SOCIAL_LINKS = [
  { label: 'Facebook', icon: icon_facebook },
  { label: 'Youtube', icon: icon_youtube },
  { label: 'Twitter', icon: icon_twitter },
  { label: 'Pinterest', icon: icon_pinterest },
  { label: 'Instagram', icon: icon_instagram },
] as const

const FOOTER_LINKS = [
  ['About Us', 'Contact', 'Blog'],
  ['Careers', 'Support', 'Privacy Policy'],
] as const

export default function Footer() {
  return (
    <footer className="bg-primary-blue-950 px-6 py-10 md:px-16 lg:px-24">
      <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-16 lg:gap-24">
          <div className="flex flex-col items-center gap-8 md:items-start">
            <img src={logo_light} className="h-6 w-36" alt="Digitalbank" />
            <ul
              id="social-media"
              className="flex flex-row items-center gap-4 [&_img]:transition-opacity [&_img]:duration-200 [&_button:hover_img]:opacity-70"
            >
              {SOCIAL_LINKS.map((item) => (
                <li key={item.label}>
                  <button type="button" aria-label={item.label} className="cursor-pointer border-0 bg-transparent p-0">
                    <img src={item.icon} alt="" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <nav className="flex flex-col items-center gap-4 text-[15px] font-normal text-neutral-white md:flex-row md:items-start md:gap-16 lg:gap-20 [&_button]:cursor-pointer [&_button]:border-0 [&_button]:bg-transparent [&_button]:p-0 [&_button]:font-[inherit] [&_button]:text-current [&_button]:transition-colors [&_button]:duration-200 [&_button]:hover:text-primary-green-500">
            {FOOTER_LINKS.map((column) => (
              <ul key={column[0]} className="flex flex-col items-center gap-3 md:items-start">
                {column.map((label) => (
                  <li key={label}>
                    <button type="button">{label}</button>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-center gap-6 md:items-end">
          <Button />
          <p className="text-[14px] font-light text-neutral-gray-600">© Easybank. All Rights Reserved</p>
        </div>
      </div>
    </footer>
  )
}
