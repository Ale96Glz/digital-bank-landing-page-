interface ArticleProps {
  image: string;
  author: string;
  title: string;
  description: string;
}
export default function Article({ image, author, title, description }: ArticleProps) {
  return (
    <article className="bg-neutral-white p-6 rounded-lg flex flex-col gap-2">
      <img src={image} alt={title} className="w-full h-40 object-cover rounded-t-lg" />
      <p className="text-[10px] font-normal text-neutral-gray-600">By {author}</p>
      <h3 className="text-base font-light text-primary-blue-950">{title}</h3>
      <p className="text-[13px] font-light leading-relaxed text-neutral-gray-600">{description}</p>
    </article>  
    )
}