import image_currency from '../assets/images/image-currency.jpg'
import image_restaurant from '../assets/images/image-restaurant.jpg'
import image_plane from '../assets/images/image-plane.jpg'
import image_confetti from '../assets/images/image-confetti.jpg'
import Article from '../components/article'

const ARTICLES = [
  {
    image: image_currency,
    author: 'Claire Robinson',
    title: 'Receive money in any currency with no fees',
    description: "The world is getting smaller and we're becoming more mobile. So why should you be forced to only receive money in a single...",
  },
  {
    image: image_restaurant,
    author: 'Wilson Hutton',
    title: 'Treat yourself without worrying about money',
    description: 'Our simple budgeting feature allows you to separate out your spending and set realistic limits each month. That means you...',
  },
  {
    image: image_plane,
    author: 'Wilson Hutton',
    title: 'Take your Easybank card wherever you go',
    description: "We want you to enjoy your travels. This is why we don't charge any fees on purchases while you're abroad. We'll even show you...",
  },
  {
    image: image_confetti,
    author: 'Claire Robinson',
    title: 'Our invite-only Beta accounts are now live!',
    description: "After a lot of hard work by the whole team, we're excited to launch our closed beta. It's easy to request an invite through the site...",
  },
] as const

export default function Articles() {
  return (
    <section id="testimonials" className="mt-10 mb-20 bg-white px-6">
      <h2 className="text-center text-[32px] font-bold leading-tight text-primary-blue-950 md:text-left md:text-[40px]">
        Latest Articles
      </h2>
      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-4">
        {ARTICLES.map((article) => (
          <Article
            key={article.title}
            image={article.image}
            author={article.author}
            title={article.title}
            description={article.description}
          />
        ))}
      </div>
    </section>
  )
}
