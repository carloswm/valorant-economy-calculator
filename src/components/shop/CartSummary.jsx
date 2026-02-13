import { useEconomy } from '../../context/EconomyContext'
import { getStatusDisplay } from '../../utils/economy'
import {
  Trash2,
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  AlertTriangle,
  CheckCircle,
  XCircle,
} from 'lucide-react'

const statusIcons = {
  safe: CheckCircle,
  risk: AlertTriangle,
  danger: XCircle,
}

export default function CartSummary() {
  const {
    cartItems,
    cartTotal,
    clearCart,
    nextRound,
    economyStatus,
    canAfford,
    currentMoney,
  } = useEconomy()

  const status = getStatusDisplay(economyStatus)
  const StatusIcon = statusIcons[economyStatus]

  const progressPercent = Math.min(
    (cartTotal / Math.max(currentMoney, 1)) * 100,
    100
  )

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      {/* Gradient fade */}
      <div className="h-6 bg-gradient-to-t from-valorant-dark to-transparent pointer-events-none" />

      <div className="bg-valorant-dark/95 backdrop-blur-xl border-t border-valorant-gray/40">
        {/* Progress bar */}
        <div className="h-1 bg-valorant-gray/30 relative overflow-hidden">
          <div
            className={`absolute inset-y-0 left-0 transition-all duration-500 ease-out ${status.bgColor}`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mx-auto">
            {/* Cart info */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative">
                <ShoppingCart size={20} className="text-valorant-text-muted" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-valorant-red text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartItems.length}
                  </span>
                )}
              </div>
              <div>
                <p className="text-xs text-valorant-text-muted">Costo Total</p>
                <p
                  className={`font-bold text-lg leading-tight ${
                    !canAfford ? 'text-danger' : 'text-white'
                  }`}
                >
                  {cartTotal.toLocaleString()} ¢
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-10 bg-valorant-gray/40" />

            {/* Money remaining */}
            <div className="flex items-center gap-4">
              <div>
                <p className="text-xs text-valorant-text-muted">Te queda</p>
                <p
                  className={`font-bold text-lg leading-tight ${
                    nextRound.remaining <= 0 ? 'text-danger' : 'text-white'
                  }`}
                >
                  {nextRound.remaining.toLocaleString()} ¢
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-10 bg-valorant-gray/40" />

            {/* Predictions */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <TrendingUp size={16} className="text-safe" />
                <div>
                  <p className="text-[10px] text-valorant-text-muted uppercase tracking-wider">
                    Si ganas
                  </p>
                  <p className="font-bold text-safe">
                    {nextRound.ifWin.toLocaleString()} ¢
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <TrendingDown size={16} className="text-risk" />
                <div>
                  <p className="text-[10px] text-valorant-text-muted uppercase tracking-wider">
                    Si pierdes
                  </p>
                  <p className="font-bold text-risk">
                    {nextRound.ifLoss.toLocaleString()} ¢
                  </p>
                </div>
              </div>
            </div>

            {/* Status badge */}
            <div
              className={`flex items-start gap-3 px-4 py-2 rounded-xl border ${
                economyStatus === 'safe'
                  ? 'bg-safe/10 border-safe/30'
                  : economyStatus === 'risk'
                    ? 'bg-risk/10 border-risk/30'
                    : 'bg-danger/10 border-danger/30'
              }`}
            >
              <StatusIcon size={20} className={`mt-0.5 ${status.color}`} />
              <div className="flex flex-col">
                <span className={`text-sm font-bold ${status.color}`}>
                  {status.label}
                </span>
                <span className={`text-xs ${status.color} opacity-90`}>
                  {status.desc}
                </span>
              </div>
            </div>

            {/* Clear cart button */}
            {cartItems.length > 0 && (
              <button
                onClick={clearCart}
                className="p-2 rounded-lg text-valorant-text-muted hover:text-danger hover:bg-danger/10 transition-all cursor-pointer"
                title="Vaciar carrito"
              >
                <Trash2 size={18} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
