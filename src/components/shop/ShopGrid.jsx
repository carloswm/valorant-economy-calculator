import weapons from '../../data/weapons.json'
import armor from '../../data/armor.json'
import WeaponCard from './WeaponCard'
import { Crosshair, Zap, Target, Telescope, Shield, Bomb } from 'lucide-react'

const categoryIcons = {
  Sidearms: Crosshair,
  SMGs: Zap,
  Rifles: Target,
  Sniper: Telescope,
  Heavy: Bomb,
}

const categoryLabels = {
  Sidearms: 'Pistolas',
  SMGs: 'Subfusiles',
  Rifles: 'Rifles',
  Sniper: 'Francotiradores',
  Heavy: 'Pesadas',
}

export default function ShopGrid() {
  const weaponCategories = Object.entries(weapons)

  return (
    <div className="space-y-8">
      {/* Weapon categories */}
      {weaponCategories.map(([category, items]) => {
        const Icon = categoryIcons[category] || Crosshair
        return (
          <section key={category}>
            <div className="flex items-center gap-2 mb-4">
              <Icon size={18} className="text-valorant-red" />
              <h2 className="text-lg font-bold uppercase tracking-wider text-valorant-text">
                {categoryLabels[category] || category}
              </h2>
              <div className="flex-1 h-px bg-gradient-to-r from-valorant-gray to-transparent ml-2" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {items.map((weapon) => (
                <WeaponCard key={weapon.id} item={weapon} />
              ))}
            </div>
          </section>
        )
      })}

      {/* Armor section */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Shield size={18} className="text-valorant-red" />
          <h2 className="text-lg font-bold uppercase tracking-wider text-valorant-text">
            Escudos
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-valorant-gray to-transparent ml-2" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {armor.map((item) => (
            <WeaponCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  )
}
