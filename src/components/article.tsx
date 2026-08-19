interface ArticleProps {
  image: string;
  author: string;
  title: string;
  description: string;
}
export default function Article({ image, author, title, description }: ArticleProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg bg-neutral-white shadow-[0_8px_24px_rgba(45,49,77,0.1)]">
      <img src={image} alt={title} className="h-40 w-full object-cover" />
      <div className="flex flex-col gap-2 p-6">
        <p className="text-[10px] font-normal text-neutral-gray-600">By {author}</p>
        <h3 className="text-base font-light text-primary-blue-950 transition-colors duration-200 hover:text-primary-green-500">
          {title}
        </h3>
        <p className="text-[13px] font-light leading-relaxed text-neutral-gray-600">{description}</p>
      </div>
    </article>  
    )
}