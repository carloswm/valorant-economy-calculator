export default function Card({
  children,
  className = '',
  glow = false,
  ...props
}) {
  return (
    <div
      className={`
        bg-valorant-dark-lighter border border-valorant-gray/30 rounded-xl p-4
        transition-all duration-300
        ${glow ? 'shadow-lg shadow-valorant-red/10 border-valorant-red/30' : 'hover:border-valorant-gray-light/50'}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
}
