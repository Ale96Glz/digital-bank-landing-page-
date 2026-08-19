import image_mockup from '../assets/images/image-mockups.png'
import Button from '../components/button'

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-x-clip">
      <div className="grid md:grid-cols-2 md:items-center">
        <div className="relative -mt-16 h-[clamp(18rem,72vw,24rem)] overflow-hidden md:order-2 md:mt-0 md:h-[clamp(24rem,48vw,38rem)] md:overflow-visible">
          <div
            className="absolute inset-0 bg-intro-mobile bg-[length:100%_auto] bg-top bg-no-repeat md:right-0 md:left-auto md:w-[115%] md:bg-intro-desktop md:bg-[length:auto_90%] md:bg-left-top"
            aria-hidden="true"
          />
          <img
            src={image_mockup}
            alt="Digitalbank app mockups"
            className="relative mx-auto w-[75%] max-w-sm translate-y-[-14%] md:absolute md:top-1/2 md:right-[-4%] md:w-[90%] md:max-w-160 md:-translate-y-1/2 lg:right-[-8%] lg:w-[95%] lg:max-w-180"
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
  )
}
