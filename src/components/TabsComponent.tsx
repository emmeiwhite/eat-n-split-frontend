import TabButton from './TabButton'

export default function TabsComponent() {
  return (
    <div className="flex gap-4">
      <TabButton num={0} />
      <TabButton num={1} />
      <TabButton num={2} />
      <TabButton num={3} />
    </div>
  )
}
