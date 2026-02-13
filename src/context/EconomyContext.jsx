import {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
} from 'react'
import { calculateNextRoundMoney, getEconomyStatus } from '../utils/economy'

const EconomyContext = createContext(null)

export function EconomyProvider({ children }) {
  const [currentMoney, setCurrentMoney] = useState(800)
  const [cartItems, setCartItems] = useState([])
  const [lossStreak, setLossStreak] = useState(0)

  const addToCart = useCallback((item) => {
    setCartItems((prev) => {
      const exists = prev.find((i) => i.id === item.id)
      if (exists) return prev
      return [...prev, item]
    })
  }, [])

  const removeFromCart = useCallback((itemId) => {
    setCartItems((prev) => prev.filter((i) => i.id !== itemId))
  }, [])

  const toggleCartItem = useCallback((item) => {
    setCartItems((prev) => {
      const exists = prev.find((i) => i.id === item.id)
      if (exists) {
        // Deselect: remove this item
        return prev.filter((i) => i.id !== item.id)
      }
      // Replace: remove any other item from the same category, then add
      const filtered = prev.filter((i) => i.category !== item.category)
      return [...filtered, item]
    })
  }, [])

  const clearCart = useCallback(() => {
    setCartItems([])
  }, [])

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price, 0),
    [cartItems]
  )

  const nextRound = useMemo(
    () => calculateNextRoundMoney(currentMoney, cartTotal, lossStreak),
    [currentMoney, cartTotal, lossStreak]
  )

  const economyStatus = useMemo(
    () => getEconomyStatus(nextRound.ifLoss),
    [nextRound.ifLoss]
  )

  const canAfford = useMemo(
    () => cartTotal <= currentMoney,
    [cartTotal, currentMoney]
  )

  const isInCart = useCallback(
    (itemId) => cartItems.some((i) => i.id === itemId),
    [cartItems]
  )

  const value = useMemo(
    () => ({
      currentMoney,
      setCurrentMoney,
      cartItems,
      cartTotal,
      lossStreak,
      setLossStreak,
      addToCart,
      removeFromCart,
      toggleCartItem,
      clearCart,
      nextRound,
      economyStatus,
      canAfford,
      isInCart,
    }),
    [
      currentMoney,
      cartItems,
      cartTotal,
      lossStreak,
      addToCart,
      removeFromCart,
      toggleCartItem,
      clearCart,
      nextRound,
      economyStatus,
      canAfford,
      isInCart,
    ]
  )

  return (
    <EconomyContext.Provider value={value}>{children}</EconomyContext.Provider>
  )
}

export function useEconomy() {
  const context = useContext(EconomyContext)
  if (!context) {
    throw new Error('useEconomy must be used within an EconomyProvider')
  }
  return context
}
