export default function Button({
  children,
  variant = 'default',
  active = false,
  className = '',
  ...props
}) {
  const baseClasses =
    'px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-valorant-red/50'

  const variants = {
    default: active
      ? 'bg-valorant-red text-white shadow-lg shadow-valorant-red/25'
      : 'bg-valorant-dark-lighter text-valorant-text-muted hover:bg-valorant-gray hover:text-white',
    danger:
      'bg-danger/20 text-danger hover:bg-danger/30 border border-danger/30',
    ghost:
      'bg-transparent text-valorant-text-muted hover:text-white hover:bg-valorant-dark-lighter',
  }

  return (
    <button
      className={`${baseClasses} ${variants[variant] || variants.default} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
