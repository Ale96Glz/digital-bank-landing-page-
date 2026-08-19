interface FeatureProps {
  title: string;
  description: string;
  icon?: string;
}


export default function Feature({ title, description, icon }: FeatureProps) {
  return (
    <article className="flex flex-col items-center gap-5 text-center md:items-start md:text-left">
      {icon && <img src={icon} alt="" className="h-16 w-16" />}
      <h3 className="text-xl font-bold text-primary-blue-950">{title}</h3>
      <p className="text-[15px] font-light leading-relaxed text-neutral-gray-600">{description}</p>
    </article>
  )
}