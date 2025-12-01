import { useState } from 'react'
import TabButton from './TabButton'
import { tabsData } from '../data/cards'
import type { Card } from '../types'
import CardComponent from './CardComponent'
export default function TabsComponent() {
  const [activeTab, setActiveTab] = useState<number>(0)
  const [cards, setCards] = useState(tabsData)
  return (
    <>
      <div className="flex gap-4">
        <TabButton num={0} />
        <TabButton num={1} />
        <TabButton num={2} />
        <TabButton num={3} />
      </div>

      <section className="mt-10">
        {cards.map((card: Card, index: number) => {
          return (
            <>
              {activeTab === index ? (
                <CardComponent
                  card={card}
                  key={card.heading}
                />
              ) : (
                ''
              )}
            </>
          )
        })}
      </section>
    </>
  )
}
