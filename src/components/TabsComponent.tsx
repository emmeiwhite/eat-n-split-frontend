import { useState } from 'react'
import TabButton from './TabButton'
import { tabsData } from '../data/cards'
import type { Card } from '../types'
import CardComponent from './CardComponent'

export default function TabsComponent() {
  const [activeTab, setActiveTab] = useState<number>(0)
  //   const [cards, setCards] = useState(tabsData)

  function handleActive(num: number) {
    console.log(num)
    setActiveTab(num)
  }
  return (
    <>
      <div className="flex gap-4">
        <TabButton
          num={0}
          handleActive={handleActive}
        />
        <TabButton
          num={1}
          handleActive={handleActive}
        />
        <TabButton
          num={2}
          handleActive={handleActive}
        />
        <TabButton
          num={3}
          handleActive={handleActive}
        />
      </div>

      <section className="mt-10">
        {tabsData.map((card: Card, index: number) => {
          return (
            <div key={card.heading}>
              {activeTab < 3 ? (
                <CardComponent
                  card={card}
                  activeTab={activeTab}
                  index={index}
                />
              ) : (
                ''
              )}
            </div>
          )
        })}

        {activeTab === 3 ? <p>I am a different component</p> : ''}
      </section>
    </>
  )
}
