import { EconomyProvider, useEconomy } from './context/EconomyContext'
import ShopGrid from './components/shop/ShopGrid'
import CartSummary from './components/shop/CartSummary'
import Button from './components/ui/Button'
import { Coins, Flame, RotateCcw, Swords } from 'lucide-react'

function Header() {
  const {
    currentMoney,
    setCurrentMoney,
    lossStreak,
    setLossStreak,
    clearCart,
  } = useEconomy()

  const streakOptions = [
    { value: 0, label: '0' },
    { value: 1, label: '1' },
    { value: 2, label: '2+' },
  ]

  const handleMoneyChange = (e) => {
    const val = parseInt(e.target.value, 10)
    if (isNaN(val)) {
      setCurrentMoney(0)
    } else {
      setCurrentMoney(Math.min(Math.max(val, 0), 9000))
    }
  }

  const quickMoneyOptions = [800, 2900, 3900, 5000, 9000]

  return (
    <header className="relative z-40 bg-valorant-dark/90 backdrop-blur-xl border-b border-valorant-gray/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Title Row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-valorant-red rounded-lg flex items-center justify-center shadow-lg shadow-valorant-red/20">
              <Swords size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                Val<span className="text-valorant-red">Economy</span>
              </h1>
              <p className="text-[11px] text-valorant-text-muted tracking-wider uppercase">
                Calculadora de Economía
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              setCurrentMoney(800)
              setLossStreak(0)
              clearCart()
            }}
            className="p-2.5 rounded-lg text-valorant-text-muted hover:text-white hover:bg-valorant-dark-lighter transition-all cursor-pointer"
            title="Reiniciar todo"
          >
            <RotateCcw size={18} />
          </button>
        </div>

        {/* Controls Row */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Money Input */}
          <div className="flex-1">
            <label className="flex items-center gap-1.5 text-xs text-valorant-text-muted uppercase tracking-wider mb-2">
              <Coins size={14} />
              Dinero Actual
            </label>
            <div className="relative">
              <input
                type="number"
                value={currentMoney}
                onChange={handleMoneyChange}
                min={0}
                max={9000}
                className="w-full bg-valorant-dark-lighter border border-valorant-gray/40 rounded-lg px-4 py-2.5 text-lg font-bold text-white
                  focus:outline-none focus:border-valorant-red/50 focus:ring-1 focus:ring-valorant-red/30
                  transition-all placeholder-valorant-text-muted"
                placeholder="800"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-valorant-text-muted font-semibold text-sm">
                ¢
              </span>
            </div>
            {/* Quick money buttons */}
            <div className="flex items-center gap-1.5 mt-2 flex-wrap">
              {quickMoneyOptions.map((amount) => (
                <button
                  key={amount}
                  onClick={() => setCurrentMoney(amount)}
                  className={`px-2.5 py-1 rounded text-xs font-semibold transition-all cursor-pointer ${
                    currentMoney === amount
                      ? 'bg-valorant-red text-white'
                      : 'bg-valorant-gray/30 text-valorant-text-muted hover:bg-valorant-gray/50 hover:text-white'
                  }`}
                >
                  {amount.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          {/* Loss Streak Selector */}
          <div className="sm:w-48">
            <label className="flex items-center gap-1.5 text-xs text-valorant-text-muted uppercase tracking-wider mb-2">
              <Flame size={14} />
              Racha de Derrotas
            </label>
            <div className="flex gap-2">
              {streakOptions.map((option) => (
                <Button
                  key={option.value}
                  active={lossStreak === option.value}
                  onClick={() => setLossStreak(option.value)}
                  className="flex-1 text-center"
                >
                  {option.label}
                </Button>
              ))}
            </div>
            <p className="text-[10px] text-valorant-text-muted mt-2 text-center">
              {lossStreak === 0
                ? '+1,900 ¢ si pierdes'
                : lossStreak === 1
                  ? '+2,400 ¢ si pierdes'
                  : '+2,900 ¢ si pierdes'}
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}

function AppContent() {
  return (
    <div className="min-h-screen flex flex-col items-center">
      <Header />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-32">
        <ShopGrid />
      </main>

      <CartSummary />
    </div>
  )
}

export default function App() {
  return (
    <EconomyProvider>
      <AppContent />
    </EconomyProvider>
  )
}
