import type { Card } from '../old-version/types'

export default function CardComponent({
  activeTab,
  card,
  index
}: {
  activeTab: number
  card: Card
  index: number
}) {
  return (
    <>
      {activeTab === index ? (
        <div className="px-5 py-8 rounded-2xl shadow-xl max-w-[500px]">
          <h1>{card.heading}</h1>
          <p>{card.summary}</p>
        </div>
      ) : (
        ''
      )}
    </>
  )
}
