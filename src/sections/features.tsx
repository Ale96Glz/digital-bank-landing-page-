import icon_online from '../assets/images/icon-online.svg'
import icon_budgeting from '../assets/images/icon-budgeting.svg'
import icon_onboarding from '../assets/images/icon-onboarding.svg'
import icon_api from '../assets/images/icon-api.svg'
import Feature from '../components/feature'

const FEATURES = [
  {
    title: 'Online Banking',
    description: 'Our modern web and mobile applications allow you to keep track of your finances wherever you are in the world.',
    icon: icon_online,
  },
  {
    title: 'Simple Budgeting',
    description: "See exactly where your money goes each month. Receive notifications when you're close to hitting your limits.",
    icon: icon_budgeting,
  },
  {
    title: 'Fast Onboarding',
    description: "We don't do branches. Open your account in minutes online and start taking control of your finances right away.",
    icon: icon_onboarding,
  },
  {
    title: 'Open API',
    description: 'Manage your savings, investments, pension, and much more from one account. Tracking your money has never been easier.',
    icon: icon_api,
  },
] as const

export default function Features() {
  return (
    <section id="features" className="mt-10 mb-20 bg-neutral-gray-50 px-10 pt-10 pb-20">
      <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
        <h2 className="text-[32px] font-bold leading-tight text-primary-blue-950 md:text-[40px]">
          Why choose Easybank?
        </h2>
        <p className="max-w-xl text-[15px] font-light leading-relaxed text-neutral-gray-600 md:text-lg">
          We leverage Open Banking to turn your bank account into your financial hub. Control your finances like never before.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-4">
        {FEATURES.map((feature) => (
          <Feature
            key={feature.title}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
          />
        ))}
      </div>
    </section>
  )
}
