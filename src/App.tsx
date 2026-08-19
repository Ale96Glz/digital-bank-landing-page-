import { useState } from 'react'
import './App.css'
import logo_dark from './assets/images/logo-dark.svg'
import logo_light from './assets/images/logo-light.svg'
import image_mockup from './assets/images/image-mockups.png'
import icon_hamburger from './assets/images/icon-hamburger.svg'
import icon_close from './assets/images/icon-close.svg'
import icon_online from './assets/images/icon-online.svg'
import icon_budgeting from './assets/images/icon-budgeting.svg'
import icon_onboarding from './assets/images/icon-onboarding.svg'
import icon_api from './assets/images/icon-api.svg'
import image_currency from './assets/images/image-currency.jpg'
import image_restaurant from './assets/images/image-restaurant.jpg'
import image_plane from './assets/images/image-plane.jpg'
import image_confetti from './assets/images/image-confetti.jpg'
import icon_facebook from './assets/images/icon-facebook.svg'
import icon_youtube from './assets/images/icon-youtube.svg'
import icon_twitter from './assets/images/icon-twitter.svg'
import icon_pinterest from './assets/images/icon-pinterest.svg'
import icon_instagram from './assets/images/icon-instagram.svg'
import Feature from './components/feature'
import Button from './components/button'
import Article from './components/article'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-neutral-white">
        <header className="relative z-20 flex w-full shrink-0 items-center justify-between bg-neutral-white py-6 md:justify-around px-10">
          <img src={logo_dark} className="h-6 w-36" alt="Digitalbank" />

          <nav
            id="primary-nav"
            className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex max-md:absolute max-md:inset-x-0 max-md:top-full max-md:z-20 max-md:mt-2 max-md:flex-col max-md:items-center max-md:gap-6 max-md:rounded-md max-md:bg-neutral-white max-md:px-6 max-md:py-8 max-md:shadow-lg`}
          >
            <ul className="flex flex-col items-center gap-6 text-lg font-normal text-primary-blue-950 md:flex-row md:gap-8 md:text-[14px] md:text-neutral-gray-600">
              <li><a className="transition-colors duration-200 hover:text-primary-green-500" href="/" onClick={() => setIsMenuOpen(false)}>Home</a></li>
              <li><a className="transition-colors duration-200 hover:text-primary-green-500" href="/about" onClick={() => setIsMenuOpen(false)}>About</a></li>
              <li><a className="transition-colors duration-200 hover:text-primary-green-500" href="/contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
              <li><a className="transition-colors duration-200 hover:text-primary-green-500" href="/blog" onClick={() => setIsMenuOpen(false)}>Blog</a></li>
              <li><a className="transition-colors duration-200 hover:text-primary-green-500" href="/login" onClick={() => setIsMenuOpen(false)}>Careers</a></li>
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
            className="cursor-pointer md:hidden transition-opacity duration-200 hover:opacity-70"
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

        <main className="flex-1">
          <section id="hero" className="relative overflow-x-clip">
            <div className="grid md:grid-cols-2 md:items-center">
              <div className="relative -mt-16 h-[clamp(18rem,72vw,24rem)] overflow-hidden md:order-2 md:mt-0 md:h-[clamp(24rem,48vw,38rem)] md:overflow-visible">
                <div
                  className="absolute inset-0 bg-intro-mobile bg-size[100%_auto] bg-top bg-no-repeat md:right-0 md:left-auto md:w-[115%] md:bg-intro-desktop md:bg-size[auto_90%] md:bg-top-left"
                  aria-hidden="true"
                />
                <img
                  src={image_mockup}
                  alt="Digitalbank app mockups"
                  className="relative mx-auto w-[75%] max-w-sm translate-y-[-14%] md:absolute md:right-[-4%] md:top-1/2 md:w-[90%] md:max-w-160 md:-translate-y-1/2 lg:right-[-8%] lg:w-[95%] lg:max-w-180"
                />
              </div>

              <div className="relative z-10 flex flex-col items-center gap-[clamp(1rem,2.2vw,2rem)] px-6 py-10 text-center md:order-1 md:items-start md:px-[clamp(1.5rem,5vw,6rem)] md:py-0 md:text-left">
                <h1 className="w-full text-[clamp(2.5rem,2rem+2.2vw,3.5rem)] font-bold leading-[1.15] text-primary-blue-950">
                  Next generation digital banking
                </h1>
                <p className="w-full max-w-md text-[clamp(0.9375rem,0.8rem+0.4vw,1.125rem)] font-light leading-relaxed text-neutral-gray-600">
                  Take your financial life online. Your Easybank account will be a one-stop-shop for spending, saving, budgeting, investing, and much more.
                </p>
                <Button />
              </div>
            </div>
          </section>
          <section id="features" className="mt-10 mb-20 bg-neutral-gray-50 pt-10 px-10 pb-20">
            <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
            <h2 className="text-[32px] font-bold leading-tight text-primary-blue-950 md:text-[40px]">Why choose Easybank?</h2>
            <p className="max-w-xl text-[15px] font-light leading-relaxed text-neutral-gray-600 md:text-lg">We leverage Open Banking to turn your bank account into your financial hub. Control your finances like never before.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-10">
            <Feature title="Online Banking" 
              description="Our modern web and mobile applications allow you to keep track of your finances wherever you are in the world." 
              icon={icon_online} />
              <Feature title="Simple Budgeting"   
              description="See exactly where your money goes each month. Receive notifications when you're close to hitting your limits." 
              icon={icon_budgeting} />
              <Feature title="Fast Onboarding" 
              description="We don't do branches. Open your account in minutes online and start taking control of your finances right away." 
              icon={icon_onboarding} />
              <Feature title="Open API" 
              description="Manage your savings, investments, pension, and much more from one account. Tracking your money has never been easier." 
              icon={icon_api} /> 
            </div>
          </section>
          <section id="testimonials" className="mt-10 px-6 mb-20 bg-white">
            <h2 className="text-center text-[32px] font-bold leading-tight text-primary-blue-950 md:text-left md:text-[40px]">Latest Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-10">
              <Article 
              image={image_currency}
              author="Claire Robinson"
              title="Receive money in any currency with no fees" 
              description="The world is getting smaller and we're becoming more mobile. So why should you be forced to only receive money in a single..." 
              />
              <Article 
              image={image_restaurant}
              author="Wilson Hutton"
              title="Treat yourself without worrying about money" 
              description="Our simple budgeting feature allows you to separate out your spending and set realistic limits each month. That means you..." 
              />
              <Article 
              image={image_plane}
              author="Wilson Hutton"
              title="Treat yourself without worrying about money" 
              description="Our simple budgeting feature allows you to separate out your spending and set realistic limits each month. That means you..." 
              />
              <Article 
              image={image_confetti}
              author="Claire Robinson"
              title="Receive money in any currency with no fees" 
              description="The world is getting smaller and we're becoming more mobile. So why should you be forced to only receive money in a single..." 
              />
            </div>
          </section>
        </main>


        <footer className="bg-primary-blue-950 px-6 py-10 md:px-16 lg:px-24">
          <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
            <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-16 lg:gap-24">
              <div className="flex flex-col items-center gap-8 md:items-start">
                <img src={logo_light} className="h-6 w-36" alt="Digitalbank" />
                <ul id="social-media" className="flex flex-row items-center gap-4 [&_img]:transition-opacity [&_img]:duration-200 [&_a:hover_img]:opacity-70">
                  <li>
                    <a href="/" aria-label="Facebook">
                      <img src={icon_facebook} alt="" />
                    </a>
                  </li>
                  <li>
                    <a href="/" aria-label="Youtube">
                      <img src={icon_youtube} alt="" />
                    </a>
                  </li>
                  <li>
                    <a href="/" aria-label="Twitter">
                      <img src={icon_twitter} alt="" />
                    </a>
                  </li>
                  <li>
                    <a href="/" aria-label="Pinterest">
                      <img src={icon_pinterest} alt="" />
                    </a>
                  </li>
                  <li>
                    <a href="/" aria-label="Instagram">
                      <img src={icon_instagram} alt="" />
                    </a>
                  </li>
                </ul>
              </div>

              <nav className="flex flex-col items-center gap-4 text-[15px] font-normal text-neutral-white md:flex-row md:items-start md:gap-16 lg:gap-20 [&_a]:transition-colors [&_a]:duration-200 [&_a]:hover:text-primary-green-500">
                <ul className="flex flex-col items-center gap-3 md:items-start">
                  <li><a href="/">About Us</a></li>
                  <li><a href="/">Contact</a></li>
                  <li><a href="/">Blog</a></li>
                </ul>
                <ul className="flex flex-col items-center gap-3 md:items-start">
                  <li><a href="/">Careers</a></li>
                  <li><a href="/">Support</a></li>
                  <li><a href="/">Privacy Policy</a></li>
                </ul>
              </nav>
            </div>

            <div className="flex flex-col items-center gap-6 md:items-end">
              <Button />
              <p className="text-[14px] font-light text-neutral-gray-600">© Easybank. All Rights Reserved</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

export default App
