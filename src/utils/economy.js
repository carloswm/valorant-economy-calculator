const MAX_MONEY = 9000

const ROUND_INCOME = {
  win: 3000,
  loss: {
    0: 1900,
    1: 2400,
    2: 2900,
  },
}

/**
 * Returns the income a player receives after losing a round
 * based on their current loss streak.
 * @param {number} lossStreak - 0, 1, or 2+ (capped at 2)
 * @returns {number}
 */
export function getIncomeOnLoss(lossStreak) {
  const streak = Math.min(lossStreak, 2)
  return ROUND_INCOME.loss[streak]
}

/**
 * Calculates next-round money projections.
 * @param {number} currentMoney - Player's current money
 * @param {number} cartCost - Total cost of items in cart
 * @param {number} lossStreak - Current loss streak (0, 1, 2+)
 * @returns {{ remaining: number, ifWin: number, ifLoss: number }}
 */
export function calculateNextRoundMoney(currentMoney, cartCost, lossStreak) {
  const remaining = Math.max(currentMoney - cartCost, 0)
  const ifWin = Math.min(remaining + ROUND_INCOME.win, MAX_MONEY)
  const ifLoss = Math.min(remaining + getIncomeOnLoss(lossStreak), MAX_MONEY)

  return { remaining, ifWin, ifLoss }
}

/**
 * Determines economy health status based on projected loss-round money.
 * @param {number} ifLoss - Predicted money if the player loses next round
 * @returns {"safe" | "risk" | "danger"}
 */
export function getEconomyStatus(ifLoss) {
  if (ifLoss >= 3900) return 'safe'
  if (ifLoss >= 2000) return 'risk'
  return 'danger'
}

/**
 * Returns display properties for a given economy status.
 * @param {"safe" | "risk" | "danger"} status
 * @returns {{ label: string, desc: string, color: string, bgColor: string }}
 */
export function getStatusDisplay(status) {
  switch (status) {
    case 'safe':
      return {
        label: 'Compra Segura',
        desc: 'Tendrás Full Buy la próxima',
        color: 'text-safe',
        bgColor: 'bg-safe',
      }
    case 'risk':
      return {
        label: 'Riesgoso',
        desc: 'Si pierdes, forzarás o harás eco',
        color: 'text-risk',
        bgColor: 'bg-risk',
      }
    case 'danger':
      return {
        label: '¡ERROR!',
        desc: 'Te quedarás sin economía. Ahorra.',
        color: 'text-danger',
        bgColor: 'bg-danger',
      }
    default:
      return {
        label: 'Compra Segura',
        desc: 'Tendrás Full Buy la próxima',
        color: 'text-safe',
        bgColor: 'bg-safe',
      }
  }
}
