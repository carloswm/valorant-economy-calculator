import { useEconomy } from '../../context/EconomyContext'
import { Check, Plus } from 'lucide-react'

export default function WeaponCard({ item }) {
  const { toggleCartItem, isInCart, currentMoney } = useEconomy()
  const inCart = isInCart(item.id)
  const tooExpensive = item.price > currentMoney && !inCart

  return (
    <button
      onClick={() => toggleCartItem(item)}
      disabled={tooExpensive}
      className={`
        group relative w-full text-left rounded-xl p-3 sm:p-4 transition-all duration-300
        border cursor-pointer select-none
        ${
          inCart
            ? 'bg-valorant-red/10 border-valorant-red/50 shadow-lg shadow-valorant-red/10'
            : tooExpensive
              ? 'bg-valorant-dark-lighter/50 border-valorant-gray/20 opacity-40 cursor-not-allowed'
              : 'bg-valorant-dark-lighter border-valorant-gray/30 hover:border-valorant-gray-light hover:bg-valorant-gray/20'
        }
      `}
    >
      {/* Selection indicator */}
      <div
        className={`
          absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center
          transition-all duration-200
          ${
            inCart
              ? 'bg-valorant-red text-white scale-100'
              : 'bg-valorant-gray/50 text-valorant-text-muted scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-100'
          }
        `}
      >
        {inCart ? <Check size={14} strokeWidth={3} /> : <Plus size={14} />}
      </div>

      {/* Weapon info */}
      <div className="pr-6">
        <h3
          className={`font-bold text-sm sm:text-base transition-colors ${
            inCart ? 'text-white' : 'text-valorant-text'
          }`}
        >
          {item.name}
        </h3>
        <div className="flex items-center gap-1.5 mt-1">
          <span className="text-xs text-valorant-text-muted uppercase tracking-wider">
            {item.type === 'armor' ? 'Escudo' : 'Arma'}
          </span>
          <span className="text-valorant-text-muted">·</span>
          <span
            className={`font-bold text-sm ${
              inCart ? 'text-valorant-red' : 'text-valorant-text-muted'
            }`}
          >
            {item.price === 0 ? 'GRATIS' : `${item.price.toLocaleString()} ¢`}
          </span>
        </div>
      </div>
    </button>
  )
}
