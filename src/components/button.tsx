interface ButtonProps {
  className?: string
}

export default function Button({ className = '' }: ButtonProps) {
  return (
    <button
      type="button"
      className={`relative w-fit cursor-pointer overflow-hidden rounded-full bg-linear-to-tr from-primary-cyan-400 to-primary-green-500 px-[clamp(1.75rem,2.5vw,2.25rem)] py-[clamp(0.7rem,1.1vw,0.9rem)] text-[clamp(0.8125rem,0.3vw+0.75rem,0.875rem)] font-bold text-neutral-white transition-opacity duration-200 hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-green-500 active:opacity-80 ${className}`}
    >
      Request invite
    </button>
  )
}